(() => {
  const stopButton = document.getElementById('stopReading');
  if (!stopButton) return;

  stopButton.addEventListener('click', () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    document.querySelectorAll('iframe.orientation-reference-frame').forEach(frame => {
      try { frame.contentWindow?.speechSynthesis?.cancel(); } catch { /* El marco puede haberse cerrado durante la lectura. */ }
    });
  });
})();
