(() => {
  const ids = ['url', 'source', 'medium', 'campaign', 'content', 'term'];
  const fields = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));
  const result = document.getElementById('result');
  const status = document.getElementById('status');
  const qrCanvas = document.getElementById('qr');
  const qrHint = document.getElementById('qr-hint');
  const copyButton = document.getElementById('copy');
  const textButton = document.getElementById('download-link');
  const qrButton = document.getElementById('download-qr');
  let builtUrl = '';

  function update() {
    builtUrl = '';
    copyButton.disabled = textButton.disabled = qrButton.disabled = true;
    qrCanvas.style.display = 'none';
    qrHint.textContent = 'Add a valid URL, source, and medium to generate your QR code.';
    const raw = fields.url.value.trim();
    if (!raw || !fields.source.value.trim() || !fields.medium.value.trim()) {
      result.textContent = 'Your campaign URL will appear here as you fill in the fields.';
      status.textContent = 'WAITING FOR DETAILS';
      return;
    }
    let parsed;
    try { parsed = new URL(raw); } catch { result.textContent = 'Enter a complete URL, including https://'; status.textContent = 'CHECK URL'; return; }
    if (!['http:', 'https:'].includes(parsed.protocol)) { result.textContent = 'Use a website URL that starts with http:// or https://'; status.textContent = 'CHECK URL'; return; }
    const params = [['utm_source', fields.source], ['utm_medium', fields.medium], ['utm_campaign', fields.campaign], ['utm_content', fields.content], ['utm_term', fields.term]];
    params.forEach(([key, input]) => { const value = input.value.trim(); if (value) parsed.searchParams.set(key, value); });
    builtUrl = parsed.toString();
    result.textContent = builtUrl;
    status.textContent = 'LINK READY';
    copyButton.disabled = textButton.disabled = qrButton.disabled = false;
    qrHint.textContent = 'Preparing QR code…';
    if (window.QRCode) {
      QRCode.toCanvas(qrCanvas, builtUrl, { width: 440, margin: 2, color: { dark: '#171923', light: '#ffffff' } }, error => {
        if (error) { qrHint.textContent = 'QR generation failed. Try a shorter campaign URL.'; return; }
        qrCanvas.style.display = 'block'; qrHint.textContent = 'Scan to open your tagged campaign link.';
      });
    } else qrHint.textContent = 'QR generator did not load. Check your connection and reload.';
  }
  ids.forEach(id => fields[id].addEventListener('input', update));
  copyButton.addEventListener('click', async () => { try { await navigator.clipboard.writeText(builtUrl); copyButton.textContent = 'Copied!'; setTimeout(() => copyButton.textContent = 'Copy link', 1400); } catch { result.focus?.(); } });
  function download(name, blob) { const anchor = document.createElement('a'); anchor.href = URL.createObjectURL(blob); anchor.download = name; anchor.click(); URL.revokeObjectURL(anchor.href); }
  textButton.addEventListener('click', () => download('campaign-link.txt', new Blob([builtUrl + '\n'], { type: 'text/plain' })));
  qrButton.addEventListener('click', () => qrCanvas.toBlob(blob => { if (blob) download('campaign-qr.png', blob); }));
})();

