import react from "../../assets/react.svg";
import html from "../../assets/html.svg";
import css from "../../assets/css.svg";
import javascript from "../../assets/javascript.svg";
import typescript from "../../assets/typescript.svg";
import nodejs from "../../assets/nodejs.svg";
import mongodb from "../../assets/mongodb.svg";
import git from "../../assets/git.svg";
import materialui from "../../assets/material-ui.svg";
import styledComponents from "../../assets/styled-components.svg";
import python from "../../assets/python.webp";

import Title from "../Common/Title";
import * as S from "./styles";

const Skills = () => {
  const frontendSkills = [
    { name: "React", icon: react, level: 95, description: "Biblioteca JavaScript para interfaces" },
    { name: "Next.js", icon: react, level: 88, description: "Framework React para produção", featured: true },
    { name: "TypeScript", icon: typescript, level: 90, description: "JavaScript com tipagem estática" },
    { name: "JavaScript", icon: javascript, level: 95, description: "Linguagem de programação web" },
    { name: "HTML5", icon: html, level: 98, description: "Marcação semântica moderna" },
    { name: "CSS3", icon: css, level: 92, description: "Estilização e animações" },
    { name: "Styled Components", icon: styledComponents, level: 88, description: "CSS-in-JS para React" },
    { name: "Material UI", icon: materialui, level: 85, description: "Biblioteca de componentes" },
    { name: "React Router", icon: react, level: 90, description: "Roteamento para aplicações React" },
    { name: "Redux", icon: react, level: 82, description: "Gerenciamento de estado global" },
    { name: "React Hook Form", icon: react, level: 85, description: "Formulários performáticos em React", featured: true },
    { name: "Vite", icon: javascript, level: 87, description: "Build tool moderna e rápida" }
  ];

  const backendSkills = [
    { name: "Node.js", icon: nodejs, level: 88, description: "Runtime JavaScript server-side" },
    { name: "Python", icon: python, level: 90, description: "Linguagem para IA e desenvolvimento web" },
    { name: "Django", icon: python, level: 85, description: "Framework web Python de alto nível", featured: true },
    { name: "FastAPI", icon: python, level: 85, description: "Framework Python moderno para APIs rápidas", featured: true },
    { name: "Flask", icon: python, level: 80, description: "Microframework Python leve e flexível" },
    { name: "MySQL", icon: mongodb, level: 88, description: "Sistema de gerenciamento de banco de dados", featured: true },
    { name: "PostgreSQL", icon: mongodb, level: 85, description: "Banco de dados relacional avançado", featured: true },
    { name: "MongoDB", icon: mongodb, level: 82, description: "Banco de dados NoSQL" },
    { name: "SQLAlchemy", icon: python, level: 82, description: "ORM Python para bancos de dados" },
    { name: "REST APIs", icon: nodejs, level: 90, description: "Design e desenvolvimento de APIs RESTful", featured: true },
    { name: "Inteligência Artificial", icon: python, level: 82, description: "Machine Learning e processamento de dados", featured: true },
    { name: "Pandas", icon: python, level: 85, description: "Análise e manipulação de dados" }
  ];

  const toolsSkills = [
    { name: "Git", icon: git, level: 92, description: "Controle de versão distribuído" },
    { name: "GitHub", icon: git, level: 90, description: "Plataforma de desenvolvimento colaborativo" },
    { name: "Docker", icon: git, level: 75, description: "Containerização de aplicações", featured: true },
    { name: "Linux", icon: git, level: 80, description: "Sistema operacional para servidores" },
    { name: "Nginx", icon: git, level: 72, description: "Servidor web e proxy reverso" },
    { name: "AWS", icon: git, level: 70, description: "Serviços de nuvem Amazon", featured: true },
    { name: "Azure", icon: git, level: 75, description: "Serviços de nuvem Microsoft", featured: true },
    { name: "CI/CD", icon: git, level: 78, description: "Integração e entrega contínua" },
    { name: "GitHub Actions", icon: git, level: 80, description: "Automação de workflows", featured: true },
    { name: "VS Code", icon: git, level: 95, description: "Editor de código moderno" },
    { name: "Postman", icon: git, level: 88, description: "Teste e documentação de APIs" },
    { name: "Figma", icon: git, level: 85, description: "Design de interfaces e prototipagem" },
    { name: "Vercel", icon: git, level: 78, description: "Deploy e hospedagem frontend" },
    { name: "Netlify", icon: git, level: 75, description: "Deploy e hospedagem JAMstack" }
  ];

  const microsoftSkills = [
    { name: "Power Apps", icon: git, level: 88, description: "Criação de aplicativos empresariais low-code", featured: true },
    { name: "Power Automate", icon: git, level: 90, description: "Automação de fluxos de trabalho", featured: true },
    { name: "Power BI", icon: git, level: 85, description: "Análise de dados e dashboards interativos", featured: true },
    { name: "Microsoft Lists", icon: git, level: 85, description: "Gerenciamento de informações e listas" },
    { name: "Microsoft Planner", icon: git, level: 87, description: "Planejamento e gestão de tarefas" },
    { name: "SharePoint", icon: git, level: 82, description: "Colaboração e gestão de documentos", featured: true },
    { name: "Microsoft Teams", icon: git, level: 90, description: "Comunicação e colaboração empresarial" },
    { name: "Microsoft 365", icon: git, level: 90, description: "Suite de produtividade empresarial" },
    { name: "Outlook", icon: git, level: 92, description: "E-mail e calendário corporativo" },
    { name: "OneDrive", icon: git, level: 88, description: "Armazenamento e sincronização na nuvem" },
    { name: "Excel Avançado", icon: git, level: 85, description: "Fórmulas, macros e análise de dados" },
    { name: "Dataverse", icon: git, level: 78, description: "Banco de dados para Power Platform" }
  ];

  const SkillCard = ({ skill, category }) => (
    <S.SkillCard featured={skill.featured}>
      <S.SkillIcon>
        <img src={skill.icon} alt={skill.name} />
        {skill.featured && <S.FeaturedBadge>✨</S.FeaturedBadge>}
      </S.SkillIcon>
      <S.SkillInfo>
        <S.SkillName featured={skill.featured}>{skill.name}</S.SkillName>
        <S.SkillDescription>{skill.description}</S.SkillDescription>
        <S.SkillLevel>
          <S.SkillProgress>
            <S.SkillBar level={skill.level} category={category} featured={skill.featured} />
            <S.SkillPercentage>{skill.level}%</S.SkillPercentage>
          </S.SkillProgress>
        </S.SkillLevel>
      </S.SkillInfo>
    </S.SkillCard>
  );

  return (
    <S.Section id="Skills">
      <S.Container>
        <Title text="Minhas Habilidades" />
        <S.Subtitle>
          Tecnologias e ferramentas que domino para criar experiências digitais incríveis
        </S.Subtitle>

        <S.SkillsGrid>
          <S.SkillCategory>
            <S.CategoryHeader>
              <S.CategoryIcon>🎨</S.CategoryIcon>
              <S.CategoryTitle>Frontend Development</S.CategoryTitle>
              <S.CategoryDescription>
                Interfaces modernas, SPAs e frameworks React
              </S.CategoryDescription>
            </S.CategoryHeader>
            <S.SkillsList>
              {frontendSkills.map((skill, index) => (
                <SkillCard key={index} skill={skill} category="frontend" />
              ))}
            </S.SkillsList>
          </S.SkillCategory>

          <S.SkillCategory>
            <S.CategoryHeader>
              <S.CategoryIcon>⚙️</S.CategoryIcon>
              <S.CategoryTitle>Backend Development</S.CategoryTitle>
              <S.CategoryDescription>
                APIs robustas, bancos de dados e soluções de IA
              </S.CategoryDescription>
            </S.CategoryHeader>
            <S.SkillsList>
              {backendSkills.map((skill, index) => (
                <SkillCard key={index} skill={skill} category="backend" />
              ))}
            </S.SkillsList>
          </S.SkillCategory>

          <S.SkillCategory>
            <S.CategoryHeader>
              <S.CategoryIcon>🛠️</S.CategoryIcon>
              <S.CategoryTitle>Ferramentas & DevOps</S.CategoryTitle>
              <S.CategoryDescription>
                Desenvolvimento, deploy, cloud e produtividade
              </S.CategoryDescription>
            </S.CategoryHeader>
            <S.SkillsList>
              {toolsSkills.map((skill, index) => (
                <SkillCard key={index} skill={skill} category="tools" />
              ))}
            </S.SkillsList>
          </S.SkillCategory>

          <S.SkillCategory>
            <S.CategoryHeader>
              <S.CategoryIcon>🔷</S.CategoryIcon>
              <S.CategoryTitle>Microsoft Power Platform</S.CategoryTitle>
              <S.CategoryDescription>
                Automação, aplicativos low-code e produtividade empresarial
              </S.CategoryDescription>
            </S.CategoryHeader>
            <S.SkillsList>
              {microsoftSkills.map((skill, index) => (
                <SkillCard key={index} skill={skill} category="microsoft" />
              ))}
            </S.SkillsList>
          </S.SkillCategory>
        </S.SkillsGrid>

        <S.ExpertiseSection>
          <S.ExpertiseTitle>Áreas de Especialização</S.ExpertiseTitle>
          <S.ExpertiseGrid>
            <S.ExpertiseCard>
              <S.ExpertiseIcon>🚀</S.ExpertiseIcon>
              <h3>Desenvolvimento Full Stack</h3>
              <p>Criação completa de aplicações web modernas, do frontend ao backend</p>
            </S.ExpertiseCard>
            <S.ExpertiseCard>
              <S.ExpertiseIcon>🎯</S.ExpertiseIcon>
              <h3>UX/UI Development</h3>
              <p>Implementação de interfaces intuitivas e experiências de usuário excepcionais</p>
            </S.ExpertiseCard>
            <S.ExpertiseCard>
              <S.ExpertiseIcon>⚡</S.ExpertiseIcon>
              <h3>Performance & SEO</h3>
              <p>Otimização de aplicações para máxima performance e visibilidade</p>
            </S.ExpertiseCard>
          </S.ExpertiseGrid>
        </S.ExpertiseSection>
      </S.Container>
    </S.Section>
  );
};

export default Skills;
