chrome.action.onClicked.addListener((tab) => {
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      document.querySelectorAll('video').forEach(v => {
        v.disablePictureInPicture = false;
        v.requestPictureInPicture().catch(err => console.log(err));
      });
    }
  });
});

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === "install") {
    chrome.tabs.create({
      url: "https://kayo-pip-force.pages.dev/welcome.html"
    });
  }
});
