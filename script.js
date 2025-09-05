
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

const form = document.getElementById('contactForm');
const status = document.getElementById('form-status');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name) return showStatus('Please enter your name', true);
  if (!validateEmail(email)) return showStatus('Please enter a valid email', true);
  if (message.length < 8) return showStatus('Message should be at least 8 characters', true);

  showStatus('Message sent successfully!', false);
  form.reset();
});

function showStatus(msg, isError) {
  status.textContent = msg;
  status.style.color = isError ? 'red' : 'green';
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
