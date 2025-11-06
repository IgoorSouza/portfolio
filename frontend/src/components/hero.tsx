import React from "react";
import type { Developer } from "../types/developer";
import me from "../assets/me.jpeg";

interface HeroProps {
  developer: Developer;
}

const Hero: React.FC<HeroProps> = ({ developer }) => {
  const mailTo = `mailto:${developer.email}`;
  const linkedInUrl = developer.linkedinUrl;

  return (
    <section id="hero">
      <div className="hero-content">
        <h1>{developer.name}</h1>
        <h2>{developer.profession}</h2>
        <p>
          Estudante de Análise e Desenvolvimento de Sistemas. Apaixonado por
          tecnologia e criação de soluções inovadoras.
        </p>
        <div className="social-links">
          <a href={mailTo} target="_blank" rel="noopener noreferrer">
            <img
              src="https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white"
              alt="Gmail"
            />
          </a>
          <a href={linkedInUrl} target="_blank" rel="noopener noreferrer">
            <img
              src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white"
              alt="LinkedIn"
            />
          </a>
        </div>
      </div>
      <div className="hero-image">
        <img src={me} alt="Foto de Perfil" />
      </div>
    </section>
  );
};

export default Hero;
