function setStatus(enabled) {
  var el = document.getElementById("status");
  if (enabled) {
    el.className = "status on";
    el.textContent = "Active";
  } else {
    el.className = "status off";
    el.textContent = "Desactive";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  chrome.storage.sync.get("rbx_enabled", function (data) {
    setStatus(data.rbx_enabled !== false);
  });
  document.getElementById("activate").addEventListener("click", function () {
    chrome.storage.sync.set({ rbx_enabled: true }, function () { setStatus(true); });
  });
  document.getElementById("deactivate").addEventListener("click", function () {
    chrome.storage.sync.set({ rbx_enabled: false }, function () { setStatus(false); });
  });
});
