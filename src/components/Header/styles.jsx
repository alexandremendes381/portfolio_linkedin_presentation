import styled from "styled-components";

export const Header = styled.header`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: ${({ theme }) => theme.sizes.zFixed};
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  height: 5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);

  .nav {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 5rem;
    position: relative;
  }

  .nav-list {
    display: flex;
    gap: 2rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .nav-list li {
    margin: 0;
  }

  .nav-link {
    position: relative;
    color: ${({ theme }) => theme.colors.titleColor};
    text-decoration: none;
    font-weight: 500;
    padding: 0.5rem 1rem;
    border-radius: 25px;
    transition: all 0.3s ease;
    cursor: pointer;
    
    &:hover {
      background: rgba(102, 126, 234, 0.1);
      color: ${({ theme }) => theme.colors.primarySolid};
    }
  }

  .nav-link::before {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 50%;
    width: 0;
    height: 2px;
    background: ${({ theme }) => theme.colors.primary};
    transition: all 0.3s ease;
    transform: translateX(-50%);
  }

  .nav-link:hover::before,
  .active-link::before {
    width: 80%;
  }

  .active-link {
    color: ${({ theme }) => theme.colors.primarySolid};
    background: rgba(102, 126, 234, 0.1);
  }

  .navs-btns {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .sun {
    display: none;
    cursor: pointer;
  }

  @media (max-width: 768px) {
    .nav {
      padding: 0 1rem;
    }
    
    .nav-menu {
      position: fixed;
      top: 5rem;
      right: -100%;
      width: 100%;
      height: calc(100vh - 5rem);
      padding: 2rem;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      transition: right 0.3s ease;
      border-top: 1px solid rgba(255, 255, 255, 0.2);
    }

    .nav-menu.open {
      right: 0;
    }
    
    .nav-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      margin-top: 2rem;
    }
    
    .nav-link {
      font-size: 1.2rem;
      padding: 1rem;
      border-radius: 15px;
      text-align: center;
    }
  }
`;

export const ContentMobile = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
    position: absolute;
    right: 1rem;
    color: ${({ theme }) => theme.colors.primarySolid};
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 8px;
    transition: all 0.3s ease;
    
    &:hover {
      background: rgba(102, 126, 234, 0.1);
    }
  }
`;

export const ThemeChange = styled.div`
  position: absolute;
  right: 2rem;
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(102, 126, 234, 0.1);
  }
  
  .navs-btns {
    color: ${({ theme }) => theme.colors.primarySolid};
    display: flex;
    align-items: center;
  }
  
  .sun {
    color: ${({ theme }) => theme.colors.primarySolid};
    display: none;
  }
  
  @media (max-width: 768px) {
    right: 4rem;
  }
`;