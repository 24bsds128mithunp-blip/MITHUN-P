// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form validation
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const { name, email, phone } = form;

  if (!name.value || !email.value || !phone.value) {
    alert('Please fill out all fields!');
    return;
  }
  alert(`Thanks ${name.value}, your details have been recorded (demo only).`);
  form.reset();
});