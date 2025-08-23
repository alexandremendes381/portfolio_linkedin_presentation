import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

export const Section = styled.section`
  padding: 4rem 1rem;
  background: ${({ theme }) => theme.colors.containerColor};
  position: relative;
  
  @media (min-width: 1024px) {
    padding: 6rem 0;
  }
`;

export const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 2rem auto 3rem;
  max-width: 800px;
`;

export const FilterButton = styled.button`
  padding: 0.75rem 1.5rem;
  border: 2px solid ${({ theme, active }) => active ? theme.colors.primarySolid : 'transparent'};
  background: ${({ theme, active }) => 
    active 
      ? theme.colors.primarySolid 
      : theme.colors.bodyColor
  };
  color: ${({ theme, active }) => 
    active 
      ? 'white' 
      : theme.colors.textColor
  };
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${({ active }) => 
    active 
      ? '0 4px 15px rgba(102, 126, 234, 0.3)' 
      : '0 2px 10px rgba(0, 0, 0, 0.1)'
  };
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
    background: ${({ theme }) => theme.colors.primarySolid};
    color: white;
  }
  
  @media (max-width: 768px) {
    padding: 0.6rem 1.2rem;
    font-size: 0.8rem;
  }
`;

export const CertificatesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

export const CertificateCard = styled.div`
  background: ${({ theme }) => theme.colors.bodyColor};
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  animation: ${fadeIn} 0.5s ease-out;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
`;

export const CertificateImageContainer = styled.div`
  position: relative;
  height: 250px;
  overflow: hidden;
  cursor: pointer;
  
  &:hover img {
    transform: scale(1.05);
  }
  
  &:hover div {
    opacity: 1;
  }
`;

export const CertificateTextContainer = styled.div`
  position: relative;
  height: 250px;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.primarySolid});
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  color: white;
  overflow: hidden;
  
  &:hover div {
    opacity: 1;
  }
`;

export const InstitutionBadge = styled.div`
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const CertificateIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.9;
`;

export const CertificateDetails = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  font-size: 0.9rem;
  opacity: 0.9;
  
  .hours, .date {
    background: rgba(255, 255, 255, 0.1);
    padding: 0.3rem 0.8rem;
    border-radius: 15px;
    font-weight: 500;
  }
`;

export const CertificateInstitution = styled.p`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textColor};
  opacity: 0.7;
  margin: 0.5rem 0 0 0;
  text-align: center;
`;

export const CertificateLink = styled.a`
  display: block;
  margin-top: 0.5rem;
  font-size: 0.7rem;
  color: ${({ theme }) => theme.colors.primarySolid};
  text-decoration: none;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
`;

export const CertificateImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
`;

export const CertificateOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(102, 126, 234, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
`;

export const ViewButton = styled.span`
  background: white;
  color: ${({ theme }) => theme.colors.primarySolid};
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9rem;
  transform: translateY(10px);
  transition: transform 0.3s ease;
  
  ${CertificateImageContainer}:hover & {
    transform: translateY(0);
  }
`;

export const CertificateInfo = styled.div`
  padding: 1.5rem;
`;

export const CertificateCategory = styled.span`
  display: inline-block;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.8rem;
`;

export const CertificateName = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textColor};
  line-height: 1.4;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

// Componentes antigos mantidos para compatibilidade (podem ser removidos se não usados)
export const SkillsContainer = styled.div`
  max-width: 1024px;
  display: grid;
  grid-template-columns: 100%;
  grid-column-gap: 2rem;
  width: calc(100% - 2rem);
  margin-inline: 1rem;
  row-gap: 2rem;
  text-align: center;

  div {
    text-align: center;
    z-index: 1;
  }

  .subtitle {
    margin-bottom: 1rem;
  }

  .skills-text {
    margin-bottom: 2rem;
  }

  @media (min-width: 768px) {
    grid-template-columns: 1fr;
    align-items: center;
    text-align: initial;
  }

  @media (min-width: 1024px) {
    margin-inline: auto;
  }
`;

export const borderAnimation = keyframes`
  100% { transform: rotate(360deg); }
`;

export const CardsTech = styled.div`
  width: 350px;
  height: 250px;
  background-color: ${({ theme }) => theme.colors.bodyColor};
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  font-weight: ${({ theme }) => theme.sizes.fontSemi};
  padding: 1rem;
  margin-bottom: ${({ theme }) => theme.sizes.mb4};
  border-radius: 1rem;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);

  &::before {
    position: absolute;
    content: "";
    width: 100px;
    height: 200%;
    background: ${({ theme }) => theme.colors.primary};
    animation: ${borderAnimation} 4s linear infinite;
  }

  &::after {
    content: "";
    position: absolute;
    background-color: ${({ theme }) => theme.colors.bodyColor};
    inset: 5px;
    border-radius: inherit;
  }

  img {
    display: flex;
    width: 300px;
    height: 200px;
    cursor: pointer;
    z-index: 2;
    position: relative;
  }

  .skills-name {
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: center;
    z-index: 2;
    position: relative;
  }
`;

export const Flex = styled.div`
  max-width: 1024px;
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 1rem;
`;
