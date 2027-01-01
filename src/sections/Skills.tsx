import { skills } from '../data/portfolio';
import { SkillCard } from '../components/SkillCard';

export function Skills() {
  return (
    <section className="section-shell section-block" id="skills">
      <div className="section-heading">
        <p className="section-kicker">My toolkit</p>
        <h2>My Skills</h2>
        <p>Technologies and tools I work with.</p>
      </div>
      <div className="skills-grid">
        {skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </section>
  );
}
