const STORAGE_KEY = "gta5grandDarkMode";
const toggle = document.getElementById("toggle");

chrome.storage.sync.get(STORAGE_KEY).then((data) => {
  toggle.checked = data[STORAGE_KEY] !== false;
});

toggle.addEventListener("change", () => {
  chrome.storage.sync.set({ [STORAGE_KEY]: toggle.checked });
});
