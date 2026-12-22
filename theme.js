const themeButtons = document.querySelectorAll('#mode-toggle, #mobile-mode-toggle, #work-theme-toggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const themeRoot = document.documentElement;
const reducedMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

const updateThemeButtons = () => {
  const isDark = themeRoot.classList.contains('dark');
  themeButtons.forEach((button) => {
    const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-label', label);
    button.title = label;
  });
  if (themeColorMeta) themeColorMeta.content = isDark ? '#0f172a' : '#ffffff';
};

const toggleTheme = (button, event) => {
  const isDark = !themeRoot.classList.contains('dark');
  const bounds = button.getBoundingClientRect();
  const x = event.detail === 0 ? bounds.left + bounds.width / 2 : event.clientX;
  const y = event.detail === 0 ? bounds.top + bounds.height / 2 : event.clientY;
  const radius = Math.max(
    Math.hypot(x, y),
    Math.hypot(window.innerWidth - x, y),
    Math.hypot(x, window.innerHeight - y),
    Math.hypot(window.innerWidth - x, window.innerHeight - y)
  );

  themeRoot.style.setProperty('--theme-transition-x', `${x}px`);
  themeRoot.style.setProperty('--theme-transition-y', `${y}px`);
  themeRoot.style.setProperty('--theme-transition-radius', `${radius}px`);

  const applyTheme = () => {
    themeRoot.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeButtons();
  };

  if (reducedMotionPreference.matches || typeof document.startViewTransition !== 'function') {
    applyTheme();
    return;
  }

  const ripple = document.createElement('span');
  ripple.className = 'theme-toggle-ripple';
  button.append(ripple);
  window.setTimeout(() => ripple.remove(), 700);
  document.startViewTransition(applyTheme);
};

themeButtons.forEach((button) => {
  button.classList.add('theme-toggle');
  button.addEventListener('click', (event) => toggleTheme(button, event));
});
updateThemeButtons();
