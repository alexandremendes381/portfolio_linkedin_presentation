import { 
  GithubLogo, 
  GoogleChromeLogo, 
  Star, 
  TrendUp, 
  Eye,
  Calendar,
  Users,
  Code,
  Globe,
  Rocket,
  Lightning,
  ChartLine
} from "@phosphor-icons/react";

import table_fipe from "../../assets/table_fipe.png";
import encomendas from "../../assets/encomendas.png";
import simuladoPro from "../../assets/simulado-pro.png";

import Title from "../Common/Title";

import * as S from "./styles";

const Works = () => {
  return (
    <S.Section id="Work">
      <S.Container>
        <Title text="Meus Projetos" />
        <S.Subtitle>
          Explore uma seleção dos meus melhores trabalhos, desde plataformas educacionais 
          inovadoras até aplicações web modernas e eficientes.
        </S.Subtitle>

        {/* Projeto Principal - SimuladoPro */}
        <S.HeroProject>
          <S.HeroBadge>
            <Rocket size={18} weight="fill" />
            <span>Projeto Principal</span>
          </S.HeroBadge>
          
          <S.HeroContent>
            <S.HeroLeft>
              <S.HeroImageContainer>
                <S.HeroImageWrapper>
                  <img src={simuladoPro} alt="SimuladoPro - Plataforma de Estudos com IA" />
                  <S.ImageOverlay>
                    <a 
                      href="https://simuladopro.com.br/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <Globe size={24} />
                      <span>Visitar Site</span>
                    </a>
                  </S.ImageOverlay>
                </S.HeroImageWrapper>
              </S.HeroImageContainer>
            </S.HeroLeft>

            <S.HeroRight>
              <S.HeroTitle>SimuladoPro</S.HeroTitle>
              <S.HeroDescription>
                Plataforma educacional revolucionária que combina inteligência artificial 
                com metodologias modernas de ensino. Oferece simulados personalizados, 
                análise de desempenho em tempo real e um sistema inteligente de 
                recomendação de estudos.
              </S.HeroDescription>

              <S.HeroFeatures>
                <S.Feature>
                  <Lightning size={20} weight="fill" />
                  <span>IA para personalização de estudos</span>
                </S.Feature>
                <S.Feature>
                  <ChartLine size={20} weight="fill" />
                  <span>Analytics avançado de performance</span>
                </S.Feature>
                <S.Feature>
                  <Users size={20} weight="fill" />
                  <span>+2000 usuários ativos</span>
                </S.Feature>
              </S.HeroFeatures>

              <S.HeroTechStack>
                <S.TechLabel>Tecnologias:</S.TechLabel>
                <S.TechTags>
                  <S.TechTag>React</S.TechTag>
                  <S.TechTag>Node.js</S.TechTag>
                  <S.TechTag>Python</S.TechTag>
                  <S.TechTag>AI/ML</S.TechTag>
                  <S.TechTag>MongoDB</S.TechTag>
                </S.TechTags>
              </S.HeroTechStack>

              <S.HeroStats>
                <S.Stat>
                  <TrendUp size={20} weight="fill" />
                  <div>
                    <span>98%</span>
                    <small>Taxa de Satisfação</small>
                  </div>
                </S.Stat>
                <S.Stat>
                  <Eye size={20} weight="fill" />
                  <div>
                    <span>500K+</span>
                    <small>Simulados Realizados</small>
                  </div>
                </S.Stat>
                <S.Stat>
                  <Star size={20} weight="fill" />
                  <div>
                    <span>4.9/5</span>
                    <small>Avaliação</small>
                  </div>
                </S.Stat>
              </S.HeroStats>

              <S.HeroActions>
                <S.PrimaryButton 
                  href="https://simuladopro.com.br/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Globe size={20} />
                  <span>Acessar Plataforma</span>
                </S.PrimaryButton>
              </S.HeroActions>
            </S.HeroRight>
          </S.HeroContent>
        </S.HeroProject>

        {/* Outros Projetos */}
        <S.SectionDivider>
          <S.DividerLine />
          <S.DividerText>Outros Projetos</S.DividerText>
          <S.DividerLine />
        </S.SectionDivider>

        <S.ProjectsGrid>
          <S.ProjectCard>
            <S.ProjectImageContainer>
              <img src={table_fipe} alt="Tabela FIPE - Consulta de Veículos" />
              <S.ProjectOverlay>
                <S.ProjectActions>
                  <a 
                    href="https://github.com/seuusuario/tabela-fipe" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <GithubLogo size={24} />
                  </a>
                  <a 
                    href="https://new-table-fipe-xooj.vercel.app/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <GoogleChromeLogo size={24} />
                  </a>
                </S.ProjectActions>
              </S.ProjectOverlay>
            </S.ProjectImageContainer>

            <S.ProjectContent>
              <S.ProjectHeader>
                <S.ProjectTitle>Tabela FIPE</S.ProjectTitle>
                <S.ProjectDate>
                  <Calendar size={16} />
                  <span>2024</span>
                </S.ProjectDate>
              </S.ProjectHeader>

              <S.ProjectDescription>
                Aplicação para consulta de preços de veículos baseada na Tabela FIPE. 
                Interface moderna e responsiva com filtros avançados e histórico de pesquisas.
              </S.ProjectDescription>

              <S.ProjectTech>
                <S.TechTag>React</S.TechTag>
                <S.TechTag>API REST</S.TechTag>
                <S.TechTag>Styled Components</S.TechTag>
              </S.ProjectTech>

              <S.ProjectMetrics>
                <S.Metric>
                  <Code size={16} />
                  <span>100% TypeScript</span>
                </S.Metric>
                <S.Metric>
                  <Eye size={16} />
                  <span>1.2K visualizações</span>
                </S.Metric>
              </S.ProjectMetrics>
            </S.ProjectContent>
          </S.ProjectCard>

          <S.ProjectCard>
            <S.ProjectImageContainer>
              <img src={encomendas} alt="Sistema de Encomendas" />
              <S.ProjectOverlay>
                <S.ProjectActions>
                  <a 
                    href="https://github.com/seuusuario/sistema-encomendas" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <GithubLogo size={24} />
                  </a>
                  <a 
                    href="https://encomendas-demo.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <GoogleChromeLogo size={24} />
                  </a>
                </S.ProjectActions>
              </S.ProjectOverlay>
            </S.ProjectImageContainer>

            <S.ProjectContent>
              <S.ProjectHeader>
                <S.ProjectTitle>Sistema de Encomendas</S.ProjectTitle>
                <S.ProjectDate>
                  <Calendar size={16} />
                  <span>2023</span>
                </S.ProjectDate>
              </S.ProjectHeader>

              <S.ProjectDescription>
                Sistema completo para gestão de encomendas com dashboard administrativo, 
                tracking em tempo real e notificações automáticas.
              </S.ProjectDescription>

              <S.ProjectTech>
                <S.TechTag>Node.js</S.TechTag>
                <S.TechTag>MongoDB</S.TechTag>
                <S.TechTag>Express</S.TechTag>
                <S.TechTag>React</S.TechTag>
              </S.ProjectTech>

              <S.ProjectMetrics>
                <S.Metric>
                  <Users size={16} />
                  <span>500+ usuários</span>
                </S.Metric>
                <S.Metric>
                  <Star size={16} />
                  <span>4.8/5 rating</span>
                </S.Metric>
              </S.ProjectMetrics>
            </S.ProjectContent>
          </S.ProjectCard>
        </S.ProjectsGrid>
      </S.Container>
    </S.Section>
  );
};

export default Works;
