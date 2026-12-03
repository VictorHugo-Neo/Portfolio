import type { Repository } from '../services/github';

export const languageColors: { [key: string]: string } = {
  Python: "text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700",
  TypeScript: "text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700",
  JavaScript: "text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700",
  HTML: "text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700",
  CSS: "text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700",
  React: "text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700",
  FastAPI: "text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700",
  Astro: "text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700",
  PostgreSQL: "text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700",
  default: "text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
};

// Projetos em destaque: somente os que estão publicados (com URL).
export const LIVE_PROJECTS_URLS: { [key: string]: string } = {
  "tearweb": "https://tearweb.com/",
  "evam": "https://evam.tearweb.com/",
  "htmlab": "https://htmlab.tearweb.com/",
  "prototype_pgo": "https://pgo.tearweb.com/",
  "pratiq": "https://www.numlab.com.br/",
  "saeb_analytics": "https://saeb-analytics.vercel.app/"
};

export const FEATURED_REPOS = [
  "tearweb",
  "EVAM",
  "htmlab",
  "prototype_PGO",
  "pratiq",
  "SAEB_Analytics"
];

export const PROJECT_METADATA: Record<string, { displayName: string; category: string }> = {
  "tearweb": {
    displayName: "TearWeb",
    category: "Site Institucional"
  },
  "evam": {
    displayName: "EVAM — Oficinas & Motoristas",
    category: "Plataforma Full Stack"
  },
  "htmlab": {
    displayName: "HTMLab",
    category: "Plataforma Educacional"
  },
  "prototype_pgo": {
    displayName: "PGO — Gestão de Orientação",
    category: "Full Stack & Gestão Acadêmica"
  },
  "pratiq": {
    displayName: "Pratiq",
    category: "Produtividade"
  },
  "saeb_analytics": {
    displayName: "SAEB Analytics",
    category: "Data Analytics & BI"
  }
};

// Dados locais: usados quando a API do GitHub falha e para repositórios
// privados ou que não estão no GitHub (html_url vazio = sem link de código).
export const FALLBACK_REPOSITORIES: Repository[] = [
  {
    id: 1,
    name: "tearweb",
    displayName: "TearWeb",
    category: "Site Institucional",
    description: "Site da TearWeb, empresa de sites e sistemas sob medida para pequenos negócios, com projetos, serviços, preços e pedido de orçamento enviado por e-mail.",
    html_url: "https://github.com/VictorHugo-Neo/tearweb",
    stargazers_count: 0,
    topics: ["astro", "tailwindcss", "express", "typescript", "docker"],
    language: "Astro"
  },
  {
    id: 2,
    name: "EVAM",
    displayName: "EVAM — Oficinas & Motoristas",
    category: "Plataforma Full Stack",
    description: "Plataforma que conecta motoristas e oficinas mecânicas: orçamentos com aprovação pelo motorista, chat em tempo real, mapa de oficinas e garagem digital com alertas de manutenção.",
    html_url: "",
    stargazers_count: 0,
    topics: ["nodejs", "express", "prisma", "postgresql", "react", "socket-io"],
    language: "TypeScript"
  },
  {
    id: 3,
    name: "htmlab",
    displayName: "HTMLab",
    category: "Plataforma Educacional",
    description: "Plataforma onde alunos publicam os sites que fizeram em HTML, CSS e JavaScript, e qualquer pessoa abre e usa, com cada projeto isolado em origem separada por segurança.",
    html_url: "https://github.com/VictorHugo-Neo/htmlab",
    stargazers_count: 0,
    topics: ["nodejs", "express", "sqlite", "docker", "education"],
    language: "JavaScript"
  },
  {
    id: 4,
    name: "prototype_PGO",
    displayName: "PGO — Gestão de Orientação",
    category: "Full Stack & Gestão Acadêmica",
    description: "Plataforma Full Stack para acompanhamento de TCCs entre orientadores e alunos, com Kanban de tarefas, anexos, comentários, agendamento de reuniões, relatórios em PDF e notificações por WhatsApp.",
    html_url: "https://github.com/VictorHugo-Neo/prototype_PGO",
    stargazers_count: 0,
    topics: ["python", "fastapi", "react", "typescript", "postgresql"],
    language: "TypeScript"
  },
  {
    id: 5,
    name: "pratiq",
    displayName: "Pratiq",
    category: "Produtividade",
    description: "Organizador de tarefas: priorize na Matriz de Eisenhower e acompanhe a execução em um quadro Kanban com arrastar e soltar. Os dados ficam salvos no navegador.",
    html_url: "",
    stargazers_count: 0,
    topics: ["react", "typescript", "tailwindcss", "kanban"],
    language: "TypeScript"
  },
  {
    id: 6,
    name: "SAEB_Analytics",
    displayName: "SAEB Analytics",
    category: "Data Analytics & BI",
    description: "Análise de dados para investigar disparidades educacionais no Brasil com os microdados oficiais do SAEB/INEP, com visualização interativa dos indicadores.",
    html_url: "https://github.com/VictorHugo-Neo/SAEB_Analytics",
    stargazers_count: 0,
    topics: ["react", "typescript", "data-analysis", "education"],
    language: "TypeScript"
  }
];
