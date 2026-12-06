import { shortcutItem, toggleLock } from '../lib/state'

export default defineBackground(() => {
  // Registered synchronously, or events that wake the worker are lost.
  browser.commands.onCommand.addListener((cmd) => {
    if (cmd === 'toggle-lock') void toggleLock()
  })
  // Chrome has no event for a rebinding, so re-read it whenever the browser starts.
  const saveShortcut = async () => {
    const cmd = (await browser.commands.getAll()).find((c) => c.name === 'toggle-lock')
    await shortcutItem.setValue(cmd?.shortcut ?? '')
  }
  browser.runtime.onInstalled.addListener(saveShortcut)
  browser.runtime.onStartup.addListener(saveShortcut)
})
