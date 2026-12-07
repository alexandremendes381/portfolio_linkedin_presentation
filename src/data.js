import simuladoPro from "./assets/simulado-pro.png";
import partiuVaga from "./assets/partiu-vaga.png";
import hireMatch from "./assets/hirematch.png";
import docPro from "./assets/docpro.jpg";
import redacaoPro from "./assets/redacaopro.jpg";

import cert1 from "./assets/certificado1.png";
import cert2 from "./assets/certificado2.png";
import cert3 from "./assets/certificado3.png";
import cert4 from "./assets/certificado4.png";
import cert5 from "./assets/certificado5.png";
import cert6 from "./assets/certificado6.png";
import cert7 from "./assets/certificado7.png";
import cert8 from "./assets/certificado8.png";
import cert9 from "./assets/certificado9.png";
import cert10 from "./assets/certificado10.png";
import cert11 from "./assets/certificado11.png";
import cert12 from "./assets/certificado12.png";
import cert13 from "./assets/certificado13.png";
import cert14 from "./assets/certificado14.png";
import cert15 from "./assets/certificado15.png";
import cert16 from "./assets/certificado16.png";
import cert17 from "./assets/certificado17.png";
import cert18 from "./assets/certificado18.png";
import cert19 from "./assets/certificado19.png";

export const profile = {
  name: "Alexandre Mendes",
  headline: "Software Engineer | Desenvolvedor Full Stack Python & React | IA Generativa",
  summary:
    "Desenvolvo produtos SaaS de ponta a ponta: APIs em Python (FastAPI e Django), interfaces em React e Next.js com TypeScript, e recursos de IA generativa com LLMs e RAG. São mais de 5 anos de experiência entre backend, frontend, integrações e infraestrutura em nuvem.",
  location: "Brasília, DF",
  availability: "Presencial ou híbrido em Brasília e remoto no Brasil",
  roles: ["Full Stack", "Backend (Python)", "Frontend (React)"],
  links: {
    linkedin: "https://www.linkedin.com/in/alexandremendes-dev/",
    github: "https://github.com/alexandremendes381",
    instagram: "https://www.instagram.com/alexandremendes381/",
  },
};

export const focusAreas = [
  {
    title: "Backend Python",
    text: "APIs assíncronas com FastAPI e Django REST Framework, PostgreSQL, filas com Redis/ARQ e Celery, tempo real com Socket.IO.",
  },
  {
    title: "Frontend React",
    text: "Aplicações em React, Next.js e Vite com TypeScript, PWA, TanStack Query, Redux e Zustand, painéis com AG Grid.",
  },
  {
    title: "IA Generativa",
    text: "LLMs (Gemini, OpenAI, Anthropic), RAG com LangChain e LlamaIndex, embeddings, busca semântica e OCR aplicados ao produto.",
  },
];

