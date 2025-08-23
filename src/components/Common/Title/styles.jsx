import styled, { keyframes } from "styled-components";

const slideInDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const expandLine = keyframes`
  from {
    width: 0;
  }
  to {
    width: 80px;
  }
`;

export const Heading = styled.h2`
  position: relative;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.titleColor};
  margin: 0 0 4rem 0;
  text-align: center;
  animation: ${slideInDown} 0.8s ease-out;

  &::before {
    content: '';
    position: absolute;
    top: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 4px;
    background: ${({ theme }) => theme.colors.primary};
    border-radius: 2px;
    animation: ${expandLine} 1s ease-out 0.3s both;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 2px;
    background: linear-gradient(90deg, transparent, ${({ theme }) => theme.colors.primarySolid}, transparent);
    animation: ${expandLine} 1.2s ease-out 0.5s both;
  }

  /* Efeito de brilho no texto */
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.titleColor}, ${({ theme }) => theme.colors.primarySolid});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;
