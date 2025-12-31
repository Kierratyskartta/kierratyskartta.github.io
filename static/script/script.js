(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const YEAR = document.getElementById('year');

  // Persisted theme
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') {
    root.classList.add(saved);
  }

  // Toggle theme
  toggle?.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    if (!isDark) root.classList.add('light'); else root.classList.remove('light');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // Current year
  if (YEAR) YEAR.textContent = new Date().getFullYear();

  // Rebuild email links client-side to limit scraping of static HTML
  const rebuildEmailLinks = () => {
    const emailLinks = document.querySelectorAll('[data-email-user][data-email-domain]');
    emailLinks.forEach((link) => {
      const user = link.getAttribute('data-email-user');
      const domain = link.getAttribute('data-email-domain');
      if (!user || !domain)
        return;

      const address = `${user}@${domain}`;
      link.href = `mailto:${address}`;
      if (!link.textContent.trim()) {
        link.textContent = address;
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', rebuildEmailLinks);
  } else {
    rebuildEmailLinks();
  }
})();


