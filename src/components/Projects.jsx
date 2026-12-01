import { projects } from '../data/portfolio';
import { ProjectRow } from './ProjectRow';

/**
 * Seção de projetos com blocos horizontais técnicos empilhados.
 */
export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="titulo-projetos"
      className="py-16 sm:py-24"
    >
      <h2
        id="titulo-projetos"
        className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
      >
        Projetos
      </h2>

      <div className="mt-10 space-y-6">
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
