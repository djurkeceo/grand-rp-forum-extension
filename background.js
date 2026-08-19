const STORAGE_KEY = "gta5grandDarkMode";

chrome.runtime.onInstalled.addListener(async () => {
  const { enabled } = await chrome.storage.sync.get(STORAGE_KEY);
  if (enabled === undefined) {
    await chrome.storage.sync.set({ [STORAGE_KEY]: true });
  }
  updateIcon(enabled !== false);
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && changes[STORAGE_KEY]) {
    updateIcon(changes[STORAGE_KEY].newValue !== false);
  }
});

async function updateIcon(enabled) {
  const path = enabled ? "icons/icon-on.png" : "icons/icon-off.png";
  try {
    await chrome.action.setIcon({ path });
  } catch (e) {}
}
