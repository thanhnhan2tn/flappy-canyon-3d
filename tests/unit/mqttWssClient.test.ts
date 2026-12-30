import { describe, expect, it } from 'vitest';
import {
  decodePackets,
  encodeConnect,
  encodePublish,
  encodeSubscribe
} from '../../src/game/mqttWssClient';

describe('mqttWssClient framing', () => {
  it('encodes CONNECT packet with clean session and retained LWT', () => {
    const pkt = encodeConnect('fc3d_test', 30, 'flappy-canyon-3d/v1/p/abc');
    expect(pkt[0]).toBe(0x10);
    // Protocol name "MQTT" starts at index 2 (after 1-byte remaining length)
    expect(String.fromCharCode(pkt[4], pkt[5], pkt[6], pkt[7])).toBe('MQTT');
    // Protocol level 4 (MQTT 3.1.1)
    expect(pkt[8]).toBe(4);
    // Flags: CleanSession (0x02) | WillFlag (0x04) | WillRetain (0x20) = 0x26
    expect(pkt[9]).toBe(0x26);
  });

  it('encodes SUBSCRIBE packet with QoS 0', () => {
    const pkt = encodeSubscribe(7, ['flappy-canyon-3d/v1/p/+']);
    expect(pkt[0]).toBe(0x82);
    expect(pkt[pkt.length - 1]).toBe(0x00);
  });

  it('round-trips retained PUBLISH and CONNACK packets', () => {
    const connack = new Uint8Array([0x20, 0x02, 0x00, 0x00]);
    const pub = encodePublish('flappy-canyon-3d/v1/p/u1', '{"id":"u1","n":"Nhan"}', true);
    const merged = new Uint8Array(connack.length + pub.length);
    merged.set(connack, 0);
    merged.set(pub, connack.length);

    const decoded = decodePackets(merged);
    expect(decoded).toHaveLength(2);
    expect(decoded[0]).toEqual({ type: 'connack', returnCode: 0 });
    expect(decoded[1]).toEqual({
      type: 'publish',
      topic: 'flappy-canyon-3d/v1/p/u1',
      payload: '{"id":"u1","n":"Nhan"}',
      retain: true
    });
  });
});
