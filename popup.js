document.addEventListener('DOMContentLoaded', () => {
  const apiCode = document.getElementById('apiCode');
  const userName = document.getElementById('userName');
  const secret = document.getElementById('secret');
  const saveBtn = document.getElementById('save');
  const status = document.getElementById('status');

  // Load saved values
  chrome.storage.local.get(['apiCode', 'userName', 'secret'], (data) => {
    if (data.apiCode) apiCode.value = data.apiCode;
    if (data.userName) userName.value = data.userName;
    if (data.secret) secret.value = data.secret;
  });

  saveBtn.addEventListener('click', () => {
    chrome.storage.local.set({
      apiCode: apiCode.value,
      userName: userName.value,
      secret: secret.value
    }, () => {
      status.classList.add('success');
      setTimeout(() => status.classList.remove('success'), 2000);
    });
  });
});
