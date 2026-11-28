(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  const dropdownItems = [...document.querySelectorAll('.nav-item.has-dropdown')];

  const closeMenus = (except) => {
    dropdownItems.forEach((item) => {
      if (item !== except) {
        item.classList.remove('open');
        item.querySelector('.dropdown-trigger').setAttribute('aria-expanded', 'false');
      }
    });
  };

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector('.dropdown-trigger');
    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const shouldOpen = !item.classList.contains('open');
      closeMenus(item);
      item.classList.toggle('open', shouldOpen);
      trigger.setAttribute('aria-expanded', String(shouldOpen));
    });
    item.addEventListener('mouseenter', () => {
      if (window.matchMedia('(min-width: 951px)').matches) {
        closeMenus(item);
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
    item.addEventListener('mouseleave', () => {
      if (window.matchMedia('(min-width: 951px)').matches) {
        item.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-item')) closeMenus();
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    mainNav.classList.toggle('mobile-open', !isOpen);
    if (isOpen) closeMenus();
  });

  mainNav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.matchMedia('(max-width: 950px)').matches) {
        mainNav.classList.remove('mobile-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
        closeMenus();
      }
    });
  });

  const primaryLinks = [...mainNav.querySelectorAll(':scope > a.nav-link')];
  const navSections = primaryLinks
    .map((link) => ({ link, section: document.querySelector(link.getAttribute('href')) }))
    .filter(({ section }) => section);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navSections.forEach(({ link, section }) => {
          link.classList.toggle('active', section === entry.target);
        });
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    navSections.forEach(({ section }) => observer.observe(section));
  }

  const form = document.querySelector('#enquiry-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.elements.name.value.trim();
    const status = form.querySelector('.form-result');
    status.textContent = `Thank you, ${name}. Your enquiry has been prepared. This demonstration form does not send or store messages.`;
    form.reset();
  });

  document.querySelector('#year').textContent = new Date().getFullYear();
})();
