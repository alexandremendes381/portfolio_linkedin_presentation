import React, { useState } from 'react';
import Title from "../Common/Title";
import certificado1 from "../../assets/certificado1.png";
import certificado2 from "../../assets/certificado2.png";
import certificado3 from "../../assets/certificado3.png";
import certificado4 from "../../assets/certificado4.png";
import certificado5 from "../../assets/certificado5.png";
import certificado6 from "../../assets/certificado6.png";
import certificado7 from "../../assets/certificado7.png";
import certificado8 from "../../assets/certificado8.png";
import certificado9 from "../../assets/certificado9.png";
import certificado10 from "../../assets/certificado10.png";
import certificado11 from "../../assets/certificado11.png";
import certificado12 from "../../assets/certificado12.png";
import certificado13 from "../../assets/certificado13.png";
// Novos certificados Alura
import certificadoReactQueryMutations from "../../assets/certificado14.png";
import certificadoTypeScript from "../../assets/certificado15.png";
import certificadoLightsail from "../../assets/certificado16.png";
import certificadoLogicaProgramacao from "../../assets/certificado17.png";
import certificadoReactQuery from "../../assets/certificado18.png";
import certificadoHTMLCSS from "../../assets/certificado19.png";
import * as S from "./styles";
import Modal from '../modal';

