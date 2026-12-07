import { defineConfig } from 'wxt'

export default defineConfig({
  manifestVersion: 3,
  manifest: ({ browser }) => ({
    name: 'SeekLess',
    // Strings live in public/_locales; WXT types getMessage() from the default locale's keys.
    default_locale: 'en',
    description: '__MSG_extDescription__',
    permissions: ['storage'],
    icons: { 16: 'icon/16.png', 32: 'icon/32.png', 48: 'icon/48.png', 128: 'icon/128.png' },
    commands: {
      'toggle-lock': {
        suggested_key: { default: 'Alt+Shift+L' },
        description: '__MSG_commandToggle__',
      },
    },
    ...(browser === 'firefox' && {
      browser_specific_settings: {
        gecko: {
          id: 'seekless@ayoub3bidi.me',
          strict_min_version: '140.0',
          data_collection_permissions: { required: ['none'] },
        },
        // Android got data_collection_permissions in 142; desktop keeps 140 for the ESR.
        gecko_android: { strict_min_version: '142.0' },
      },
    }),
  }),
  zip: { excludeSources: ['site/**', 'store/**', '*.html'] },
})
