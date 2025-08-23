import undraw from "../../assets/undraw.svg";
import Title from "../Common/Title";
import * as S from "./styles";

const About = () => {
  return (
    <S.Section>
      <Title text="Sobre" />
      <S.AboutContainer>
        <div className="about-img" id="About">
          <img src={undraw} alt="Alexandre Mendes" />
        </div>
        <div className="about-content">
          <h2 className="subtitle">Desenvolvedor FullStack</h2>
          <div className="about-description">
            <p>
              💻 <strong>Desenvolvedor FullStack especializado</strong> em ReactJs, Next.js, Vite, 
              TypeScript, JavaScript, Python e Django, criando soluções web completas 
              e escaláveis com tecnologias de ponta.
            </p>
            <p>
              🎯 Domínio em <strong>arquiteturas modernas</strong> e práticas de desenvolvimento 
              ágil, garantindo código limpo, performance otimizada e experiência de usuário 
              excepcional tanto no frontend quanto no backend.
            </p>
            <p>
              🚀 Experiência comprovada em projetos complexos como o <strong>SimuladoPro</strong>, 
              plataforma educacional com IA desenvolvida em Django e React, atendendo 
              milhares de usuários com alta disponibilidade e performance.
            </p>
          </div>
          
          <div className="stats">
            <div className="stat-item">
              <span className="stat-number">2000+</span>
              <span className="stat-label">Usuários Impactados</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Projetos Concluídos</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">7+</span>
              <span className="stat-label">Tecnologias Dominadas</span>
            </div>
          </div>
        </div>
      </S.AboutContainer>
    </S.Section>
  );
};

export default About;
