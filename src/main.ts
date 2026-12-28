import './styles/global.css';
import './styles/layout.css';
import { footer } from './components/footer';
import { navbar } from './components/navbar';
import { aboutSection } from './sections/about';
import { contactSection } from './sections/contact';
import { educationSection } from './sections/education';
import { homeSection } from './sections/home';
import { projectsSection } from './sections/projects';
import { servicesSection } from './sections/services';
import { skillsSection } from './sections/skills';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('The portfolio application root was not found.');

app.innerHTML = `${navbar()}<main>${homeSection()}${aboutSection()}${skillsSection()}${servicesSection()}${projectsSection()}${educationSection()}${contactSection()}</main>${footer()}`;

const siteNav = document.querySelector<HTMLElement>('#site-nav');
const menuToggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
const menuClose = document.querySelector<HTMLButtonElement>('.nav-close');

function closeMenu(): void {
  siteNav?.classList.remove('is-open');
  document.body.classList.remove('menu-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = siteNav?.classList.toggle('is-open') ?? false;
  document.body.classList.toggle('menu-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
menuClose?.addEventListener('click', closeMenu);
siteNav?.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});
document.addEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key === 'Escape') closeMenu();
});

const sections = document.querySelectorAll<HTMLElement>('main section[id]');
const navAnchors = document.querySelectorAll<HTMLAnchorElement>('.site-nav a');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const activeLink = document.querySelector<HTMLAnchorElement>(
        `.site-nav a[href="#${entry.target.id}"]`,
      );
      navAnchors.forEach((link) => link.removeAttribute('aria-current'));
      activeLink?.setAttribute('aria-current', 'location');
    }
  },
  { rootMargin: '-35% 0px -55% 0px' },
);
sections.forEach((section) => sectionObserver.observe(section));

const form = document.querySelector<HTMLFormElement>('#contact-form');
const feedback = document.querySelector<HTMLParagraphElement>('#form-feedback');
if (form && import.meta.env.VITE_CONTACT_ENDPOINT) {
  form.dataset.endpoint = import.meta.env.VITE_CONTACT_ENDPOINT.trim();
}
form?.addEventListener('submit', async (event: SubmitEvent) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  if (!feedback) throw new Error('The contact form feedback element was not found.');

  const endpoint = form.dataset.endpoint?.trim();
  if (!endpoint) {
    feedback.textContent =
      'The message form is not connected yet. Please email boyd22140@gmail.com directly.';
    feedback.classList.add('error');
    return;
  }

  const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;
  feedback.textContent = 'Sending your message…';
  feedback.classList.remove('error');
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
    });
    if (!response.ok) {
      throw new Error(`The message service responded with status ${response.status}.`);
    }
    form.reset();
    feedback.textContent = 'Thanks — your message has been sent.';
  } catch (error) {
    feedback.textContent =
      error instanceof Error
        ? 'Your message could not be sent. Please try again or email boyd22140@gmail.com.'
        : 'An unexpected error prevented your message from being sent.';
    feedback.classList.add('error');
    console.error('Contact form submission failed:', error);
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});
