import { githubProfileUrl, linkedInProfileSearch } from '../data/portfolio';
import { Icon } from './Icon';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a className="brand" href="#home">
          <span className="brand-mark">DT</span>
          <span>Dani Tessema</span>
        </a>
        <p>Code. Learn. Innovate.</p>
        <div className="footer-socials">
          <a
            href={githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dani Tessema on GitHub"
          >
            <Icon name="github" />
          </a>
          <a
            href={linkedInProfileSearch}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Search LinkedIn for Dani Tessema"
          >
            in
          </a>
          <a href="mailto:boyd22140@gmail.com" aria-label="Email Dani Tessema">
            <Icon name="mail" />
          </a>
        </div>
      </div>
      <p className="copyright">Copyright © 2026 Dani Tessema.</p>
    </footer>
  );
}
