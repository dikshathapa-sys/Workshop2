// MENU TOGGLE
const menuBtn = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        // swap icon
        menuBtn.innerHTML = isOpen ? '<span class="icon" aria-hidden="true">✕</span>' : '<span class="icon" aria-hidden="true">☰</span>';
    });

    // close menu when any nav link is clicked(Good for Mobile UX)
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('open')){
                navLinks.classList.remove('open');
                menuBtn.setAttribute('aria-expanded', 'false');
                menuBtn.innerHTML = '<span class="icon">☰</span>';
            }
        });
    });
}

// Scroll progress indicator
const progressBar = document.getElementById('progress-bar');
function updateProgress(){
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;

    progressBar.style.width = pct + '%'; //update bar width
    progressBar.setAttribute('aria-valuenow', pct); //accessiblity
}

window.addEventListener('scroll', updateProgress);
window.addEventListener('resize', updateProgress);
updateProgress(); // initial

// Form Validation and Handling
const contactForm = document.getElementById('contact-form-id');
const formMessage = document.getElementById('form-message');
const labels = document.querySelectorAll('.form-label');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valid = true;

     // Check empty fields
        if (!name) {
            document.querySelector('label[for="name"]').classList.add('error');
            valid = false;
        }
        if (!email) {
            document.querySelector('label[for="email"]').classList.add('error');
            valid = false;
        }
        if (!message) {
            document.querySelector('label[for="message"]').classList.add('error');
            valid = false;
        }

        // If any field empty → show warning
        if (!valid) {
            formMessage.textContent = "⚠ Please fill all required fields.";
            formMessage.classList.add('error');
            formMessage.classList.remove('success');
            return;
        }

        // Email format validation
        if (!emailRegex.test(email)) {
            document.querySelector('label[for="email"]').classList.add('error');
            formMessage.textContent = "⚠ Please enter a valid email address.";
            formMessage.classList.add('error');
            formMessage.classList.remove('success');
            return;
        }

        // Successful submission message
        formMessage.textContent = 'Thank you — your message has been received!';
        formMessage.classList.remove('error');
        formMessage.classList.add('success');

        // Reset form fields
        contactForm.reset();

        // Remove message after 5 seconds
        setTimeout(() => {
            formMessage.textContent = "";
        }, 5000);
    });
}

// Auto Update Year for footer
document.getElementById('year').textContent = new Date().getFullYear().toString();

// Skill Button Animation
document.querySelectorAll('.skill-box').forEach(btn => {
  btn.addEventListener('click', () => {
    // simple UI feedback: flash gradient then return
    btn.animate(
        [{ transform:'scale(1)' }, { transform:'scale(1.05)' }, { transform:'scale(1)' }], { duration: 350 });
  });

  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      btn.click();
    }
  });
});