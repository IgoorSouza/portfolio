import React from "react";
import type { Developer } from "../types/developer";

interface ContactProps {
  developer: Developer;
}

const Contact: React.FC<ContactProps> = ({ developer }) => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2>📞 Contato</h2>

        <p>
          Fique à vontade para entrar em contato comigo através dos links
          abaixo. Estou sempre aberto a novas oportunidades e colaborações.
        </p>

        <div className="social-links-contact">
          <a
            href={`mailto:${developer.email}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white"
              alt="Gmail"
            />
          </a>
          <a
            href={developer.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white"
              alt="LinkedIn"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
