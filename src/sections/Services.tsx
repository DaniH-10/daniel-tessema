import { services } from '../data/portfolio';
import { ServiceCard } from '../components/ServiceCard';

export function Services() {
  return (
    <section className="section-shell section-block" id="services">
      <div className="section-heading">
        <p className="section-kicker">How I can help</p>
        <h2>My Services</h2>
        <p>What I can do.</p>
      </div>
      <div className="services-grid">
        {services.map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>
    </section>
  );
}
