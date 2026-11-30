import "./App.css";
import Header from "./components/Header";
import Section_dois from "./components/Section_dois";
import Section_tres from "./components/Section_tres";
import Section_um from "./components/Section_um";
import Certificados from "./components/Certificados";
import certJava from "./images/Section_quatro/Desenvolvedor_Java.png";
import certProa from "./images/Section_quatro/Proprofissao.png";
import certJogos from "./images/Section_quatro/JogosDigitais.jpg";
import certCorol from "./images/Section_quatro/Corol.jpg";
import certOneAlura from "./images/Section_quatro/OneAlura.png";
import certToeic from "./images/Section_quatro/toeic.png";
import certSantander25 from "./images/Section_quatro/Santander25.png";
import certSantander24 from "./images/Section_quatro/Santander24.png";
import certRihappy from "./images/Section_quatro/Rihappy.jpg";
import certPython from "./images/Section_quatro/Python.png";
import certJavaScript from "./images/Section_quatro/Fundamentos JS - IFRS.png";
import certNode from "./images/Section_quatro/NodeJS - IFRS.png";
import certProgramadorWeb from "./images/Section_quatro/Programador - Web - IFRS.png";
import Projetos from "./components/Projetos";
//
import imgSinalizaAI from "./images/Section_cinco/SinalizaAI.png";
import imgAncora from "./images/Section_cinco/Ancora.png";
import imgConversae from "./images/Section_cinco/Conversae.png";
import imgNexos from "./images/Section_cinco/Nexos.png";
import imgPortfolio from "./images/Section_cinco/Portfolio1.png";

//
import Contatos from "./components/Contatos";

const certificados = [
  {
    id: "senac-java",
    imagem: certJava,
    instituicao: "Senac São Paulo",
    titulo: "Desenvolvedor Web Java",
    tipo: "Qualificação Profissional",
    cargaHoraria: "320h",
    conteudo: [
      "HTML",
      "CSS",
      "Javascript",
      "React",
      "Mysql",
      "Java",
      "Projeto Profissional",
      "Demoday",
    ],
  },
  {
    id: "proprofissao",
    imagem: certProa,
    instituicao: "Instituto Proa",
    titulo: "PROPROFISSÃO - 2026",
    tipo: "Qualificação Profissional",
    cargaHoraria: "440h",
    conteudo: [
      "HTML",
      "CSS",
      "Javascript",
      "React",
      "Mysql",
      "Java",
      "Projeto Profissional",
      "Demoday",
      "Atividades de integração de equipe",
      "Planejamento de projetos",
    ],
  },
  {
    id: "programador-web",
    imagem: certProgramadorWeb,
    instituicao: "Instituto Federal - IFRS",
    titulo: "Programador Web",
    tipo: "Curso Livre",
    cargaHoraria: "200h",
    conteudo: [
      "HTML",
      "CSS",
      "Lógica da Programação",
      " JavaScript",
      "Banco de Dados",
      "Projetos de Sistemas Web.",
    ],
  },
  {
    id: "nodejs",
    imagem: certNode,
    instituicao: "Instituto Federal - IFRS",
    titulo: "Node.js: Introdução ao Desenvolvimento de APIs Modernas",
    tipo: "Curso Livre",
    cargaHoraria: "40h",
    conteudo: [
      "Introdução ao Node.js",
      "Fundamentos de APIs RESTful",
      "Desenvolvimento de APIs com Express.js",
      "Manipulação de Dados e Integração com Bancos de Dados",
      "Autenticação e Autorização em APIs.",
    ],
  },
  {
    id: "javascript",
    imagem: certJavaScript,
    instituicao: "Instituto Federal - IFRS",
    titulo: "JavaScript: Fundamentos para Desenvolvimento Web Interativo",
    tipo: "Curso Livre",
    cargaHoraria: "40h",
    conteudo: [
      "Introdução ao JavaScript e Sintaxe Básica",
      "Funções: Declaração, Chamada e Escopo",
      "Manipulação do DOM e Eventos",
      "Trabalhando com Formulários e Validação de Dados.",
    ],
  },
  {
    id: "jogos-fatec",
    imagem: certJogos,
    instituicao: "Fatec Carapicuiba",
    titulo: "Jogos Digitais - Módulo Único",
    tipo: "Formação Inicial",
    cargaHoraria: "144h",
    conteudo: [
      "Python",
      "Lógica de programação",
      "Pygame",
      "Jogos Digitais",
      "Desenvolvimento de Jogos",
    ],
  },
  {
    id: "informatica-internet",
    imagem: certCorol,
    instituicao: "Corol Company",
    titulo: "Informática com Administração",
    tipo: "Ensino Técnico",
    cargaHoraria: "208h",
    conteudo: [
      "Windows",
      "Internet e Hardware",
      "Pacote Office",
      "Gestão de Pessoas",
      "Administração",
      "Secretariado",
      "Empreendedorismo",
      "Marketing Pessoal",
    ],
  },
  {
    id: "one-alura",
    imagem: certOneAlura,
    instituicao: "Alura",
    titulo: "ONE Tech Foundation G9 - Back End",
    tipo: "Ensino Técnico",
    cargaHoraria: "348h",
    conteudo: [
      "Java",
      "Back-End",
      "Spring Boot",
      "POO",
      "APIs REST",
      "Spring Framework",
      "Empreendedorismo",
      "Lógica de Programação",
    ],
  },
  {
    id: "toeic",
    imagem: certToeic,
    instituicao: "TOEIC Brasil",
    titulo: "TOEIC Listening & Reading Test",
    tipo: "Nível de Inglês",
    cargaHoraria: "Score 460",
    conteudo: ["Inglês", "TOEIC", "Nível de Inglês"],
  },
  {
    id: "santander-2025",
    imagem: certSantander25,
    instituicao: "Digital Innovation One",
    titulo: "Santander 2025 - Front-End",
    tipo: "Bootcamp",
    cargaHoraria: "102h",
    conteudo: ["HTML", "CSS", "JavaScript", "Front-End", "Layout", "UI/UX"],
  },
  {
    id: "rihappy",
    imagem: certRihappy,
    instituicao: "Digital Innovation One",
    titulo: "Ri Happy - Front-end do Zero",
    tipo: "Bootcamp",
    cargaHoraria: "75h",
    conteudo: ["HTML", "CSS", "JavaScript", "Front-End", "Layout", "UI/UX"],
  },
  {
    id: "santander-2024",
    imagem: certPython,
    instituicao: "Digital Innovation One",
    titulo: "Python AI Backend Developer",
    tipo: "Bootcamp",
    cargaHoraria: "67h",
    conteudo: ["Python", "POO", "Lógica de Programação"],
  },
  {
    id: "santander-2024-2",
    imagem: certSantander24,
    instituicao: "Digital Innovation One",
    titulo: "Santander 2024 - Backend com Java",
    tipo: "Bootcamp",
    cargaHoraria: "87h",
    conteudo: [
      "Java",
      "Spring Boot",
      "Spring Framework",
      "Lógica de Programação",
    ],
  },
];

