(() => {
  const links = window.BOUTIQUE_LINKS || {};
  const notice = document.querySelector('.notice');
  const messages = {
    gpay: 'Online payment will be available soon. Thank you for your patience.',
    instagram: 'Our Instagram link will be available soon.',
    whatsapp: 'Our WhatsApp chat will be available soon.'
  };
  let timer;
  document.querySelectorAll('[data-link]').forEach(link => {
    const key = link.dataset.link;
    const destination = (links[key] || '').trim();
    if (/^(https?:\/\/|upi:\/\/)/i.test(destination)) {
      link.href = destination;
      if (/^https?:\/\//i.test(destination)) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
    } else {
      link.addEventListener('click', event => {
        event.preventDefault();
        clearTimeout(timer);
        notice.textContent = messages[key];
        notice.hidden = false;
        timer = setTimeout(() => { notice.hidden = true; }, 5000);
      });
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') notice.hidden = true;
  });
})();
