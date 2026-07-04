// Jesar Group - Interactive Features & Animations (Vanilla JS)

document.addEventListener('DOMContentLoaded', () => {
  // 1. Service Cards Scroll Reveal Animation
  const cards = document.querySelectorAll('.service-card');
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Subtle staggered fade-in and slide-up
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, index * 80);
        // Once revealed, no need to keep observing
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  cards.forEach(card => {
    revealObserver.observe(card);
  });

  // 2. Sticky Header Scroll Effect (Shadow and background transition)
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.style.boxShadow = 'var(--shadow-md)';
      header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
      header.style.backdropFilter = 'blur(8px)';
    } else {
      header.style.boxShadow = 'none';
      header.style.backgroundColor = '#ffffff';
      header.style.backdropFilter = 'none';
    }
  });

  // 3. Mobile Navigation Menu Toggle
  const mobileMenuBtn = document.querySelector('#mobile-menu-btn');
  const mobileMenu = document.querySelector('#mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileMenu.classList.contains('open');
      if (isOpen) {
        mobileMenu.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      } else {
        mobileMenu.classList.add('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileMenu.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close menu when clicking on any link inside
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Smooth Anchor Link Navigation
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Calculate offset for sticky header
        const headerHeight = header.offsetHeight || 73;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // 5. Active Link Highlight on Scroll
  const sections = document.querySelectorAll('section, footer');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const headerHeight = header.offsetHeight || 73;
    const scrollPosition = window.scrollY + headerHeight + 100; // threshold for trigger

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (sectionId && scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = sectionId;
      }
    });

    // Special check for bottom of page (Footer contact)
    if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 100) {
      currentSectionId = 'contact';
    }

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
});
