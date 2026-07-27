import { useStorage } from './chrome'
import { AutoCloseSettingsSchema } from '@/util/schemas'
import { AutoCloseSettings } from '@/util/types'

const DEFAULT_AUTO_CLOSE_SETTINGS: AutoCloseSettings =
  AutoCloseSettingsSchema.parse({})

/**
 * Reactive access to the auto-close settings in chrome.storage.sync.
 * Falls back to defaults when the stored value is missing or malformed.
 */
export function useAutoCloseSettings() {
  return useStorage<AutoCloseSettings>(
    'autoCloseSettings',
    { ...DEFAULT_AUTO_CLOSE_SETTINGS },
    {
      loadMapper(stored) {
        const result = AutoCloseSettingsSchema.safeParse(stored)
        return result.success ? result.data : { ...DEFAULT_AUTO_CLOSE_SETTINGS }
      },
    },
  )
}
