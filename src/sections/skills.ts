import { skills } from '../data/portfolio';
import { skillCard } from '../components/cards';

export function skillsSection(): string {
  return `<section class="section-shell section-block" id="skills">
    <div class="section-heading"><p class="section-kicker">My toolkit</p><h2>My Skills</h2><p>Technologies and tools I work with.</p></div>
    <div class="skills-grid">${skills.map(skillCard).join('')}</div>
  </section>`;
}
