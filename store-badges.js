// Detecção de plataforma (só no cliente). O HTML inicial já traz os dois selos;
// aqui apenas escondemos o selo da outra plataforma e mostramos um link de texto.
(function () {
  function detect(ua, maxTouchPoints) {
    if (/iPhone|iPad|iPod/.test(ua)) return 'ios';
    if (/Macintosh/.test(ua) && maxTouchPoints > 1) return 'ios';
    if (/Android/.test(ua)) return 'android';
    return 'desktop';
  }

  var platform = detect(navigator.userAgent || '', navigator.maxTouchPoints || 0);
  if (platform === 'desktop') return;

  var other = platform === 'ios' ? 'android' : 'ios';
  var label = platform === 'ios' ? 'Também no Google Play' : 'Também na App Store';

  document.querySelectorAll('[data-store-badges]').forEach(function (group) {
    var hidden = group.querySelector('[data-store="' + other + '"]');
    if (!hidden) return;
    hidden.style.display = 'none';

    var alt = group.parentElement.querySelector('[data-store-alt]');
    if (!alt) {
      alt = document.createElement('p');
      alt.className = 'text-sm mt-1 w-full text-center';
      group.insertAdjacentElement('afterend', alt);
    }
    var a = document.createElement('a');
    a.href = hidden.href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = label;
    a.className = 'text-gray-500 underline hover:text-primary';
    alt.appendChild(a);
  });
})();
