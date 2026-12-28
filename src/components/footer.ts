import { githubProfileSearch, linkedInProfileSearch } from '../data/portfolio';
import { icon } from './icons';

export function footer(): string {
  return `<footer class="site-footer">
    <div class="footer-top">
      <a class="brand" href="#home"><span class="brand-mark">DT</span><span>Dani Tessema</span></a>
      <p>Code. Learn. Innovate.</p>
      <div class="footer-socials">
        <a href="${githubProfileSearch}" target="_blank" rel="noreferrer" aria-label="Search GitHub for Dani Tessema">${icon('github')}</a>
        <a href="${linkedInProfileSearch}" target="_blank" rel="noreferrer" aria-label="Search LinkedIn for Dani Tessema">in</a>
        <a href="mailto:boyd22140@gmail.com" aria-label="Email Dani Tessema">${icon('mail')}</a>
      </div>
    </div>
    <p class="copyright">Copyright © 2026 Dani Tessema.</p>
  </footer>`;
}
