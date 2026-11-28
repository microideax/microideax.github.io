(() => {
  function postHeightToParent() {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        { type: 'resize', height: document.documentElement.scrollHeight },
        '*'
      );
    }
  }

  function closeAllPanels() {
    document.querySelectorAll('.bib-panel:not([hidden])').forEach((panel) => {
      panel.hidden = true;
      const button = document.querySelector('.bib-btn[aria-controls="' + panel.id + '"]');
      if (button) button.setAttribute('aria-expanded', 'false');
    });
  }

  function togglePanel(button) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) return;
    const isOpen = !panel.hidden;
    closeAllPanels();
    if (!isOpen) {
      panel.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      panel.scrollIntoView({ block: 'nearest' });
    }
    postHeightToParent();
  }

  function flash(button, label) {
    if (!button.dataset.label) button.dataset.label = button.textContent;
    clearTimeout(button.timer);
    button.textContent = label;
    button.classList.add('copied');
    button.timer = setTimeout(() => {
      button.textContent = button.dataset.label;
      button.classList.remove('copied');
    }, 1600);
  }

  function fallbackCopy(text, done) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    area.remove();
    done(ok);
  }

  function copyText(text, button) {
    const done = (ok) => flash(button, ok ? 'Copied' : 'Press ⌘C');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => done(true),
        () => fallbackCopy(text, done)
      );
    } else {
      fallbackCopy(text, done);
    }
  }

  document.addEventListener('click', (event) => {
    const bibButton = event.target.closest('.bib-btn');
    if (bibButton) {
      togglePanel(bibButton);
      return;
    }

    const copyButton = event.target.closest('.bib-copy');
    if (copyButton) {
      const panel = copyButton.closest('.bib-panel');
      const source = panel && panel.querySelector('pre');
      if (source) copyText(source.textContent.trim(), copyButton);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeAllPanels();
    postHeightToParent();
  });
})();
