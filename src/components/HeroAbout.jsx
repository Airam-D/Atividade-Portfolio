import { useState } from 'react';
import { profile } from '../data/portfolio';

/**
 * Seção inicial de apresentação em dark mode com grade arquitetônica, tag técnica e moldura de foto.
 */
export function HeroAbout() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="sobre"
      aria-labelledby="titulo-principal"
      className="bg-arch-grid border-b border-white/10"
    >
      <div className="mx-auto flex min-h-[78vh] max-w-5xl items-center px-4 py-16 sm:px-8 sm:py-20">
        <div className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_320px] lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-surface px-3.5 py-1.5 font-mono text-xs text-muted">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-accent"
              />
              <span>SENAI • Técnico em Desenvolvimento de Sistemas</span>
            </div>

            <h1
              id="titulo-principal"
              className="mt-6 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              {profile.name}
            </h1>

            <p className="mt-4 max-w-xl text-xl font-medium leading-snug text-accent sm:text-2xl">
              {profile.subtitle}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
              {profile.about}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-opacity hover:opacity-90 sm:text-base"
              >
                GitHub
              </a>
              <a
                href="#contato"
                className="inline-flex items-center justify-center rounded-md border border-white/15 bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent sm:text-base"
              >
                Contato
              </a>
            </div>
          </div>

          <figure className="w-full max-w-[320px] pr-2.5 pb-2.5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-full w-full rounded-lg border border-accent/60"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-surface ring-1 ring-white/15">
                {!imageFailed ? (
                  <img
                    src={profile.photoSrc}
                    alt={profile.photoAlt}
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={profile.photoAlt}
                    className="flex h-full w-full items-center justify-center p-5 text-left font-mono text-xs leading-relaxed text-muted"
                  >
                    {profile.photoAlt}
                  </div>
                )}
              </div>
            </div>
            <figcaption className="mt-5 font-mono text-xs leading-relaxed text-muted">
              {profile.educationLine}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
