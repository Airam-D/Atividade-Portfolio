import { profile } from '../data/portfolio';

/**
 * Rodapé minimalista escuro com retorno ao topo.
 */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-8 font-mono text-xs text-muted sm:px-8">
        <span>{profile.name}</span>
        <a
          href="#topo"
          className="font-medium text-accent transition-colors hover:text-white"
        >
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  );
}
