(function(){
  const navLinks = document.getElementById('navLinks');
  const menuBtn = document.getElementById('menuBtn');
  const themeToggle = document.getElementById('themeToggle');

  function toggleMenu() {
    navLinks.classList.toggle('open');
    const expanded = navLinks.classList.contains('open');
    menuBtn && menuBtn.setAttribute('aria-expanded', expanded);
  }
  menuBtn && menuBtn.addEventListener('click', toggleMenu);

  // Close menu on link click
  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.addEventListener('click', ()=> navLinks.classList.remove('open'));
  });

  // Theme toggle with localStorage and system preference
  function getPreferredTheme(){
    const stored = localStorage.getItem('theme');
    if(stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function setTheme(theme){
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    if(themeToggle) themeToggle.textContent = isDark ? '☀️' : '🌙';
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
  }

  if(themeToggle){
    setTheme(getPreferredTheme());
    themeToggle.addEventListener('click', ()=> setTheme(document.body.classList.contains('dark') ? 'light' : 'dark'));
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      if(!localStorage.getItem('theme')) setTheme(e.matches ? 'dark' : 'light');
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener('click', function(e){
      const target = document.querySelector(this.hash);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Contact form handling
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      if(btn){ btn.disabled = true; btn.textContent = 'Sending...'; }
      setTimeout(()=>{
        if(btn){ btn.disabled = false; btn.textContent = 'Send Message'; }
        alert('Thanks for your message — I will get back to you soon!');
        form.reset();
      }, 900);
    });
  }
})();
