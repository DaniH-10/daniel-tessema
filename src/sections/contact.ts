import { githubProfileSearch, linkedInProfileSearch } from '../data/portfolio';
import { icon } from '../components/icons';

export function contactSection(): string {
  return `<section class="contact-section section-block" id="contact">
    <div class="contact-layout section-shell">
      <div class="contact-copy">
        <p class="section-kicker">Let's talk</p><h2>Contact Me</h2>
        <p class="contact-intro">I'm open to internships, freelance projects, collaborations, and opportunities to create meaningful digital experiences.</p>
        <div class="contact-details">
          <a href="mailto:boyd22140@gmail.com">${icon('mail')}<span>boyd22140@gmail.com</span></a>
          <a href="https://maps.google.com/?q=Jimma,Ethiopia" target="_blank" rel="noreferrer">${icon('map')}<span>Jimma, Ethiopia</span></a>
          <a href="${githubProfileSearch}" target="_blank" rel="noreferrer">${icon('github')}<span>GitHub</span></a>
          <a href="${linkedInProfileSearch}" target="_blank" rel="noreferrer"><span class="linkedin-mark">in</span><span>LinkedIn</span></a>
        </div>
        <p class="availability"><span class="status-dot"></span> Open for freelance and internship opportunities.</p>
      </div>
      <div class="contact-card">
        <h3>Send a message</h3>
        <p class="form-note">Send an email directly, or configure a form endpoint to receive messages here.</p>
        <form id="contact-form" data-endpoint="">
          <div class="form-row">
            <label>Full Name<input name="fullname" type="text" autocomplete="name" placeholder="Your name" required minlength="2"></label>
            <label>Email Address<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required></label>
          </div>
          <label>Subject<input name="subject" type="text" placeholder="What is this about?" required minlength="3"></label>
          <label>Message<textarea name="message" rows="5" placeholder="Tell me about your project..." required minlength="10"></textarea></label>
          <button class="button button-primary submit-button" type="submit">Send Message ${icon('send')}</button>
          <p class="form-feedback" id="form-feedback" role="status" aria-live="polite"></p>
        </form>
      </div>
    </div>
  </section>`;
}
