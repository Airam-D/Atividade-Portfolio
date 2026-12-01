import { navLinks, profile } from '../data/portfolio';

/**
 * Cabeçalho fixo escuro e translúcido em uma única linha com navegação por âncoras.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-5">
        <a
          href="#sobre"
          className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-white transition-colors hover:text-accent sm:text-base"
        >
          {profile.name}
        </a>

        <nav aria-label="Navegação principal">
          <ul className="flex items-center gap-3 sm:gap-7">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="whitespace-nowrap text-xs font-medium text-muted transition-colors hover:text-accent sm:text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
