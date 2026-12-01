import { Header } from './components/Header';
import { HeroAbout } from './components/HeroAbout';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div id="topo" className="min-h-screen bg-bg text-ink">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:border focus:border-accent focus:bg-surface focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-accent"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo">
        <HeroAbout />

        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <Projects />
          <Skills />
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
