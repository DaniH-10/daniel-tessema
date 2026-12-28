import { projects } from '../data/portfolio';
import { projectCard } from '../components/cards';
import { icon } from '../components/icons';

export function projectsSection(): string {
  return `<section class="projects-section section-block" id="projects">
    <div class="section-shell">
      <div class="section-heading projects-heading"><p class="section-kicker">${icon('code')} Selected work</p><h2>Some of my <span>Works.</span></h2><p>Here are two projects I have built using modern web technologies.</p></div>
      <div class="projects-grid">${projects.map(projectCard).join('')}</div>
    </div>
  </section>`;
}
