import { defaultPrompts } from './prompts.js';

document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('prompt-select');
  const titleInput = document.getElementById('prompt-title');
  const textInput = document.getElementById('prompt-text');
  
  const updateBtn = document.getElementById('update-btn');
  const saveNewBtn = document.getElementById('save-new-btn');
  const deleteBtn = document.getElementById('delete-btn');

  let localPrompts = [];
  let currentIdx = 0;

  function renderDropdown(prompts, activeIndex) {
    select.innerHTML = '';
    prompts.forEach((p, i) => {
      const option = document.createElement('option');
      option.value = i;
      option.textContent = p.title;
      if (i === activeIndex) option.selected = true;
      select.appendChild(option);
    });
    
    localPrompts = prompts;
    currentIdx = activeIndex;
    
    titleInput.value = prompts[activeIndex]?.title || '';
    textInput.value = prompts[activeIndex]?.text || '';
    
    deleteBtn.disabled = prompts.length <= 1;
    deleteBtn.style.opacity = prompts.length <= 1 ? "0.5" : "1";
    deleteBtn.style.cursor = prompts.length <= 1 ? "not-allowed" : "pointer";
  }

  chrome.storage.local.get(['prompts', 'activeIdx'], (data) => {
    let prompts = data.prompts || defaultPrompts;

    let activeIdx = data.activeIdx !== undefined ? data.activeIdx : 0;
    if (activeIdx >= prompts.length) activeIdx = 0;
    
    renderDropdown(prompts, activeIdx);
    chrome.storage.local.set({ activePrompt: prompts[activeIdx] }); 
  });

  select.addEventListener('change', (e) => {
    const idx = parseInt(e.target.value, 10);
    currentIdx = idx;
    titleInput.value = localPrompts[idx].title;
    textInput.value = localPrompts[idx].text;
    chrome.storage.local.set({ activeIdx: idx, activePrompt: localPrompts[idx] });
  });

  updateBtn.addEventListener('click', () => {
    const newTitle = titleInput.value.trim() || "Untitled Prompt";
    const newText = textInput.value.trim();
    if (!newText) return;

    localPrompts[currentIdx] = { title: newTitle, text: newText };
    
    chrome.storage.local.set({ prompts: localPrompts, activePrompt: localPrompts[currentIdx] }, () => {
      updateBtn.innerText = "Updated!";
      setTimeout(() => {
        updateBtn.innerText = "Update Current";
        renderDropdown(localPrompts, currentIdx);
      }, 1000);
    });
  });

  saveNewBtn.addEventListener('click', () => {
    const newTitle = titleInput.value.trim() || "New Prompt";
    const newText = textInput.value.trim();
    if (!newText) return;

    const newObj = { title: newTitle, text: newText };
    localPrompts.push(newObj);
    const newIdx = localPrompts.length - 1;

    chrome.storage.local.set({ prompts: localPrompts, activeIdx: newIdx, activePrompt: newObj }, () => {
      saveNewBtn.innerText = "Saved As New!";
      setTimeout(() => {
        saveNewBtn.innerText = "Save as New";
        renderDropdown(localPrompts, newIdx);
      }, 1000);
    });
  });

  deleteBtn.addEventListener('click', () => {
    if (localPrompts.length <= 1) return; 
    localPrompts.splice(currentIdx, 1);
    const nextIdx = currentIdx >= localPrompts.length ? localPrompts.length - 1 : currentIdx;

    chrome.storage.local.set({ 
      prompts: localPrompts, 
      activeIdx: nextIdx, 
      activePrompt: localPrompts[nextIdx] 
    }, () => {
      deleteBtn.innerText = "Deleted!";
      setTimeout(() => {
        deleteBtn.innerText = "Delete Prompt";
        renderDropdown(localPrompts, nextIdx);
      }, 1000);
    });
  });
});