import { contactLinks } from '../data/portfolio';

/**
 * Seção de contato em painel escuro de destaque com e-mail e links estruturados.
 */
export function Contact() {
  const emailLink = contactLinks.find((item) => item.label === 'E-mail');
  const socialLinks = contactLinks.filter((item) => item.label !== 'E-mail');

  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="border-t border-white/10 py-16 sm:py-24"
    >
      <h2
        id="titulo-contato"
        className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
      >
        Contato
      </h2>

      <div className="mt-10 rounded-xl border border-white/10 bg-surface p-6 sm:p-10">
        {emailLink && (
          <div>
            <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              {emailLink.label}
            </span>
            <a
              href={emailLink.href}
              className="mt-3 inline-block break-all font-display text-2xl font-bold tracking-tight text-white transition-colors hover:text-accent sm:text-3xl"
            >
              {emailLink.displayValue}
            </a>
          </div>
        )}

        <ul className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
          {socialLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="group flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-bg/70 px-4 py-3.5 transition-colors hover:border-accent/60"
              >
                <div className="min-w-0">
                  <span className="block font-display text-base font-semibold text-white group-hover:text-accent sm:text-lg">
                    {item.label}
                  </span>
                  <span className="block truncate font-mono text-xs text-muted sm:text-sm">
                    {item.displayValue}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-mono text-base font-semibold text-accent transition-colors group-hover:text-white"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
