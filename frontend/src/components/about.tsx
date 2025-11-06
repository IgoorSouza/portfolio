import React from "react";
import type { Developer } from "../types/developer";

interface AboutProps {
  developer: Developer;
}

const About: React.FC<AboutProps> = ({ developer }) => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2>🔎 Sobre Mim</h2>

        <p>{developer.about}</p>

        <p
          className="font-semibold"
          style={{ color: "var(--primary-color)", marginTop: "1.5rem" }}
        >
          Detalhes:
        </p>
        <ul
          style={{
            listStyleType: "disc",
            marginLeft: "1.5rem",
            fontSize: "0.9rem",
          }}
        >
          <li>Nome: {developer.name}</li>
          <li>
            E-mail:{" "}
            <a
              href={`mailto:${developer.email}`}
              style={{ color: "var(--primary-color)" }}
            >
              {developer.email}
            </a>
          </li>
          <li>
            LinkedIn:{" "}
            <a
              href={developer.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--primary-color)" }}
            >
              Ver Perfil
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default About;
