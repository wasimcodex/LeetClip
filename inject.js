
try {
  if (window.monaco && window.monaco.editor) {
    const models = window.monaco.editor.getModels();
    const activeModel = models.find(m => m.uri.path.includes('main')) || models[0];
    const code = activeModel ? activeModel.getValue() : 'No code found in editor.';
    
    window.postMessage({ type: 'LEETCLIP_CODE', text: code }, '*');
  } else {
    window.postMessage({ type: 'LEETCLIP_CODE', text: 'Monaco instance not found on this page.' }, '*');
  }
} catch (err) {
  window.postMessage({ type: 'LEETCLIP_CODE', text: 'Error extracting code from Monaco.' }, '*');
}