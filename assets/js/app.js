// ------- Central config for your live links -------
window.PORTFOLIO_CONFIG = {
  name: "Rashmi",
  email: "rashmisingh8837@gmail.com",                  // <-- change
  phone: "8837019437",                     // optional
  location: "India (IST)",
  cvUrl: "assets/files/RASHMI__RESUME.pdf",          // <-- points to your file above
  socials: {
    linkedin: "https://www.linkedin.com/in/your-handle/",
    github: "https://github.com/your-handle",
    x: "https://x.com/your-handle"
  },
  contactEndpoint: ""                           // e.g. "/api/contact" (leave blank to use mailto)
};

// ------- Wire up the DOM once it's loaded -------
document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.PORTFOLIO_CONFIG || {};

  // Email link
  const emailA = document.getElementById('emailLink');
  if (emailA && cfg.email) {
    emailA.textContent = cfg.email;
    emailA.href = `mailto:${cfg.email}`;
  }

  // CV button
  const cvBtn = document.getElementById('cvBtn');
  if (cvBtn && cfg.cvUrl) {
    cvBtn.href = cfg.cvUrl;
    const isPdf = /\.pdf(\?|#|$)/i.test(cfg.cvUrl);
    if (isPdf) cvBtn.setAttribute('download', ''); else cvBtn.removeAttribute('download');
    cvBtn.title = isPdf ? 'Download CV' : 'Open CV';
  }

  // Socials (hide if not set)
  [
    ['linkedinLink', cfg?.socials?.linkedin],
    ['githubLink',   cfg?.socials?.github],
    ['xLink',        cfg?.socials?.x],
  ].forEach(([id, url]) => {
    const a = document.getElementById(id);
    if (!a) return;
    if (url) a.href = url; else a.style.display = 'none';
  });

  // Contact form (POST to endpoint if provided; else mailto fallback)
  const form = document.querySelector('form.form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const [nameInput, emailInput, messageInput] = form.querySelectorAll('input, textarea');
      const payload = {
        name: (nameInput?.value || '').trim(),
        email: (emailInput?.value || '').trim(),
        message: (messageInput?.value || '').trim(),
      };

      if (cfg.contactEndpoint) {
        try {
          const res = await fetch(cfg.contactEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error('Network error');
          alert('Thanks! Your message was sent.');
          form.reset();
          return;
        } catch (err) {
          console.error(err);
          alert('Could not send via server. Falling back to email…');
        }
      }

      if (cfg.email) {
        window.location.href =
          `mailto:${cfg.email}` +
          `?subject=${encodeURIComponent('Portfolio contact from ' + payload.name)}` +
          `&body=${encodeURIComponent(payload.message + '\n\nFrom: ' + payload.name + ' <' + payload.email + '>')}`;
      } else {
        alert('Contact is not configured. Set email in PORTFOLIO_CONFIG.');
      }
    });
  }

  // Footer year (if present)
  const y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();
});
