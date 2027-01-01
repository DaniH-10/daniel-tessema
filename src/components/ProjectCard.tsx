import Image from 'next/image';
import { githubProfileUrl } from '../data/portfolio';
import type { Project } from '../types';
import { Icon } from './Icon';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-image">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 560px) calc(100vw - 36px), (max-width: 780px) calc(100vw - 40px), (max-width: 1080px) 50vw, 580px"
        />
      </div>
      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tech-tags">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <div className="project-actions">
          {project.demoUrl ? (
            <a
              className="button button-primary demo-link"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit live site <Icon name="arrow" />
            </a>
          ) : (
            <span
              className="demo-unavailable"
              title="A live demo link was not provided"
            >
              Live demo not linked
            </span>
          )}
          <a
            className="button button-secondary"
            href={githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Find on GitHub <Icon name="arrow" />
          </a>
        </div>
      </div>
    </article>
  );
}
