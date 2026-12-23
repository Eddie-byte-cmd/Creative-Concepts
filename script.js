// Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => console.log('Service Worker Registered'))
      .catch((err) => console.log('Service Worker: Error: ', err));
  });
}

// Mobile Menu Toggle logic
const mobileMenu = document.getElementById('mobile-menu');
const menuBtn = document.getElementById('menu-btn');

const openMobileMenu = () => {
  mobileMenu.classList.remove('hidden');
  setTimeout(() => {
    mobileMenu.classList.remove('translate-x-full');
  }, 10);
};

const closeMobileMenu = () => {
  mobileMenu.classList.add('translate-x-full');
  setTimeout(() => {
    mobileMenu.classList.add('hidden');
  }, 500);
};

if (menuBtn) {
  menuBtn.addEventListener('click', openMobileMenu);
}

const closeMenuBtn = document.getElementById('close-menu');
if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMobileMenu);
if (mobileMenu) {
  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMobileMenu));
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('main-nav');
  const navContainer = nav.querySelector('.container');
  if (window.scrollY > 50) {
    navContainer.classList.add('py-2', 'shadow-xl');
    navContainer.classList.remove('py-3');
  } else {
    navContainer.classList.add('py-3');
    navContainer.classList.remove('py-2', 'shadow-xl');
  }
});

