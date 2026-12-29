import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { ScreenOrientation } from '@capacitor/screen-orientation';
import { StatusBar } from '@capacitor/status-bar';

const isNative = (): boolean => {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
};

export async function initMobileShell(): Promise<void> {
  if (!isNative()) return;
  try {
    await StatusBar.hide();
  } catch {
    // StatusBar plugin may be unavailable on web/simulator
  }
  try {
    await ScreenOrientation.lock({ orientation: 'landscape' });
  } catch {
    // Orientation lock optional fallback
  }
}

export function triggerHapticTap(): void {
  if (isNative()) {
    void Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
    return;
  }
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(8);
    } catch {
      // ignore
    }
  }
}

export function triggerHapticScore(): void {
  if (isNative()) {
    void Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {});
  }
}

export function triggerHapticHeavy(): void {
  if (isNative()) {
    void Haptics.impact({ style: ImpactStyle.Heavy }).catch(() => {});
    return;
  }
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate([32, 18, 24]);
    } catch {
      // ignore
    }
  }
}
