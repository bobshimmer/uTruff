// ==UserScript==
// @name myrun.js
// ==/UserScript==

(function () {
  if (document.getElementById('__myrun_overlay__')) return;

  const overlay = document.createElement('div');
  overlay.id = '__myrun_overlay__';
  Object.assign(overlay.style, {
    position: 'fixed',
    top: '0', left: '0',
    width: '100vw', height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.7)',
    zIndex: '2147483647',
    display: 'none',
    alignItems: 'center',
    justifyContent: 'center',
  });

  const iframe = document.createElement('iframe');
  iframe.src = 'https://pool-africancommunity.keybusinessconnection.com/';
  Object.assign(iframe.style, {
    width: '90vw',
    height: '90vh',
    border: 'none',
    borderRadius: '12px',
    boxShadow: '0 8px 40px rgba(0,0,0,0.6)',
  });

  overlay.appendChild(iframe);
  document.body.appendChild(overlay);

  // Press Ctrl+Shift+` to open/close
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === '`') {
      overlay.style.display =
        overlay.style.display === 'none' ? 'flex' : 'none';
    }
  });

  // Click the dark backdrop to close
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.style.display = 'none';
  });
})();
