const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const filterButtons = document.querySelectorAll('.filter-btn');
const courseCards = document.querySelectorAll('.course-card');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const formStatus = document.getElementById('formStatus');
const newsletterStatus = document.getElementById('newsletterStatus');

menuToggle.addEventListener('click', () => {
  siteNav.classList.toggle('open');
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;

    courseCards.forEach(card => {
      const category = card.dataset.category;
      if (filter === 'all' || filter === category) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
    formStatus.textContent = 'Please fill out all fields to submit your message.';
    formStatus.style.color = '#f87171';
    return;
  }

  formStatus.textContent = 'Thanks! Your message has been sent. Our team will contact you soon.';
  formStatus.style.color = '#34d399';
  contactForm.reset();
});

newsletterForm.addEventListener('submit', event => {
  event.preventDefault();
  const newsletterEmail = document.getElementById('newsletterEmail');

  if (!newsletterEmail.value.trim()) {
    newsletterStatus.textContent = 'Enter a valid email address.';
    newsletterStatus.style.color = '#f87171';
    return;
  }

  newsletterStatus.textContent = 'Subscribed! You will receive the latest AkiTech updates.';
  newsletterStatus.style.color = '#34d399';
  newsletterForm.reset();
});