export const experiences = [
  {
    company: "FCVC",
    role: "Software Engineer | Full Stack & AI Engineering",
    period: "set/2025 – atual",
    mode: "Remoto",
    current: true,
    summary:
      "Desenvolvimento de ponta a ponta de produtos SaaS com IA: arquitetura, backend, frontend, integrações, extensões de navegador e infraestrutura.",
    products: [
      {
        name: "Partiu Vaga",
        text: "SaaS de empregabilidade com IA: coleta de vagas em mais de 25 fontes, candidatura automática por extensões para Chrome e Firefox e matching semântico.",
      },
      {
        name: "HireMatch",
        text: "Plataforma de IA para consultorias de recolocação: busca vagas em mais de 40 portais, calcula a compatibilidade com cada currículo e acompanha as candidaturas até a contratação.",
      },
      {
        name: "DocPro",
        text: "Importação e análise de XMLs fiscais e PDFs, com OCR, IA e exportação para Excel e PDF.",
      },
      {
        name: "Headhunters Matching",
        text: "Projeto da FCVC: importação de planilhas de headhunters, leitura de currículos por IA, matching com score e envio dos currículos por e-mail.",
      },
      {
        name: "Assistente RAG",
        text: "Perguntas e respostas sobre documentos com RAG, Elasticsearch e Gemini.",
      },
    ],
    stack: [
      "FastAPI",
      "PostgreSQL",
      "React",
      "Next.js",
      "TypeScript",
      "Gemini",
      "LangChain",
      "Docker",
      "AWS",
      "GitHub Actions",
    ],
  },
  {
    company: "ProDev Soluti",
    role: "Fullstack Developer AI/ML",
    period: "jan/2025 – set/2025",
    summary: "Desenvolvimento full stack de produtos EdTech com IA para quem estuda para o ENEM, vestibulares e concursos.",
    products: [
      {
        name: "SimuladoPro",
        text: "Plataforma de estudos com IA: simulados e flashcards gerados a partir de PDFs, correção de redações e RAG.",
      },
      {
        name: "RedaçãoPro",
        text: "Correção de redações do ENEM por IA, na web e no app Android, com nota por competência e orientações para o próximo texto.",
      },
    ],
    stack: ["Next.js", "FastAPI", "LangChain", "LlamaIndex", "OpenAI", "Gemini", "Anthropic", "TanStack Query", "NextAuth", "App Android"],
  },
  {
    company: "AdviceHealth",
    role: "Desenvolvedor FullStack",
    period: "set/2022 – mai/2025",
    summary: "AdvicePlace, o primeiro marketplace de OPME do Brasil: desenvolvimento de funcionalidades no backend e no frontend.",
    stack: ["Django REST Framework", "React", "Redux", "Docker"],
  },
  {
    company: "VALEC",
    role: "Estágio em desenvolvimento web",
    period: "mai/2021 – set/2022",
    summary:
      "Sistemas web internos. Contribuí para reduzir em 40% os erros de entrada de dados e em 35% o tempo de resposta.",
    stack: ["React", "Redux", "Django REST Framework"],
  },
];

