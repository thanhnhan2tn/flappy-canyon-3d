const utf8Encoder = new TextEncoder();
const utf8Decoder = new TextDecoder();

export type DecodedMqttPacket =
  | { type: 'connack'; returnCode: number }
  | { type: 'publish'; topic: string; payload: string; retain: boolean }
  | { type: 'pingresp' }
  | { type: 'other'; packetType: number };

function encodeString(str: string): Uint8Array {
  const bytes = utf8Encoder.encode(str);
  const out = new Uint8Array(2 + bytes.length);
  out[0] = (bytes.length >> 8) & 0xff;
  out[1] = bytes.length & 0xff;
  out.set(bytes, 2);
  return out;
}

function encodeRemainingLength(len: number): Uint8Array {
  const out: number[] = [];
  let n = len;
  do {
    let byte = n % 128;
    n = Math.floor(n / 128);
    if (n > 0) byte |= 0x80;
    out.push(byte);
  } while (n > 0);
  return Uint8Array.from(out);
}

function concatBytes(parts: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const p of parts) total += p.length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const p of parts) {
    out.set(p, offset);
    offset += p.length;
  }
  return out;
}

export function encodeConnect(
  clientId: string,
  keepAliveSec: number,
  willTopic?: string
): Uint8Array {
  const protoName = encodeString('MQTT');
  const protoLevel = new Uint8Array([4]); // MQTT 3.1.1
  // Clean Session (0x02) + optional Will Flag (0x04) + Will Retain (0x20)
  const flags = willTopic ? 0x02 | 0x04 | 0x20 : 0x02;
  const connectFlags = new Uint8Array([flags]);
  const keepAlive = new Uint8Array([(keepAliveSec >> 8) & 0xff, keepAliveSec & 0xff]);

  const payloadParts: Uint8Array[] = [encodeString(clientId)];
  if (willTopic) {
    payloadParts.push(encodeString(willTopic));
    payloadParts.push(encodeString('')); // Empty retained LWT payload clears presence
  }

  const body = concatBytes([protoName, protoLevel, connectFlags, keepAlive, ...payloadParts]);
  return concatBytes([new Uint8Array([0x10]), encodeRemainingLength(body.length), body]);
}

export function encodeSubscribe(packetId: number, topics: readonly string[]): Uint8Array {
  const pid = new Uint8Array([(packetId >> 8) & 0xff, packetId & 0xff]);
  const topicParts: Uint8Array[] = [];
  for (const t of topics) {
    topicParts.push(encodeString(t));
    topicParts.push(new Uint8Array([0x00])); // QoS 0
  }
  const body = concatBytes([pid, ...topicParts]);
  return concatBytes([new Uint8Array([0x82]), encodeRemainingLength(body.length), body]);
}

export function encodePublish(topic: string, payload: string, retain = false): Uint8Array {
  const header = retain ? 0x31 : 0x30; // QoS 0
  const body = concatBytes([encodeString(topic), utf8Encoder.encode(payload)]);
  return concatBytes([new Uint8Array([header]), encodeRemainingLength(body.length), body]);
}

export function encodePingReq(): Uint8Array {
  return new Uint8Array([0xc0, 0x00]);
}

export function encodeDisconnect(): Uint8Array {
  return new Uint8Array([0xe0, 0x00]);
}