// Projetos

const projetos = [
  {
    id: "sinalizaai",
    imagem: imgSinalizaAI,
    titulo: "SinalizaAI",
    descricao: "Plataforma digital completa para o projeto SinalizaAI",
    tecnologias: ["React", "JavaScript", "Java", "SQL"],
    linkPrevia: "https://www.sinalizaai.com/",
    linkRepositorio: "https://github.com/SinalizaAI",
  },

  {
    id: "ancora",
    imagem: imgAncora,
    titulo: "Âncora",
    descricao: "Plataforma acadêmica para conectar alunos e monitores.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    linkPrevia: "https://ancora-black.vercel.app/",
    linkRepositorio: "https://github.com/Joao2007Pedro/Ancora",
  },
  {
    id: "conversae",
    imagem: imgConversae,
    titulo: "Conversaê",
    descricao:
      "Plataforma web voltada para tornar o cuidado com a saúde mental mais acessível, simples e humano.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    linkPrevia: "https://conversae.vercel.app/",
    linkRepositorio: "https://github.com/KaueSiqueira54/Conversae",
  },
  {
    id: "nexos",
    imagem: imgNexos,
    titulo: "Nexos da Mente",
    descricao:
      "Portfólio construido para a apresentação do Projeto Nexos da Mente.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    linkPrevia: "https://kauesiqueira54.github.io/Nexos-da-Mente/",
    linkRepositorio: "https://github.com/KaueSiqueira54/Nexos-Da-Mente",
  },
  {
    id: "portfolio",
    imagem: imgPortfolio,
    titulo: "Portfolio 1.0",
    descricao:
      "Meu primeiro portfólio pessoal construido utilizando html, css e js.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    linkPrevia: "https://kauesiqueira54.github.io/Portfolio1.0/",
    linkRepositorio: "https://github.com/KaueSiqueira54/Portfolio1.0",
  },
];

function App() {
  return (
    <main>
      <Header />
      <Section_um />
      <Section_dois />
      <Section_tres />
      <Certificados certificados={certificados} />
      <Projetos projetos={projetos} />
      <Contatos />
    </main>
  );
}

export default App;
