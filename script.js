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
    [
      { text: 'const ', className: 'keyword' },
      { text: 'lucidForge', className: 'variable' },
      { text: ' = {', className: 'keyword' },
    ],
    [
      { text: '  stack', className: '' },
      { text: ': [', className: 'keyword' },
      { text: '"React"', className: 'value' },
      { text: ', ', className: 'keyword' },
      { text: '"Next.js"', className: 'value' },
      { text: ', ', className: 'keyword' },
      { text: '"Node"', className: 'value' },
      { text: ', ', className: 'keyword' },
      { text: '"TypeScript"', className: 'value' },
      { text: '],', className: 'keyword' },
    ],
    [
      { text: '  available', className: '' },
      { text: ': ', className: 'keyword' },
      { text: 'true', className: 'variable' },
      { text: ',', className: 'keyword' },
    ],
    [
      { text: '  focus', className: '' },
      { text: ': ', className: 'keyword' },
      { text: '"shipping great products"', className: 'value' },
      { text: ',', className: 'keyword' },
    ],
    [
      { text: '};', className: 'keyword' },
    ],
    [
      { text: '▶ Ready to build.', className: 'variable', isCommand: true },
    ],
  ];

  let lineIndex = 0;
  let tokenIndex = 0;
  let charIndex = 0;
  let currentLineEl = null;
  let currentTokenEl = null;

  function typeLine() {
    if (lineIndex >= terminalLines.length) return;

    const tokens = terminalLines[lineIndex];

    if (!currentLineEl) {
      currentLineEl = document.createElement('span');
      currentLineEl.className = 'terminal-line';
      if (tokens[0].isCommand) currentLineEl.style.fontStyle = 'italic';
      terminal.insertBefore(currentLineEl, cursor);
    }

    const token = tokens[tokenIndex];

    if (!currentTokenEl) {
      currentTokenEl = document.createElement('span');
      if (token.className) currentTokenEl.className = token.className;
      currentLineEl.appendChild(currentTokenEl);
    }

    if (charIndex < token.text.length) {
      currentTokenEl.textContent += token.text.charAt(charIndex);
      charIndex++;
      const delay = token.isCommand ? 55 : Math.random() * 25 + 18;
      setTimeout(typeLine, delay);
    } else {
      tokenIndex++;
      charIndex = 0;
      currentTokenEl = null;

      if (tokenIndex < tokens.length) {
        setTimeout(typeLine, 0);
      } else {
        lineIndex++;
        tokenIndex = 0;
        currentLineEl = null;
        setTimeout(typeLine, 280);
      }
    }
  }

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