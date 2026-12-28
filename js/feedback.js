// "Request a Feature" form: sends by email, WhatsApp or Facebook.
(() => {
  'use strict';
  const WHATSAPP = '265881199024';
  const FACEBOOK = 'https://www.facebook.com/share/1FopF9fezW/';
  const el = (id) => document.getElementById(id);

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.contact-email').forEach((node) => { node.textContent = CONTACT_EMAIL || 'email coming soon'; });

    const message = () => {
      const text = el('feedbackText').value.trim();
      el('feedbackStatus').textContent = text ? '' : 'Please type your request first.';
      return text ? `NS1 grader request:\n${text}` : '';
    };

    el('menuFeedbackBtn').addEventListener('click', () => {
      el('closeMenuBtn').click();
      el('feedbackStatus').textContent = '';
      el('feedbackOverlay').classList.remove('hidden');
    });
    el('feedbackCloseBtn').addEventListener('click', () => el('feedbackOverlay').classList.add('hidden'));

    el('feedbackEmailBtn').addEventListener('click', () => {
      const text = message();
      if (!text) return;
      if (!CONTACT_EMAIL) { el('feedbackStatus').textContent = 'Email is not set up yet. Use WhatsApp or Facebook.'; return; }
      location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('NS1 grader feature request')}&body=${encodeURIComponent(text)}`;
    });
    el('feedbackWhatsappBtn').addEventListener('click', () => {
      const text = message();
      if (text) window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });
    // Facebook links cannot carry a message, so copy it for the user to paste.
    el('feedbackFacebookBtn').addEventListener('click', () => {
      const text = message();
      if (!text) return;
      const copy = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
      copy.then(() => { el('feedbackStatus').textContent = 'Copied. Paste it into a message on Facebook.'; })
        .catch(() => { el('feedbackStatus').textContent = 'Could not copy. Copy your text before you leave.'; });
      window.open(FACEBOOK, '_blank', 'noopener,noreferrer');
    });
  });
})();
