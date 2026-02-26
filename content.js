// Fill credentials into input fields within a container
function fillCredentials(container) {
  chrome.storage.local.get(['apiCode', 'userName', 'secret'], (data) => {
    if (!data.apiCode && !data.userName && !data.secret) return;

    const inputs = container.querySelectorAll('input[type="text"]');
    inputs.forEach((input) => {
      const placeholder = (input.placeholder || '').toLowerCase();
      const row = input.closest('tr');
      const paramName = row ? row.getAttribute('data-param-name') : '';

      let value = null;
      if (paramName === 'ApiIntegrationCode' || placeholder === 'apiintegrationcode') {
        value = data.apiCode;
      } else if (paramName === 'UserName' || placeholder === 'username') {
        value = data.userName;
      } else if (paramName === 'Secret' || placeholder === 'secret') {
        value = data.secret;
      }

      if (value && !input.disabled) {
        setInputValue(input, value);
      }
    });
  });
}

// Set value using native setter to trigger React/framework change detection
function setInputValue(input, value) {
  const nativeSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype, 'value'
  ).set;
  nativeSetter.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

// Watch for "Try it out" clicks that enable the input fields
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    // Check for newly added nodes (inputs becoming enabled)
    if (mutation.type === 'childList') {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === 1) {
          const opblock = node.closest ? node.closest('.opblock') : null;
          if (opblock) {
            fillCredentials(opblock);
          }
        }
      }
    }
    // Check for attribute changes (disabled -> enabled)
    if (mutation.type === 'attributes' && mutation.attributeName === 'disabled') {
      const input = mutation.target;
      if (input.tagName === 'INPUT' && !input.disabled) {
        const opblock = input.closest('.opblock');
        if (opblock) {
          // Small delay to let all inputs in the block become enabled
          setTimeout(() => fillCredentials(opblock), 50);
        }
      }
    }
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ['disabled']
});

// Also fill any already-enabled inputs on page load
setTimeout(() => {
  document.querySelectorAll('.opblock').forEach((block) => {
    fillCredentials(block);
  });
}, 1000);
