import styled, { keyframes } from "styled-components";

const gradientMove = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

export const Main = styled.main`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.95);
    z-index: 1;
  }

  section {
    position: relative;
    z-index: 2;
    max-width: 1200px;
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    width: calc(100% - 2rem);
    min-height: 100vh;
    margin: 0 auto;
    padding: 2rem 1rem;
    align-items: center;
  }

  @media (min-width: 768px) {
    section {
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      padding: 4rem 2rem;
    }
  }

  @media (min-width: 1024px) {
    section {
      padding: 6rem 2rem;
    }
  }
`;

export const Cursor = keyframes`
  from {
    border-right-color: ${({ theme }) => theme.colors.titleColor};
  }
  to {
    border-right-color: ${({ theme }) => theme.colors.primarySolid};
  }
`;

export const Line = keyframes`
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
`;

export const Pulse = keyframes`
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.7);
  }
  70% {
    transform: scale(1.05);
    box-shadow: 0 0 0 10px rgba(102, 126, 234, 0);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(102, 126, 234, 0);
  }
`;

export const Float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
`;

export const ContainerData = styled.div`
  text-align: center;
  
  @media (min-width: 768px) {
    text-align: left;
  }

  .home-title {
    font-size: clamp(2.5rem, 5vw, 4rem);
    font-weight: 800;
    color: ${({ theme }) => theme.colors.titleColor};
    margin-bottom: 1rem;
    line-height: 1.1;
  }

  .home-title span {
    background: ${({ theme }) => theme.colors.primary};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 100%;
      height: 3px;
      background: ${({ theme }) => theme.colors.primary};
      border-radius: 2px;
    }
  }

  .animation {
    font-size: clamp(1.5rem, 3vw, 2rem);
    color: ${({ theme }) => theme.colors.textColor};
    margin-bottom: 2rem;
    font-weight: 500;
    animation: ${Cursor} 1s steps(40) infinite normal,
      ${Line} 3s steps(40) 1s normal both;
    border-right: 3px solid;
    white-space: nowrap;
    overflow: hidden;
    display: inline-block;
  }

  .button-contact {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: ${({ theme }) => theme.colors.primary};
    color: white;
    padding: 1rem 2rem;
    font-weight: 600;
    font-size: 1.1rem;
    border-radius: 50px;
    text-decoration: none;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
    
    &:hover {
      animation: ${Pulse} 2s infinite;
      transform: translateY(-2px);
    }
  }
`;

export const SocialIcons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 2rem;
  
  @media (min-width: 768px) {
    justify-content: flex-start;
  }

  .link-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50px;
    height: 50px;
    background: white;
    border-radius: 50%;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    
    &:hover {
      transform: translateY(-5px) scale(1.1);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    }
  }

  svg {
    color: ${({ theme }) => theme.colors.primarySolid};
    transition: all 0.3s ease;
  }

  .link-icon:hover svg {
    color: ${({ theme }) => theme.colors.titleColor};
  }
`;

export const CardImage = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  order: -1;
  
  @media (min-width: 768px) {
    order: 0;
  }
`;

export const ImageContainer = styled.div`
  position: relative;
`;

export const ProfileImage = styled.img`
  width: 280px;
  height: 280px;
  border-radius: 50%;
  object-fit: cover;
  background: ${({ theme }) => theme.colors.primary};
  border: 8px solid white;
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(255, 255, 255, 0.1);
  animation: ${Float} 6s ease-in-out infinite;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.05);
    box-shadow: 
      0 30px 60px rgba(0, 0, 0, 0.15),
      0 0 0 1px rgba(255, 255, 255, 0.1);
  }

  @media (min-width: 768px) {
    width: 350px;
    height: 350px;
  }

  @media (min-width: 1024px) {
    width: 400px;
    height: 400px;
  }
`;

// Novos componentes
export const BackgroundElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  overflow: hidden;
`;

export const FloatingElement = styled.div`
  position: absolute;
  color: rgba(102, 126, 234, 0.1);
  animation: ${Float} 8s ease-in-out infinite;
  
  &.element-1 {
    top: 20%;
    left: 10%;
    animation-delay: -2s;
  }
  
  &.element-2 {
    top: 60%;
    right: 15%;
    animation-delay: -4s;
  }
  
  &.element-3 {
    bottom: 30%;
    left: 20%;
    animation-delay: -6s;
  }
`;

export const Greeting = styled.p`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textColor};
  margin-bottom: 0.5rem;
  font-weight: 500;
`;

export const RoleContainer = styled.div`
  margin-bottom: 1.5rem;
`;

export const Specialties = styled.div`
  margin-top: 0.5rem;
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textColor};
  opacity: 0.8;
  
  span {
    color: ${({ theme }) => theme.colors.primarySolid};
    font-weight: 600;
  }
`;

export const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textColor};
  opacity: 0.9;
  margin-bottom: 2rem;
  max-width: 500px;
`;

export const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  
  .button-contact {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 2rem;
    font-weight: 600;
    font-size: 1rem;
    border-radius: 50px;
    text-decoration: none;
    transition: all 0.3s ease;
    cursor: pointer;
    
    &.primary {
      background: ${({ theme }) => theme.colors.primary};
      color: white;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
      
      &:hover {
        animation: ${Pulse} 2s infinite;
        transform: translateY(-2px);
      }
    }
    
    &.secondary {
      background: transparent;
      color: ${({ theme }) => theme.colors.primarySolid};
      border: 2px solid ${({ theme }) => theme.colors.primary};
      
      &:hover {
        background: ${({ theme }) => theme.colors.primary};
        color: white;
        transform: translateY(-2px);
      }
    }
  }
`;

export const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 2rem;
  
  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

export const StatItem = styled.div`
  text-align: center;
`;

export const StatNumber = styled.div`
  font-size: 1.8rem;
  font-weight: 700;
  background: ${({ theme }) => theme.colors.primary};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
`;

export const StatLabel = styled.div`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textColor};
  opacity: 0.7;
  margin-top: 0.25rem;
`;

export const StatusBadge = styled.div`
  position: absolute;
  bottom: 20px;
  right: 20px;
  background: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  font-size: 0.8rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textColor};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const StatusDot = styled.div`
  width: 8px;
  height: 8px;
  background: #00ff88;
  border-radius: 50%;
  animation: ${Pulse} 2s infinite;
`;

export const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  
  a {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    color: ${({ theme }) => theme.colors.textColor};
    text-decoration: none;
    opacity: 0.7;
    transition: all 0.3s ease;
    cursor: pointer;
    
    &:hover {
      opacity: 1;
      transform: translateY(-3px);
    }
    
    span {
      font-size: 0.8rem;
      font-weight: 500;
    }
    
    svg {
      animation: ${Float} 2s ease-in-out infinite;
    }
  }
`;