// GSAP Animations & ScrollTrigger
document.addEventListener('DOMContentLoaded', () => {
  // Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  const odometerCounters = document.querySelectorAll('.odometer-counter');
  odometerCounters.forEach((counter) => {
    const target = Number(counter.dataset.counter);
    const suffix = counter.dataset.suffix || '';
    const digits = String(target).split('');
    counter.setAttribute('aria-label', `${target}${suffix}`);
    counter.replaceChildren();

    const reels = digits.map((digit) => {
      const digitWindow = document.createElement('span');
      digitWindow.className = 'odometer-digit';
      digitWindow.setAttribute('aria-hidden', 'true');

      const reel = document.createElement('span');
      reel.className = 'odometer-digit__reel';
      for (let cycle = 0; cycle < 3; cycle += 1) {
        for (let value = 0; value < 10; value += 1) {
          const number = document.createElement('span');
          number.textContent = String(value);
          reel.append(number);
        }
      }

      digitWindow.append(reel);
      counter.append(digitWindow);
      return { reel, target: 20 + Number(digit) };
    });

    if (suffix) {
      const suffixElement = document.createElement('span');
      suffixElement.className = 'odometer-suffix';
      suffixElement.textContent = suffix;
      suffixElement.setAttribute('aria-hidden', 'true');
      counter.append(suffixElement);
    }

    const animateCounter = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        reels.forEach(({ reel, target: digit }) => {
          reel.style.transform = `translateY(-${digit}em)`;
        });
        return;
      }

      reels.forEach(({ reel, target: digit }, index) => {
        gsap.to(reel, {
          y: `-${digit}em`,
          duration: 2.4,
          delay: index * 0.08,
          ease: 'power3.out'
        });
      });
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          animateCounter();
          observer.disconnect();
        }
      }, { threshold: 0.5 });
      observer.observe(counter);
    } else {
      animateCounter();
    }
  });

  // --- LIGHTBOX INTERACTIVITY ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const closeLightbox = document.getElementById('close-lightbox');

  const portfolioItems = document.querySelectorAll('.portfolio-item');
  portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img').src;
      const title = item.querySelector('h3').textContent;
      const category = item.querySelector('span').textContent;

      lightboxImg.src = img;
      lightboxTitle.textContent = title;
      lightboxCategory.textContent = category;

      lightbox.classList.remove('opacity-0', 'pointer-events-none');
      gsap.from(lightboxImg, { scale: 0.9, opacity: 0, duration: 0.5, ease: 'power2.out' });
    });
  });

  const hideLightbox = () => {
    lightbox.classList.add('opacity-0', 'pointer-events-none');
  };

  if (closeLightbox) closeLightbox.addEventListener('click', hideLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) hideLightbox(); });

  // --- FORM VALIDATION ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const formspreeEndpoint = document.querySelector('meta[name="formspree-endpoint"]').content.trim();
    const contactFormStatus = document.getElementById('contact-form-status');
    const projectTypeSummary = document.querySelector('#project-type-summary span');
    const projectTypeOptions = contactForm.querySelectorAll('input[name="projectType"]');

    const updateProjectTypeSummary = () => {
      const selectedTypes = Array.from(projectTypeOptions)
        .filter((option) => option.checked)
        .map((option) => option.value);
      projectTypeSummary.textContent = selectedTypes.length
        ? selectedTypes.join(', ')
        : 'Select project types (optional)';
    };

    projectTypeOptions.forEach((option) => {
      option.addEventListener('change', updateProjectTypeSummary);
    });
    contactForm.addEventListener('reset', () => {
      window.setTimeout(updateProjectTypeSummary, 0);
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      const formSnapshot = Array.from(contactForm.elements, (control) => ({
        control,
        value: control.value,
        checked: control.checked
      }));
      const formData = new FormData(contactForm);

      btn.disabled = true;
      btn.textContent = 'Sending...';
      contactFormStatus.classList.remove('text-green-600', 'dark:text-green-400', 'text-red-600', 'dark:text-red-400');
      formData.set('submittedAt', new Date().toISOString());
      contactFormStatus.textContent = 'Your order has been received. We will be in touch soon.';
      contactFormStatus.classList.add('text-green-600', 'dark:text-green-400');
      contactForm.reset();

      try {
        if (!formspreeEndpoint) {
          throw new Error('The Formspree endpoint is not configured.');
        }

        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData
        });

        if (!response.ok) {
          throw new Error(`Order submission failed with status ${response.status}.`);
        }
      } catch (error) {
        console.error('Contact form submission failed:', error);
        formSnapshot.forEach(({ control, value, checked }) => {
          if ('value' in control) control.value = value;
          if ('checked' in control) control.checked = checked;
        });
        updateProjectTypeSummary();
        contactFormStatus.classList.remove('text-green-600', 'dark:text-green-400');
        contactFormStatus.textContent = 'We could not submit your order. Please try again or contact us by email.';
        contactFormStatus.classList.add('text-red-600', 'dark:text-red-400');
      } finally {
        btn.disabled = false;
        btn.textContent = originalText;
      }
    });
  }

  // --- PWA INSTALL PROMPT ---
  let deferredPrompt;
  const installBtn = document.createElement('button');
  installBtn.id = 'install-pwa';
  installBtn.className = 'fixed bottom-10 right-10 z-[100] bg-brand-accent text-white px-6 py-3 rounded-full font-bold shadow-2xl opacity-0 pointer-events-none transition-all duration-500 hover:scale-110';
  installBtn.innerHTML = 'Install App ⚡';
  document.body.appendChild(installBtn);

  // --- PUSH NOTIFICATIONS STUB (Phase 4) ---
  const notifyBtn = document.createElement('button');
  notifyBtn.className = 'fixed bottom-24 right-10 z-[100] bg-white text-black dark:bg-slate-800 dark:text-white p-4 rounded-full shadow-2xl transition-all duration-500 hover:scale-110 flex items-center gap-2 text-xs font-bold';
  notifyBtn.innerHTML = '🔔 Get Updates';
  document.body.appendChild(notifyBtn);

  notifyBtn.addEventListener('click', () => {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        new Notification("Creative Concepts", {
          body: "Thanks for subscribing to our updates!",
          icon: "icons/icon-192x192.svg"
        });
        notifyBtn.style.display = 'none';
      }
    });
  });

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.classList.remove('opacity-0', 'pointer-events-none');
  });

  installBtn.addEventListener('click', () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choice) => {
        if (choice.outcome === 'accepted') {
          installBtn.classList.add('opacity-0', 'pointer-events-none');
        }
        deferredPrompt = null;
      });
    }
  });

  // --- GSAP REFINEMENTS ---
  const tl = gsap.timeline();
  
  // Safety timeout for loader
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader && loader.style.display !== 'none') {
      loader.style.opacity = '0';
      setTimeout(() => loader.style.display = 'none', 500);
    }
  }, 2000);

  tl.to('#loader', {
    opacity: 0,
    duration: 0.8,
    ease: 'power2.inOut',
    onComplete: () => {
      document.getElementById('loader').style.display = 'none';
    }
  })
  .from('#hero-tag', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' })
  .from('#hero-slogan', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
  .from('#hero-title', { y: 40, opacity: 0, duration: 1, ease: 'power4.out' }, '-=0.6')
  .from('#hero-sub', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.8')
  .from('#hero-cta', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.8');

  // Reveal animations on scroll
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  });

  // Service items hover effect (optional GSAP refinement)
  const serviceItems = document.querySelectorAll('.service-item');
  serviceItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      gsap.to(item.querySelector('span'), { x: 20, duration: 0.4, ease: 'power2.out' });
    });
    item.addEventListener('mouseleave', () => {
      gsap.to(item.querySelector('span'), { x: 0, duration: 0.4, ease: 'power2.out' });
    });
  });
});

// PWA: BeforeInstallPrompt event listener for custom "Add to Home Screen"
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  // Logic for custom install button could be added here
});
