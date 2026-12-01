import { skillGroups } from '../data/portfolio';

/**
 * Seção de habilidades técnicas organizada em 3 painéis escuros numerados.
 */
export function Skills() {
  return (
    <section
      id="habilidades"
      aria-labelledby="titulo-habilidades"
      className="border-t border-white/10 py-16 sm:py-24"
    >
      <h2
        id="titulo-habilidades"
        className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
      >
        O que eu sei usar
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {skillGroups.map((group, index) => {
          const number = String(index + 1).padStart(2, '0');

          return (
            <div
              key={group.category}
              className="rounded-xl border border-white/10 bg-surface p-6"
            >
              <span className="font-mono text-xs font-semibold text-accent">
                {number} /
              </span>

              <h3 className="mt-2 border-b border-white/10 pb-4 font-display text-lg font-semibold tracking-tight text-white">
                {group.category}
              </h3>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
