// User gesture only. Carry text in memory, never in URLs or persistent storage.
chrome.action.onClicked.addListener(async (tab) => {
  let text = "";
  try {
    const [frame] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const article =
          document.querySelector("article") ||
          document.querySelector("main") ||
          document.body;
        return (
          window.getSelection()?.toString().trim() ||
          article.innerText ||
          ""
        ).slice(0, 200000);
      },
    });
    text = frame.result || "";
  } catch {
    // Restricted browser pages cannot be injected. Open an empty reader.
  }
  const id = crypto.randomUUID();
  const url = chrome.runtime.getURL("index.html#" + id);
  function deliver(message, sender, respond) {
    if (message !== id || sender.url?.split("#")[0] !== url.split("#")[0])
      return;
    respond({ text });
    cleanup();
  }
  function cleanup() {
    chrome.runtime.onMessage.removeListener(deliver);
    clearTimeout(timer);
    text = "";
  }
  const timer = setTimeout(cleanup, 20000);
  chrome.runtime.onMessage.addListener(deliver);
  try {
    await chrome.tabs.create({ url });
  } catch {
    cleanup();
  }
});
