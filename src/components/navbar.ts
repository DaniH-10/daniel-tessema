import { icon } from './icons';

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Services', '#services'],
  ['Projects', '#projects'],
  ['Education', '#info'],
  ['Contact', '#contact'],
];

export function navbar(): string {
  const navLinks = links
    .map(([label, href]) => `<li><a href="${href}">${label}</a></li>`)
    .join('');
  return `<header class="site-header">
    <a class="brand" href="#home" aria-label="Dani Tessema, home"><span class="brand-mark">DT</span><span>Dani Tessema</span></a>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">
      <ul>${navLinks}</ul>
      <button class="nav-close" type="button" aria-label="Close menu">${icon('close')}</button>
    </nav>
    <a class="button button-secondary cv-button" href="/dani-tessema-cv.txt" download>Download CV ${icon('arrow')}</a>
    <button class="nav-toggle" type="button" aria-label="Open menu" aria-controls="site-nav" aria-expanded="false">${icon('menu')}</button>
  </header>`;
}
