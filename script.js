document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('primary-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && siteNav) {
    const closeMenu = () => {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // Active navigation highlight on scroll
  const sections = document.querySelectorAll('main section[id]');
  if (sections.length && 'IntersectionObserver' in window) {
    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        const matches = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', matches);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Expand / Collapse all experience responsibilities
  const toggleAllBtn = document.getElementById('toggle-all-exp');
  const roleDetails = document.querySelectorAll('.role-details');

  if (toggleAllBtn && roleDetails.length) {
    const syncToggleButton = () => {
      const allOpen = Array.from(roleDetails).every((el) => el.open);
      toggleAllBtn.textContent = allOpen ? 'Collapse all details' : 'Expand all details';
      toggleAllBtn.setAttribute('aria-pressed', String(allOpen));
    };

    toggleAllBtn.addEventListener('click', () => {
      const shouldOpen = !Array.from(roleDetails).every((el) => el.open);
      roleDetails.forEach((el) => {
        el.open = shouldOpen;
      });
      syncToggleButton();
    });

    roleDetails.forEach((el) => {
      el.addEventListener('toggle', syncToggleButton);
    });

    syncToggleButton();
  }

  // Copy contact info buttons
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy');
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        const originalText = button.textContent;
        button.textContent = 'Copied';
        button.classList.add('copied');

        window.setTimeout(() => {
          button.textContent = originalText;
          button.classList.remove('copied');
        }, 1800);
      } catch {
        // Fallback if clipboard API is unavailable
        const range = document.createRange();
        const link = button.previousElementSibling;
        if (link) {
          range.selectNodeContents(link);
          const selection = window.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(range);
        }
      }
    });
  });

  // Ensure all details expand automatically before printing
  window.addEventListener('beforeprint', () => {
    roleDetails.forEach((el) => {
      el.dataset.wasOpen = String(el.open);
      el.open = true;
    });
  });

  window.addEventListener('afterprint', () => {
    roleDetails.forEach((el) => {
      if (el.dataset.wasOpen === 'false') {
        el.open = false;
      }
      delete el.dataset.wasOpen;
    });
  });
});