export const projects = [
  {
    name: "Partiu Vaga",
    tag: "SaaS · FCVC",
    featured: true,
    url: "https://www.partiuvaga.com.br/",
    urlLabel: "www.partiuvaga.com.br",
    image: partiuVaga,
    text: "SaaS de empregabilidade com IA. Coleta vagas em mais de 25 fontes com Playwright, candidata automaticamente por extensões de navegador e faz matching semântico entre currículo e vaga com Gemini, LangChain, embeddings e Neo4j.",
    highlights: [
      "Extensão Chrome (Manifest V3) de candidatura automática no LinkedIn, Gupy, Indeed e Glassdoor",
      "Extensão Firefox para Android (Partiu Vaga Mobile), conectada à conta sem pedir a senha de novo",
      "Backend assíncrono com FastAPI, asyncpg e filas Redis/ARQ",
      "App React + TypeScript + Vite com PWA e tempo real via Socket.IO",
      "Pagamentos com Mercado Pago e Stripe: PaymentIntent, webhook com assinatura verificada, planos, upgrade de plano, add-ons e moedas",
      "Mensagens com Twilio e observabilidade com OpenTelemetry",
    ],
    stack: [
      "FastAPI",
      "PostgreSQL",
      "Redis/ARQ",
      "React",
      "TypeScript",
      "Vite",
      "PWA",
      "Socket.IO",
      "Playwright",
      "Extensão Chrome",
      "Extensão Firefox (Android)",
      "Gemini",
      "LangChain",
      "Neo4j",
      "Mercado Pago",
      "Stripe",
      "OpenTelemetry",
    ],
  },
  {
    name: "HireMatch",
    tag: "B2B · FCVC",
    url: "https://www.hirematch.com.br/",
    urlLabel: "www.hirematch.com.br",
    image: hireMatch,
    text: "Plataforma de IA para consultorias de recolocação. Busca vagas para cada assessorado em mais de 40 portais de emprego e num buscador próprio, dá a cada vaga uma nota de compatibilidade com o currículo e acompanha as candidaturas num Kanban até a contratação.",
    highlights: [
      "Busca automática no LinkedIn, Indeed, Glassdoor, Gupy, Catho, InfoJobs e dezenas de outros portais (mais de 40 no total)",
      "Super Buscador próprio, com mais de 2 milhões de vagas indexadas de sites de empresas e ATS",
      "Vaga IA: monta o perfil ideal a partir da descrição da vaga e ranqueia os candidatos compatíveis",
      "Importação e análise de currículos, dashboard de matches, processos seletivos e relatórios",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "IA generativa"],
  },
  {
    name: "SimuladoPro",
    tag: "EdTech · ProDev Soluti",
    url: "https://simuladopro.com.br/",
    urlLabel: "simuladopro.com.br",
    image: simuladoPro,
    text: "Plataforma de estudos com IA para ENEM, vestibulares e concursos: simulados e flashcards gerados de PDFs, correção de redações e RAG.",
    stack: ["Next.js", "FastAPI", "LangChain", "LlamaIndex", "OpenAI", "Gemini", "Anthropic", "TanStack Query", "NextAuth"],
  },
  {
    name: "RedaçãoPro",
    tag: "EdTech · ProDev Soluti",
    url: "https://redacaopro.com/",
    urlLabel: "redacaopro.com",
    extraLinks: [{ url: "https://play.google.com/store/apps/details?id=com.redacaopro&hl=pt_BR", label: "Google Play" }],
    image: redacaoPro,
    imagePosition: "center",
    text: "Correção de redações do ENEM com IA, na web e no app Android: o aluno escreve, envia e em poucos minutos recebe a nota de cada uma das 5 competências, com orientações objetivas do que melhorar no próximo texto.",
    stack: ["Next.js", "React", "IA generativa", "App Android"],
  },
  {
    name: "DocPro",
    tag: "Produto · FCVC",
    image: docPro,
    text: "Importação e análise de XMLs fiscais e PDFs, com OCR e Gemini para extrair dados, grades com AG Grid e exportação para Excel e PDF.",
    stack: ["Next.js", "FastAPI", "OCR", "Gemini", "AG Grid"],
  },
  {
    name: "AdvicePlace",
    tag: "Marketplace · AdviceHealth",
    text: "Desenvolvimento full stack no primeiro marketplace de OPME (órteses, próteses e materiais especiais) do Brasil, que conecta operadoras de saúde suplementar a fornecedores e fabricantes de todo o país com tabelas de preços pré-negociadas.",
    highlights: [
      "APIs REST com Django REST Framework, com regras de negócio complexas e integridade dos dados",
      "Interfaces responsivas em React com Redux, consumo de APIs com Axios e validação de formulários com Yup",
      "Integração entre backend e frontend e otimização de performance, com respostas mais rápidas",
      "Ambientes em Docker, versionamento com Git e trabalho em equipe ágil, com sprints e entregas contínuas",
    ],
    stack: ["Python", "Django", "Django REST Framework", "React", "Redux", "JavaScript", "Axios", "Yup", "Docker", "Git"],
  },
  {
    name: "Assistente RAG",
    tag: "FCVC · jun/2026",
    text: "Assistente de perguntas e respostas sobre documentos com RAG, com indexação no Elasticsearch, respostas com Gemini e rastreamento no LangSmith.",
    stack: ["FastAPI", "Elasticsearch", "Gemini", "LangSmith"],
  },
  {
    name: "Headhunters Matching",
    tag: "FCVC · nov/2026 – dez/2026",
    text: "Plataforma que conecta profissionais a headhunters: importa planilhas de headhunters, interpreta currículos em PDF/DOCX com IA (Anthropic, com fallback determinístico) e calcula um score de 0 a 100 em 7 critérios ponderados, com embeddings OpenAI e pgvector.",
    stack: ["FastAPI", "PostgreSQL", "pgvector", "Redis/Celery", "Anthropic", "OpenAI", "Next.js 15", "React 19", "TypeScript", "Tailwind", "TanStack Query", "Zustand", "Zod"],
  },
];

