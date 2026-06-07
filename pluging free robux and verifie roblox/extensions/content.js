var enabled = true;
var username = "";

var BADGE = '<span class="rbx-verified-badge" style="display:inline-flex!important;align-items:center!important;justify-content:center!important;width:14px!important;height:14px!important;vertical-align:middle!important;margin-left:4px!important;flex-shrink:0!important;"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 28 28" fill="none"><g clip-path="url(#vc)"><rect x="5.88818" width="22.89" height="22.89" transform="rotate(15 5.88818 0)" fill="#0066FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20.543 8.7508L20.549 8.7568C21.15 9.3578 21.15 10.3318 20.549 10.9328L11.817 19.6648L7.45 15.2968C6.85 14.6958 6.85 13.7218 7.45 13.1218L7.457 13.1148C8.058 12.5138 9.031 12.5138 9.633 13.1148L11.817 15.2998L18.367 8.7508C18.968 8.1498 19.942 8.1498 20.543 8.7508Z" fill="white"/></g><defs><clipPath id="vc"><rect width="28" height="28" fill="white"/></clipPath></defs></svg></span>';

function getUsername() {
  var sel = [".profile-name", ".user-name-container", '[class*="avatar-name"]', '.age-bracket-label-username', '.user.PrimaryName'];
  for (var i = 0; i < sel.length; i++) {
    var el = document.querySelector(sel[i]);
    if (el && el.textContent.trim().length > 0 && el.textContent.trim().length < 30) {
      username = el.textContent.trim();
      return;
    }
  }
}

function fixRobux() {
  var el = document.getElementById("nav-robux-amount");
  if (el && el.textContent !== "1M") el.textContent = "1M";
  var el = document.getElementById("nav-robux-balance");
  if (el && el.textContent !== "1M") el.textContent = "1M";
  var all = document.querySelectorAll("span, div, p, li, strong, h1, h2, h3, h4, label");
  for (var i = 0; i < all.length; i++) {
    var e = all[i];
    if (e.children.length > 0 || e.textContent.indexOf("1M") !== -1) continue;
    var t = e.textContent.trim();
    if (t.indexOf("My Balance") !== -1 || t.indexOf("Balance") !== -1 || t.indexOf("Robux") !== -1 || t.match(/^[\d,]+$/)) {
      e.textContent = t.replace(/[\d,]{2,}/, "1M");
    }
  }
}

function fixBadge() {
  if (!username) return;
  var els = document.querySelectorAll(".profile-name, .user-name-container, [class*='avatar-name'], .age-bracket-label-username, .user.PrimaryName");
  for (var i = 0; i < els.length; i++) {
    var el = els[i];
    if (el.textContent.trim() !== username || el.querySelector(".rbx-verified-badge")) continue;
    el.insertAdjacentHTML("beforeend", BADGE);
  }
}

function apply() {
  if (!enabled) return;
  getUsername();
  fixRobux();
  fixBadge();
}

chrome.storage.sync.get("rbx_enabled", function (data) {
  enabled = data.rbx_enabled !== false;
  if (enabled) { setTimeout(apply, 500); setTimeout(apply, 2000); }
});

chrome.storage.onChanged.addListener(function (changes) {
  if (changes.rbx_enabled) { enabled = changes.rbx_enabled.newValue !== false; if (enabled) apply(); }
});

var timer;
new MutationObserver(function () {
  clearTimeout(timer);
  timer = setTimeout(function () { if (enabled) { fixRobux(); if (username) fixBadge(); else { getUsername(); fixBadge(); } } }, 300);
}).observe(document.body, { childList: true, subtree: true });

setInterval(apply, 4000);
