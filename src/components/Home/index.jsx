import { Link } from "react-scroll";
import { LinkedinLogo, InstagramLogo, GithubLogo, ArrowDown, Code, Sparkle } from "@phosphor-icons/react";
import undraw_male_avatar from "../../assets/male_user.svg";
import * as S from "./styles";

const Home = () => {
  return (
    <S.Main id="Home">
      <S.BackgroundElements>
        <S.FloatingElement className="element-1">
          <Code size={24} />
        </S.FloatingElement>
        <S.FloatingElement className="element-2">
          <Sparkle size={20} />
        </S.FloatingElement>
        <S.FloatingElement className="element-3">
          <Code size={28} />
        </S.FloatingElement>
      </S.BackgroundElements>
      
      <section>
        <S.ContainerData>
          <S.Greeting>👋 Olá, eu sou</S.Greeting>
          <h1 className="home-title">
            <span>Alexandre Mendes</span>
          </h1>
          <S.RoleContainer>
            <h3 className="animation">Desenvolvedor FullStack</h3>
            <S.Specialties>
              <span>ReactJs</span> • <span>Next.js</span> • <span>Vite</span> • <span>TypeScript</span> • <span>JavaScript</span> • <span>Python</span> • <span>Django</span>
            </S.Specialties>
          </S.RoleContainer>
          
          <S.Description>
            Especialista em desenvolvimento web moderno, criando aplicações completas 
            do frontend ao backend com as mais recentes tecnologias e melhores práticas do mercado.
          </S.Description>
          
          <S.ActionButtons>
            <Link to="Contact" className="button-contact primary">
              Vamos conversar
            </Link>
            <Link to="Work" className="button-contact secondary">
              Ver projetos
            </Link>
          </S.ActionButtons>
          
          <S.Stats>
            <S.StatItem>
              <S.StatNumber>7+</S.StatNumber>
              <S.StatLabel>Tecnologias dominadas</S.StatLabel>
            </S.StatItem>
            <S.StatItem>
              <S.StatNumber>50+</S.StatNumber>
              <S.StatLabel>Projetos desenvolvidos</S.StatLabel>
            </S.StatItem>
            <S.StatItem>
              <S.StatNumber>100%</S.StatNumber>
              <S.StatLabel>Comprometimento</S.StatLabel>
            </S.StatItem>
          </S.Stats>
        </S.ContainerData>

        <S.SocialIcons>
          <a href="https://www.linkedin.com/in/alexandre-mendes-8b8473240/" target="_blank" rel="noreferrer" className="link-icon linkedin">
            <LinkedinLogo size="24" />
          </a>
          <a href="https://www.instagram.com/alexandremendes381/" target="_blank" rel="noreferrer" className="link-icon instagram">
            <InstagramLogo size="24" />
          </a>
          <a href="https://github.com/alexandremendes381?tab=repositories" target="_blank" rel="noreferrer" className="link-icon github">
            <GithubLogo size="24" />
          </a>
        </S.SocialIcons>

        <S.CardImage className="home-img">
          <S.ImageContainer>
            <S.ProfileImage src={undraw_male_avatar} alt="Alexandre Mendes - Desenvolvedor Full Stack" />
            <S.StatusBadge>
              <S.StatusDot />
              Disponível para projetos
            </S.StatusBadge>
          </S.ImageContainer>
        </S.CardImage>
      </section>
      
      <S.ScrollIndicator>
        <Link to="About" smooth={true} duration={500}>
          <ArrowDown size={24} />
          <span>Saiba mais</span>
        </Link>
      </S.ScrollIndicator>
    </S.Main>
  );
};

export default Home;
