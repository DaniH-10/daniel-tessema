'use client';

import { useEffect, useState } from 'react';
import { Icon } from './Icon';

const links = [
  { label: 'Home', href: '#home', section: 'home' },
  { label: 'About', href: '#about', section: 'about' },
  { label: 'Skills', href: '#skills', section: 'skills' },
  { label: 'Services', href: '#services', section: 'services' },
  { label: 'Projects', href: '#projects', section: 'projects' },
  { label: 'Education', href: '#info', section: 'info' },
  { label: 'Contact', href: '#contact', section: 'contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('main section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Dani Tessema, home" onClick={closeMenu}>
        <span className="brand-mark">DT</span>
        <span>Dani Tessema</span>
      </a>
      <nav
        className={`site-nav${menuOpen ? ' is-open' : ''}`}
        id="site-nav"
        aria-label="Main navigation"
      >
        <ul>
          {links.map((link) => (
            <li key={link.section}>
              <a
                href={link.href}
                aria-current={activeSection === link.section ? 'location' : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="nav-close"
          type="button"
          aria-label="Close menu"
          onClick={closeMenu}
        >
          <Icon name="close" />
        </button>
      </nav>
      <a className="button button-secondary cv-button" href="/dani-tessema-cv.txt" download>
        Download CV <Icon name="arrow" />
      </a>
      <button
        className="nav-toggle"
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-controls="site-nav"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <Icon name={menuOpen ? 'close' : 'menu'} />
      </button>
    </header>
  );
}
