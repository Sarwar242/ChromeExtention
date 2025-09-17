let isTranslationEnabled = false;
let targetLanguage = 'en';

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "enableTranslation") {
    isTranslationEnabled = true;
    targetLanguage = message.targetLang;
    alert(`Translation to ${targetLanguage} enabled. Click on any input field to translate.`);
  }
});

// Function to translate text using Google Translate API
async function translateText(text, targetLang) {
  try {
    // Using free Google Translate API endpoint
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    // Extract translated text from response
    const translatedText = data[0][0][0];
    return translatedText;
  } catch (error) {
    console.error('Translation error:', error);
    return text; // Return original text if translation fails
  }
}

// Add click event listener to document for translating all inputs
document.addEventListener('click', async (event) => {
  if (!isTranslationEnabled) return;
  
  // Get all input and textarea elements on the page
  const inputElements = document.querySelectorAll('input[type="text"], input[type="search"], textarea');
  
  // Process each input element
  for (const input of inputElements) {
    const originalText = input.value;
    
    if (originalText && originalText.trim() !== '') {
      try {
        // Translate the text
        const translatedText = await translateText(originalText, targetLanguage);
        
        // Update the input value
        input.value = translatedText;
        
        // Dispatch input event to notify the page of the change
        input.dispatchEvent(new Event('input', { bubbles: true }));
      } catch (error) {
        console.error('Error translating input:', error);
      }
    }
  }
});