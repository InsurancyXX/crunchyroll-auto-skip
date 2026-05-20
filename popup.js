const KEYS = ["skipIntroEnabled", "skipCreditsEnabled", "skipRecapEnabled"];
const inputs = document.querySelectorAll('input[type="checkbox"][data-key]');

function load() {
  const defaults = {};
  for (const k of KEYS) defaults[k] = true;
  chrome.storage.sync.get(defaults, (res) => {
    inputs.forEach((el) => {
      el.checked = !!res[el.dataset.key];
    });
  });
}

inputs.forEach((el) => {
  el.addEventListener("change", () => {
    chrome.storage.sync.set({ [el.dataset.key]: el.checked });
  });
});

document.getElementById("allOn").addEventListener("click", () => {
  const update = {};
  for (const k of KEYS) update[k] = true;
  chrome.storage.sync.set(update, load);
});

document.getElementById("allOff").addEventListener("click", () => {
  const update = {};
  for (const k of KEYS) update[k] = false;
  chrome.storage.sync.set(update, load);
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync") load();
});

load();
