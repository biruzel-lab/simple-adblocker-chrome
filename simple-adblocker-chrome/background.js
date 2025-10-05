const blocked_domains = [
  "*://*.doubleclick.net/*",
  "*://*.googlesyndication.com/*",
  "*://*.adnxs.com/*",
  "*://*.adsafeprotected.com/*",
  "*://*.taboola.com/*",
  "*://*.outbrain.com/*"
];

chrome.webRequest.onBeforeRequest.addListener(
  function (details) {
    return { cancel: true };
  },
  { urls: blocked_domains },
  ["blocking"]
);