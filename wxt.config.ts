import { defineConfig } from 'wxt'

export default defineConfig({
  manifestVersion: 3,
  manifest: ({ browser }) => ({
    name: 'SeekLess',
    description:
      "Lock YouTube's seek bar and seek keys so you never lose your place. Play, pause and volume keep working.",
    permissions: ['storage'],
    icons: { 16: 'icon/16.png', 32: 'icon/32.png', 48: 'icon/48.png', 128: 'icon/128.png' },
    commands: {
      'toggle-lock': {
        suggested_key: { default: 'Alt+Shift+L' },
        description: 'Lock or unlock seeking',
      },
    },
    ...(browser === 'firefox' && {
      browser_specific_settings: {
        gecko: {
          id: 'seekless@ayoub3bidi.me',
          strict_min_version: '140.0',
          data_collection_permissions: { required: ['none'] },
        },
      },
    }),
  }),
  zip: { excludeSources: ['site/**', '*.html'] },
})
