import type { Project, Service, Skill } from '../types';
import { icon } from './icons';

export function skillCard(skill: Skill): string {
  return `<article class="skill-card">${icon(skill.icon)}<span>${skill.name}</span></article>`;
}

export function serviceCard(service: Service): string {
  return `<article class="service-card">
    <span class="service-icon">${icon(service.icon)}</span>
    <h3>${service.title}</h3>
    <p>${service.description}</p>
  </article>`;
}

export function projectCard(project: Project): string {
  const tags = project.technologies
    .map((technology) => `<span>${technology}</span>`)
    .join('');
  const repositoryUrl = `https://github.com/search?q=${encodeURIComponent(project.repositorySearch)}&type=repositories`;
  return `<article class="project-card">
    <div class="project-image"><img src="${project.image}" alt="${project.imageAlt}" loading="lazy"></div>
    <div class="project-content">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="tech-tags">${tags}</div>
      <div class="project-actions">
        <span class="demo-unavailable" title="A live demo link was not provided">Live demo not linked</span>
        <a class="button button-secondary" href="${repositoryUrl}" target="_blank" rel="noreferrer">Find on GitHub ${icon('arrow')}</a>
      </div>
    </div>
  </article>`;
}
