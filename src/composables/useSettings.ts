import { ref, watch } from 'vue'

interface SettingsMap {
  general: GeneralSetttings
  notifications: NotificationSettings
  privacy: PrivacySettings
}

type SettingsKey = keyof SettingsMap

const init = <T extends SettingsKey>(key: T, defaults: SettingsMap[T]) => {
  const stored = localStorage.getItem(key)
  return stored !== null ? JSON.parse(stored) : defaults
}

const watcher =
  <T extends SettingsKey>(key: T) =>
  (value: SettingsMap[T]) => {
    localStorage.setItem(key, JSON.stringify(value))
  }

interface GeneralSetttings {
  username: string
  email: string
  about: string
  gender: string
  country: string
}

const general = ref<GeneralSetttings>(
  init('general', {
    about: '',
    country: 'USA',
    email: '',
    gender: 'male',
    username: '',
  }),
)

watch(general, watcher('general'), { deep: true })

interface NotificationSettings {
  email: boolean
  sms: boolean
}

const notifications = ref<NotificationSettings>(
  init('notifications', {
    email: false,
    sms: false,
  }),
)

watch(notifications, watcher('notifications'), { deep: true })

type Visibility = 'public' | 'private'

interface PrivacySettings {
  visibility: Visibility
  searchEngineIndexing: boolean
}

const privacy = ref<PrivacySettings>(
  init('privacy', {
    visibility: 'public',
    searchEngineIndexing: false,
  }),
)

watch(privacy, watcher('privacy'), { deep: true })

export function useSettings() {
  return {
    general,
    notifications,
    privacy,
  }
}
