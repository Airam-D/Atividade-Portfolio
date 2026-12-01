export const navLinks = [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Habilidades', href: '#habilidades' },
    { label: 'Contato', href: '#contato' },
];

export const profile = {
    name: "Airam D'Avilla",
    subtitle: 'Desenvolvimento de aplicações web responsivas e APIs',
    about: "Olá! Eu sou o Airam D'Avilla, estudante do 3º ano do Ensino Médio e do 3º semestre do curso Técnico em Desenvolvimento de Sistemas no SENAI. Desenvolvo aplicações web responsivas, interfaces acessíveis e APIs conectadas a bancos de dados. No curso, construí uma landing page instalável (PWA) para inscrições de evento e atuei no desenvolvimento de um sistema de notificações em grupo. Meu foco é escrever código limpo, semântico e bem estruturado.",
    educationLine: '3º ano do Ensino Médio + 3º semestre Técnico em Desenvolvimento de Sistemas no SENAI',
    photoSrc: '/foto-perfil.png',
    photoAlt: "Retrato de Airam D'Avilla, estudante de Desenvolvimento de Sistemas.",
    githubUrl: 'https://github.com/Airam-D',
};

export const projects = [{
        id: 'landing-page-evento',
        title: 'Landing page de evento',
        whatIs: 'Página web responsiva e instalável (PWA) criada para divulgação e cadastro de participantes em um evento.',
        contributionLabel: 'O que eu fiz',
        contribution: 'Desenvolvi toda a interface responsiva mobile-first, a estruturação semântica em React e a configuração de manifesto/service worker para instalação no celular.',
        technologies: ['React', 'Vite', 'Tailwind CSS', 'PWA'],
        // Substitua pelo link real da Vercel quando publicar
        liveUrl: 'https://lp-game-jam-oc-48h-airam.vercel.app/',
        // Substitua pelo repositório real no GitHub
        repoUrl: 'https://github.com/Airam-D/lp-GameJam_OC_48h-Airam',
    },
    {
        id: 'sistema-notificacoes',
        title: 'Sistema de Notificações (projeto em grupo)',
        whatIs: 'Aplicação desenvolvida em equipe para envio, organização e gerenciamento de notificações de usuários.',
        contributionLabel: 'A minha parte',
        contribution: 'Implementei as rotas e regras de negócio no back-end com Node.js, a modelagem/consultas no banco de dados SQL e a integração com os componentes de interface.',
        technologies: ['React', 'Node.js', 'JavaScript', 'SQL', 'Tailwind CSS'],
        // Substitua pelo repositório real no GitHub
        repoUrl: 'https://github.com/Airam-D/notificacoes-api-copia',
    },
    {
        id: 'automacao-e-apis',
        title: 'Automação e APIs (Projetos do Curso)',
        whatIs: 'Conjunto de scripts de automação e APIs RESTful criados durante as aulas práticas do curso técnico no SENAI.',
        contributionLabel: 'O que eu fiz',
        contribution: 'Desenvolvi fluxos automatizados em JavaScript/Node.js e estruturação de servidores para resolução de desafios de lógica e integração de dados.',
        technologies: ['Node.js', 'JavaScript', 'SQL', 'Git'],
        repoUrl: 'https://github.com/Airam-D',
    },
];

export const skillGroups = [{
        category: 'Front-end',
        items: [
            'HTML5',
            'CSS3',
            'JavaScript (ES6+)',
            'React',
            'Vite',
            'Tailwind CSS v4',
            'Figma (prototipação e leitura de layout)',
        ],
    },
    {
        category: 'Back-end & Dados',
        items: [
            'Node.js',
            'criação de APIs REST',
            'bancos de dados relacionais (SQL)',
        ],
    },
    {
        category: 'Ferramentas & Práticas',
        items: [
            'Git',
            'GitHub',
            'Vercel',
            'Clean Code',
            'Metodologias Ágeis/Ativas',
        ],
    },
];

export const contactLinks = [{
        label: 'E-mail',
        displayValue: 'cole-aqui-seu-email@exemplo.com',
        href: 'mailto:cole-aqui-seu-email@exemplo.com',
        external: false,
    },
    {
        label: 'GitHub',
        displayValue: 'github.com/Airam-D',
        href: 'https://github.com/Airam-D',
        external: true,
    },
    {
        label: 'LinkedIn',
        displayValue: 'https://www.linkedin.com/in/airam-davilla-94551a382/',
        href: 'https://www.linkedin.com/in/airam-davilla-94551a382/',
        external: true,
    },
];