export function decodePackets(input: Uint8Array): DecodedMqttPacket[] {
  const packets: DecodedMqttPacket[] = [];
  let offset = 0;

  while (offset < input.length) {
    const firstByte = input[offset++];
    const packetType = (firstByte >> 4) & 0x0f;

    let multiplier = 1;
    let remainingLength = 0;
    let digit = 0;
    let malformed = false;
    do {
      if (offset >= input.length) {
        malformed = true;
        break;
      }
      digit = input[offset++];
      remainingLength += (digit & 0x7f) * multiplier;
      multiplier *= 128;
      if (multiplier > 128 * 128 * 128) {
        malformed = true;
        break;
      }
    } while ((digit & 0x80) !== 0);

    if (malformed || offset + remainingLength > input.length) break;

    const bodyStart = offset;
    const bodyEnd = offset + remainingLength;
    offset = bodyEnd;

    if (packetType === 2 && remainingLength >= 2) {
      packets.push({ type: 'connack', returnCode: input[bodyStart + 1] });
    } else if (packetType === 3 && remainingLength >= 2) {
      const qos = (firstByte >> 1) & 0x03;
      const retain = (firstByte & 0x01) !== 0;
      const topicLen = (input[bodyStart] << 8) | input[bodyStart + 1];
      let cursor = bodyStart + 2;
      if (cursor + topicLen <= bodyEnd) {
        const topic = utf8Decoder.decode(input.subarray(cursor, cursor + topicLen));
        cursor += topicLen;
        if (qos > 0) cursor += 2; // Skip packet identifier if broker ever sends QoS > 0
        const payload =
          cursor <= bodyEnd ? utf8Decoder.decode(input.subarray(cursor, bodyEnd)) : '';
        packets.push({ type: 'publish', topic, payload, retain });
      }
    } else if (packetType === 13) {
      packets.push({ type: 'pingresp' });
    } else {
      packets.push({ type: 'other', packetType });
    }
  }

  return packets;
}

export interface MqttWssOptions {
  url: string;
  clientId: string;
  topics: readonly string[];
  willTopic?: string;
  keepAliveSec?: number;
  onConnect?: () => void;
  onMessage?: (topic: string, payload: string) => void;
  onClose?: () => void;
}

export class MqttWssClient {
  private readonly opts: MqttWssOptions;
  private readonly keepAliveSec: number;
  private ws: WebSocket | null = null;
  private pingTimer: number | null = null;
  private packetId = 1;
  private closed = false;

  constructor(opts: MqttWssOptions) {
    this.opts = opts;
    this.keepAliveSec = opts.keepAliveSec ?? 30;
  }

  public connect(): void {
    if (this.closed || typeof WebSocket === 'undefined') return;
    try {
      const ws = new WebSocket(this.opts.url, 'mqtt');
      ws.binaryType = 'arraybuffer';
      this.ws = ws;

      ws.onopen = () => {
        if (this.closed) {
          ws.close();
          return;
        }
        ws.send(encodeConnect(this.opts.clientId, this.keepAliveSec, this.opts.willTopic));
      };

      ws.onmessage = (event) => {
        if (!(event.data instanceof ArrayBuffer)) return;
        const packets = decodePackets(new Uint8Array(event.data));
        for (const pkt of packets) {
          if (pkt.type === 'connack') {
            if (pkt.returnCode === 0) {
              if (this.opts.topics.length > 0) {
                ws.send(encodeSubscribe(this.packetId++, this.opts.topics));
              }
              this.startPing();
              this.opts.onConnect?.();
            } else {
              ws.close();
            }
          } else if (pkt.type === 'publish') {
            this.opts.onMessage?.(pkt.topic, pkt.payload);
          }
        }
      };

      ws.onerror = () => {
        // Handled cleanly in onclose
      };

      ws.onclose = () => {
        this.stopPing();
        this.ws = null;
        if (!this.closed) {
          this.opts.onClose?.();
        }
      };
    } catch {
      this.opts.onClose?.();
    }
  }

  public publish(topic: string, payload: string, retain = false): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    try {
      this.ws.send(encodePublish(topic, payload, retain));
    } catch {
      // Ignore send failure while closing
    }
  }

  public close(): void {
    this.closed = true;
    this.stopPing();
    if (this.ws) {
      if (this.ws.readyState === WebSocket.OPEN) {
        try {
          if (this.opts.willTopic) {
            this.ws.send(encodePublish(this.opts.willTopic, '', true));
          }
          this.ws.send(encodeDisconnect());
        } catch {
          // ignore
        }
      }
      try {
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
  }

  private startPing(): void {
    this.stopPing();
    if (typeof window === 'undefined') return;
    this.pingTimer = window.setInterval(() => {
      if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
      try {
        this.ws.send(encodePingReq());
      } catch {
        // ignore
      }
    }, Math.max(10, this.keepAliveSec - 5) * 1000);
  }

  private stopPing(): void {
    if (this.pingTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }
}
