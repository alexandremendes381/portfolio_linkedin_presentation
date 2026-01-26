import styled, { keyframes } from "styled-components";

// Animações
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const progressAnimation = keyframes`
  from {
    width: 0%;
  }
  to {
    width: var(--progress);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -468px 0;
  }
  100% {
    background-position: 468px 0;
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
`;

// Componentes principais
export const Section = styled.section`
  padding: 6rem 0;
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 30% 40%, rgba(102, 126, 234, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 70% 80%, rgba(118, 75, 162, 0.05) 0%, transparent 50%);
  }

  @media (max-width: 768px) {
    padding: 4rem 0;
  }
`;

export const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

export const Subtitle = styled.p`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textColor};
  opacity: 0.8;
  text-align: center;
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
  animation: ${fadeInUp} 0.6s ease-out 0.2s both;

  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 3rem;
  }
`;

export const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 3rem;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

export const SkillCategory = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.6s ease-out;

  &:hover {
    transform: translateY(-3px);
    border-color: rgba(102, 126, 234, 0.3);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

export const CategoryHeader = styled.div`
  margin-bottom: 1.5rem;
  text-align: center;
`;

export const CategoryIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 0.75rem;
  animation: ${float} 3s ease-in-out infinite;
`;

export const CategoryTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textColor};
  margin-bottom: 0.4rem;
`;

export const CategoryDescription = styled.p`
  color: ${({ theme }) => theme.colors.textColor};
  opacity: 0.7;
  font-size: 0.85rem;
  line-height: 1.4;
`;

export const SkillsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const SkillCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border-radius: 10px;
  padding: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.3s ease;
  animation: ${slideInLeft} 0.6s ease-out;
  position: relative;
  display: flex;
  align-items: center;
  gap: 1rem;

  ${({ featured }) => featured && `
    background: rgba(102, 126, 234, 0.08);
    border: 1px solid rgba(102, 126, 234, 0.2);
    box-shadow: 0 3px 15px rgba(102, 126, 234, 0.1);
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, #667eea, #764ba2);
      border-radius: 10px 10px 0 0;
    }
  `}

  &:hover {
    background: ${({ featured }) => featured ? 'rgba(102, 126, 234, 0.12)' : 'rgba(255, 255, 255, 0.06)'};
    border-color: rgba(102, 126, 234, 0.2);
    transform: translateX(3px);
    ${({ featured }) => featured && `
      box-shadow: 0 5px 20px rgba(102, 126, 234, 0.2);
    `}
  }
`;

export const SkillIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  position: relative;

  img {
    width: 24px;
    height: 24px;
    object-fit: contain;
  }
`;

export const FeaturedBadge = styled.div`
  position: absolute;
  top: -3px;
  right: -3px;
  width: 16px;
  height: 16px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  animation: ${float} 2s infinite ease-in-out;
  box-shadow: 0 2px 6px rgba(102, 126, 234, 0.3);
`;

export const SkillInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

export const SkillName = styled.h4`
  font-size: 0.95rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textColor};
  margin-bottom: 0.2rem;
  
  ${({ featured }) => featured && `
    background: linear-gradient(135deg, #667eea, #764ba2);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 700;
  `}
`;

export const SkillDescription = styled.p`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textColor};
  opacity: 0.7;
  margin-bottom: 0.5rem;
  line-height: 1.3;
`;

export const SkillLevel = styled.div`
  margin-top: 0.5rem;
`;

export const SkillProgress = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const SkillBar = styled.div`
  flex: 1;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  overflow: hidden;
  position: relative;
  
  ${({ featured }) => featured && `
    height: 5px;
    box-shadow: 0 1px 4px rgba(102, 126, 234, 0.2);
  `}

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: ${({ level }) => level}%;
    background: ${({ category, theme, featured }) => {
      if (featured) {
        return 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)';
      }
      switch (category) {
        case 'frontend':
          return 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)';
        case 'backend':
          return 'linear-gradient(90deg, #f093fb 0%, #f5576c 100%)';
        case 'tools':
          return 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)';
        default:
          return theme.colors.primary;
      }
    }};
    border-radius: 3px;
    animation: ${progressAnimation} 1s ease-out 0.5s both;
    --progress: ${({ level }) => level}%;
    ${({ featured }) => featured && `
      box-shadow: 0 0 15px rgba(102, 126, 234, 0.4);
    `}
  }
`;

export const SkillPercentage = styled.span`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textColor};
  min-width: 30px;
  flex-shrink: 0;
`;

export const ExpertiseSection = styled.div`
  margin-top: 4rem;
  text-align: center;
`;

export const ExpertiseTitle = styled.h3`
  font-size: 2rem;
  font-weight: 600;
  background: ${({ theme }) => theme.colors.primary};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

export const ExpertiseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ExpertiseCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  text-align: center;
  animation: ${fadeInUp} 0.6s ease-out;

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(102, 126, 234, 0.3);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
  }

  h3 {
    font-size: 1.2rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textColor};
    margin-bottom: 1rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textColor};
    opacity: 0.8;
    line-height: 1.6;
    font-size: 0.95rem;
  }
`;

export const ExpertiseIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  animation: ${float} 3s ease-in-out infinite;
`;
