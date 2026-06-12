document.addEventListener('DOMContentLoaded', () => {
  // ── Mobile Menu Toggle ──
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMenu() {
    mobileNav.classList.toggle('active');
  }

  mobileMenuBtn.addEventListener('click', toggleMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (!mobileNav.contains(event.target) && !mobileMenuBtn.contains(event.target) && mobileNav.classList.contains('active')) {
      toggleMenu();
    }
  });

  // ── Terminal Typing Effect ──
  const terminal = document.getElementById('terminal');
  const cursor = document.querySelector('.terminal-cursor');
  
  const terminalLines = [
    { text: 'const lucidForge = {', className: 'code-keyword' },
    { text: '  role: "Solo Founder & Lead Developer",', className: '' },
    { text: '  stack: ["React", "Next.js", "Node", "TypeScript"],', className: '' },
    { text: '  status: "Available for new projects"', className: 'text-mint' },
    { text: '};', className: 'code-keyword' },
    { text: '> Initializing build sequence...', className: 'text-mint', isCommand: true }
  ];

  let lineIndex = 0;
  let charIndex = 0;
  let currentLineElement = null;

  function typeLine() {
    if (lineIndex >= terminalLines.length) {
      return; // Finished typing
    }

    const lineData = terminalLines[lineIndex];
    
    if (!currentLineElement) {
      currentLineElement = document.createElement('span');
      currentLineElement.className = `terminal-line ${lineData.className || ''}`;
      // Insert before the cursor
      terminal.insertBefore(currentLineElement, cursor);
    }

    if (charIndex < lineData.text.length) {
      currentLineElement.textContent += lineData.text.charAt(charIndex);
      charIndex++;
      // Typing speed varies slightly for realism
      const delay = lineData.isCommand ? 50 : Math.random() * 30 + 20;
      setTimeout(typeLine, delay);
    } else {
      // Line finished, move to next
      lineIndex++;
      charIndex = 0;
      currentLineElement = null;
      setTimeout(typeLine, 300); // Pause between lines
    }
  }

  // Start typing effect after a short delay
  setTimeout(typeLine, 800);

  // ── Contact Form Handler ──
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      // Simulate form submission
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        alert('Thank you! Your message has been received. I will get back to you within 24 hours.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }
});