export const skillGroups = [
  {
    area: "Backend",
    items: ["Python", "FastAPI", "Django REST Framework", "asyncpg", "Celery", "Redis/ARQ", "Socket.IO", "Playwright", "APIs REST"],
  },
  {
    area: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Vite", "PWA", "TanStack Query", "Redux", "Zustand", "Zod", "Tailwind", "NextAuth", "AG Grid"],
  },
  {
    area: "IA Generativa",
    items: ["LLMs", "RAG", "LangChain", "LlamaIndex", "Gemini", "OpenAI", "Anthropic", "Embeddings", "Busca semântica", "LangSmith", "OCR"],
  },
  {
    area: "Dados",
    items: ["PostgreSQL", "pgvector", "MySQL", "Neo4j", "Elasticsearch", "Redis", "DBeaver"],
  },
  {
    area: "Cloud & DevOps",
    items: ["Docker", "AWS ECS Fargate", "ECR", "EC2", "S3", "CloudWatch", "Secrets Manager", "Railway", "GitHub Actions", "OpenTelemetry"],
  },
  {
    area: "Integrações",
    items: ["Mercado Pago", "Stripe", "Twilio", "Extensões Chrome (MV3) e Firefox (Android)", "Exportação Excel/PDF"],
  },
];

export const certificates = [
  { img: cert15, name: "TypeScript na prática: implemente um projeto completo", org: "Alura", year: "2025", link: "https://cursos.alura.com.br/certificate/82abff97-a4f7-4f16-9cb4-7e62858d4a33" },
  { img: cert18, name: "React Query: gerenciando HTTP state", org: "Alura", year: "2024", link: "https://cursos.alura.com.br/certificate/e36ed7a4-c447-48e7-8a52-84ec9c4b2195" },
  { img: cert14, name: "React Query: manipulando interações com mutations", org: "Alura", year: "2024", link: "https://cursos.alura.com.br/certificate/7b61e289-af6c-4f97-91af-ad20f7613715" },
  { img: cert16, name: "Amazon Lightsail: descomplicando a nuvem", org: "Alura", year: "2024", link: "https://cursos.alura.com.br/certificate/50449f2e-7d1e-4b1d-b71a-6faca48580f3" },
  { img: cert19, name: "HTML e CSS: ambientes de desenvolvimento, estrutura de arquivos e tags", org: "Alura", year: "2024", link: "https://cursos.alura.com.br/certificate/841986a5-5792-4b6d-999f-741cf729bc94" },
  { img: cert17, name: "Lógica de programação: explore funções e listas", org: "Alura", year: "2024", link: "https://cursos.alura.com.br/certificate/631c7c89-6906-4256-a9d3-ebdfe2461933" },
  { img: cert11, name: "Supervised Machine Learning: Regression", org: "Coursera", year: "2022" },
  { img: cert12, name: "Exploratory Data Analysis for Machine Learning", org: "Coursera" },
  { img: cert8, name: "Python Data Structures", org: "Coursera", year: "2022" },
  { img: cert9, name: "Python Functions, Files, and Dictionaries", org: "Coursera" },
  { img: cert7, name: "Python Classes and Inheritance", org: "Coursera" },
  { img: cert4, name: "Data Collection and Processing with Python", org: "Coursera" },
  { img: cert10, name: "Using Python to Access Web Data", org: "Coursera" },
  { img: cert6, name: "Python Basics", org: "Coursera" },
  { img: cert5, name: "Programming for Everybody (Getting Started with Python)", org: "Coursera" },
  { img: cert1, name: "Crie um site simples usando HTML, CSS e JavaScript", org: "Fundação Bradesco", year: "2023" },
  { img: cert3, name: "Desenvolvendo aplicações mobile com Android Studio", org: "Fundação Bradesco", year: "2024" },
  { img: cert2, name: "Fundamentos de TI: hardware e software", org: "Fundação Bradesco", year: "2024" },
  { img: cert13, name: "Segurança em tecnologia da informação", org: "Fundação Bradesco", year: "2024" },
  { name: "LGPD: Lei Geral de Proteção de Dados", org: "Outras" },
];
