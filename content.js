const STORAGE_KEY = "gta5grandDarkMode";

chrome.storage.sync.get(STORAGE_KEY).then((data) => {
  if (data[STORAGE_KEY] !== false) {
    applyDarkMode();
  }
});

function applyDarkMode() {
  const link = document.createElement("link");
  link.id = "gta5grand-dark-css";
  link.rel = "stylesheet";
  link.href = chrome.runtime.getURL("dark.css");
  link.dataset.enabled = "true";
  (document.head || document.documentElement).appendChild(link);
}

function removeDarkMode() {
  document.getElementById("gta5grand-dark-css")?.remove();
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && changes[STORAGE_KEY]) {
    if (changes[STORAGE_KEY].newValue !== false) {
      if (!document.getElementById("gta5grand-dark-css")) applyDarkMode();
    } else {
      removeDarkMode();
    }
  }
});
