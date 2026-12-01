/**
 * Bloco horizontal de projeto com numeração técnica em monospace e badges de tecnologias.
 */
export function ProjectRow({ project, index }) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <article className="rounded-xl border border-white/10 bg-surface p-6 transition-colors hover:border-accent/60 sm:p-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
        <div className="flex flex-col items-start gap-4 md:col-span-5">
          <span className="font-mono text-sm font-semibold tracking-wider text-accent">
            {number}
          </span>

          <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {project.title}
          </h3>

          <div
            className="flex flex-wrap items-center gap-2 pt-1"
            aria-label="Tecnologias utilizadas"
          >
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-ink/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 md:col-span-7">
          <dl className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
            <div>
              <dt className="font-semibold text-ink">O que é</dt>
              <dd className="mt-1">{project.whatIs}</dd>
            </div>

            <div>
              <dt className="font-semibold text-ink">
                {project.contributionLabel}
              </dt>
              <dd className="mt-1">{project.contribution}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-accent/10 px-3.5 py-2 font-mono text-xs font-semibold text-accent no-underline transition-colors hover:bg-accent hover:text-zinc-950"
              >
                <span>Ver projeto</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs font-medium text-ink no-underline transition-colors hover:border-accent hover:text-accent"
            >
              <span>Código no GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
