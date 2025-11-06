import React from "react";

interface HeaderProps {
  logoName: string;
}

const Header: React.FC<HeaderProps> = ({ logoName }) => {
  return (
    <header>
      <nav>
        <a href="#hero" className="logo">
          {logoName}
        </a>
        <ul>
          <li>
            <a href="#about">Sobre</a>
          </li>
          <li>
            <a href="#skills">Habilidades</a>
          </li>
          <li>
            <a href="#projects">Projetos</a>
          </li>
          <li>
            <a href="#contact">Contato</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
