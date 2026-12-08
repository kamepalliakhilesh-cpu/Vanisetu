import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics'
import { isNativeApp } from './platform'
import { vibrate } from './audio'

/** Tactile feedback using native Capacitor Haptics in Android, with Web Vibration fallback. */
export async function hapticTap(style: 'light' | 'medium' | 'heavy' = 'light'): Promise<void> {
  if (isNativeApp()) {
    try {
      const impact =
        style === 'heavy'
          ? ImpactStyle.Heavy
          : style === 'medium'
            ? ImpactStyle.Medium
            : ImpactStyle.Light
      await Haptics.impact({ style: impact })
      return
    } catch {
      // Fall through to web vibrate if haptics plugin fails.
    }
  }
  vibrate(style === 'heavy' ? 24 : style === 'medium' ? 16 : 9)
}

export async function hapticNotify(kind: 'success' | 'warning' | 'error' = 'success'): Promise<void> {
  if (isNativeApp()) {
    try {
      const type =
        kind === 'error'
          ? NotificationType.Error
          : kind === 'warning'
            ? NotificationType.Warning
            : NotificationType.Success
      await Haptics.notification({ type })
      return
    } catch {
      // Fall through to web vibrate.
    }
  }
  if (kind === 'error') vibrate([30, 50, 30])
  else if (kind === 'warning') vibrate([20, 40, 20])
  else vibrate(12)
}
