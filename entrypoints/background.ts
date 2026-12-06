import { shortcutItem, toggleLock } from '../lib/state'
import { welcomeUrl } from '../lib/welcome'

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
  browser.runtime.onInstalled.addListener(({ reason }) => {
    void saveShortcut()
    // Once, on a fresh install: show where the lock button lives.
    if (reason === 'install')
      void browser.tabs.create({ url: welcomeUrl(browser.i18n.getMessage('siteLang')) })
  })
  browser.runtime.onStartup.addListener(saveShortcut)
})
