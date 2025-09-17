document.getElementById('translateBtn').addEventListener('click', async () => {
    const targetLang = document.getElementById('targetLang').value;
    
    // Get the current active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Send message to content script
    chrome.tabs.sendMessage(tab.id, { 
      action: "enableTranslation", 
      targetLang: targetLang 
    });
  });