import { services } from '../data/portfolio';
import { serviceCard } from '../components/cards';

export function servicesSection(): string {
  return `<section class="section-shell section-block" id="services">
    <div class="section-heading"><p class="section-kicker">How I can help</p><h2>My Services</h2><p>What I can do.</p></div>
    <div class="services-grid">${services.map(serviceCard).join('')}</div>
  </section>`;
}