const Certificates = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImgSrc, setModalImgSrc] = useState('');
  const [filter, setFilter] = useState('all');

  const openModal = (imgSrc) => {
    setModalImgSrc(imgSrc);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalImgSrc('');
  };

  // Organizando certificados por categoria
  const certificateCategories = {
    frontend: [
      { img: certificado1, name: "HTML, CSS E JAVASCRIPT", category: "Frontend" },
      { img: certificado3, name: "APLICAÇÕES MOBILE COM ANDROID STUDIO E REACT NATIVE", category: "Mobile" },
      // Novos certificados Alura - Frontend/Web
      { img: certificadoHTMLCSS, name: "HTML E CSS: AMBIENTES DE DESENVOLVIMENTO, ESTRUTURA DE ARQUIVOS E TAGS", category: "Frontend", institution: "Alura", hours: "8h", date: "2024", link: "https://cursos.alura.com.br/certificate/841986a5-5792-4b6d-999f-741cf729bc94" },
      { img: certificadoTypeScript, name: "TYPESCRIPT NA PRÁTICA: IMPLEMENTE UM PROJETO COMPLETO", category: "Frontend", institution: "Alura", hours: "12h", date: "2025", link: "https://cursos.alura.com.br/certificate/82abff97-a4f7-4f16-9cb4-7e62858d4a33" },
      { img: certificadoReactQuery, name: "REACT QUERY: GERENCIANDO HTTP STATE", category: "Frontend", institution: "Alura", hours: "8h", date: "2024", link: "https://cursos.alura.com.br/certificate/e36ed7a4-c447-48e7-8a52-84ec9c4b2195" },
      { img: certificadoReactQueryMutations, name: "REACT QUERY: MANIPULANDO INTERAÇÕES COM MUTATIONS", category: "Frontend", institution: "Alura", hours: "8h", date: "2024", link: "https://cursos.alura.com.br/certificate/7b61e289-af6c-4f97-91af-ad20f7613715" },
      { img: certificadoLogicaProgramacao, name: "LÓGICA DE PROGRAMAÇÃO: EXPLORE FUNÇÕES E LISTAS", category: "Frontend", institution: "Alura", hours: "6h", date: "2024", link: "https://cursos.alura.com.br/certificate/631c7c89-6906-4256-a9d3-ebdfe2461933" },
    ],
    python: [
      { img: certificado4, name: "DATA COLLECTION AND PROCESSING WITH PYTHON", category: "Python" },
      { img: certificado5, name: "PROGRAMMING FOR EVERYBODY (GETTING STARTED WITH PYTHON)", category: "Python" },
      { img: certificado6, name: "PYTHON BASICS", category: "Python" },
      { img: certificado7, name: "PYTHON CLASSES AND INHERITANCE", category: "Python" },
      { img: certificado8, name: "PYTHON DATA STRUCTURES", category: "Python" },
      { img: certificado9, name: "PYTHON FUNCTIONS, FILES, AND DICTIONARIES", category: "Python" },
      { img: certificado10, name: "USING PYTHON TO ACCESS WEB DATA", category: "Python" },
    ],
    ai: [
      { img: certificado11, name: "SUPERVISED MACHINE LEARNING: REGRESSION", category: "IA & ML" },
      { img: certificado12, name: "EXPLORATORY DATA ANALYSIS FOR MACHINE LEARNING", category: "IA & ML" },
    ],
    infraestrutura: [
      { img: certificado2, name: "FUNDAMENTOS HARDWARE E SOFTWARE", category: "Infraestrutura" },
      { img: certificado13, name: "SEGURANÇA EM TECNOLOGIA DA INFORMAÇÃO", category: "Segurança" },
      // Novo certificado Alura - Cloud
      { img: certificadoLightsail, name: "AMAZON LIGHTSAIL: DESCOMPLICANDO A NUVEM", category: "Cloud", institution: "Alura", hours: "8h", date: "2024", link: "https://cursos.alura.com.br/certificate/50449f2e-7d1e-4b1d-b71a-6faca48580f3" },
    ]
  };

  const allCertificates = [
    ...certificateCategories.frontend,
    ...certificateCategories.python,
    ...certificateCategories.ai,
    ...certificateCategories.infraestrutura
  ];

  const getFilteredCertificates = () => {
    if (filter === 'all') return allCertificates;
    return certificateCategories[filter] || [];
  };

  return (
    <S.Section id="Certificates">
      <Title text="CERTIFICAÇÕES" />
      
      <S.FilterContainer>
        <S.FilterButton 
          active={filter === 'all'} 
          onClick={() => setFilter('all')}
        >
          Todas ({allCertificates.length})
        </S.FilterButton>
        <S.FilterButton 
          active={filter === 'frontend'} 
          onClick={() => setFilter('frontend')}
        >
          Frontend ({certificateCategories.frontend.length})
        </S.FilterButton>
        <S.FilterButton 
          active={filter === 'python'} 
          onClick={() => setFilter('python')}
        >
          Python ({certificateCategories.python.length})
        </S.FilterButton>
        <S.FilterButton 
          active={filter === 'ai'} 
          onClick={() => setFilter('ai')}
        >
          IA & ML ({certificateCategories.ai.length})
        </S.FilterButton>
        <S.FilterButton 
          active={filter === 'infraestrutura'} 
          onClick={() => setFilter('infraestrutura')}
        >
          Infraestrutura ({certificateCategories.infraestrutura.length})
        </S.FilterButton>
      </S.FilterContainer>

      <S.CertificatesGrid>
        {getFilteredCertificates().map((cert, index) => (
          <S.CertificateCard key={`${cert.name}-${index}`}>
            <S.CertificateImageContainer onClick={() => openModal(cert.img)}>
              <S.CertificateImage src={cert.img} alt={cert.name} />
              <S.CertificateOverlay>
                <S.ViewButton>
                  {cert.link ? "Ver Certificado Alura" : "Ver Certificado"}
                </S.ViewButton>
              </S.CertificateOverlay>
            </S.CertificateImageContainer>
            <S.CertificateInfo>
              <S.CertificateCategory>{cert.category}</S.CertificateCategory>
              <S.CertificateName>{cert.name}</S.CertificateName>
              {cert.institution && (
                <S.CertificateInstitution>
                  {cert.institution} • {cert.hours} • {cert.date}
                  {cert.link && (
                    <S.CertificateLink 
                      href={cert.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      🔗 Verificar no site da Alura
                    </S.CertificateLink>
                  )}
                </S.CertificateInstitution>
              )}
            </S.CertificateInfo>
          </S.CertificateCard>
        ))}
      </S.CertificatesGrid>

      <Modal isOpen={modalOpen} onClose={closeModal} imgSrc={modalImgSrc} />
    </S.Section>
  );
};

export default Certificates;
