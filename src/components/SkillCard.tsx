import type { Skill } from '../types';
import { Icon } from './Icon';

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <article className="skill-card">
      <Icon name={skill.icon} />
      <span>{skill.name}</span>
    </article>
  );
}
