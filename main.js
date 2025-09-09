// Basic interactivity: nav toggle, theme toggle, simple contact handler
document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.getElementById('navMenu');
  navToggle && navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('show');
  });

  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  // load saved
  const saved = localStorage.getItem('theme');
  if(saved === 'dark') root.setAttribute('data-theme','dark');

  themeToggle && themeToggle.addEventListener('click', () => {
    if(root.getAttribute('data-theme') === 'dark'){
      root.removeAttribute('data-theme');
      localStorage.setItem('theme','light');
    } else {
      root.setAttribute('data-theme','dark');
      localStorage.setItem('theme','dark');
    }
  });
});

// fake contact handling (no server) — stores message in localStorage and shows a small alert
function handleContact(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if(!name || !email || !message){ alert('تکایە هەموو خانەکان پڕ بکە'); return; }
  const submissions = JSON.parse(localStorage.getItem('submissions') || '[]');
  submissions.push({name,email,message,when:new Date().toISOString()});
  localStorage.setItem('submissions', JSON.stringify(submissions));
  alert('پەیامەکەت سەقڵ بۆ ماڵپەر — سوپاس!');
  e.target.reset();
}
