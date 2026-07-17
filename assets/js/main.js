  // mobile menu toggle
  const burger = document.querySelector('.burger');
  const navlinks = document.querySelector('.navlinks');
  let menuOpen = false;
  burger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    navlinks.classList.toggle('open', menuOpen);
  });
  // close mobile menu when a real (leaf) link is tapped — but not the dropdown toggles themselves
  navlinks.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const isDropdownToggle = link.parentElement && link.parentElement.classList.contains('has-drop');
    if (!isDropdownToggle) {
      menuOpen = false;
      navlinks.classList.remove('open');
    }
  });

  // dropdown menus: tap-to-open (hover still works on desktop via CSS)
  document.querySelectorAll('.has-drop > a').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = toggle.parentElement;
      const wasOpen = parent.classList.contains('open');
      document.querySelectorAll('.has-drop.open').forEach(el => el.classList.remove('open'));
      if (!wasOpen) parent.classList.add('open');
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-drop')) {
      document.querySelectorAll('.has-drop.open').forEach(el => el.classList.remove('open'));
    }
  });

  // scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:0.15});
  revealEls.forEach(el => io.observe(el));

// contact form (static site — no backend, shows a confirmation message)
function handleContactForm(event){
  event.preventDefault();
  const form = event.target;
  const status = form.querySelector('.form-status');
  if(status){
    status.textContent = "Thanks — we'll be in touch shortly.";
    status.style.color = 'var(--accent)';
  }
  form.reset();
  return false;
}
