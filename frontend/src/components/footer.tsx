import React from "react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <p>
        &copy; {currentYear} Igor Souza de Castro. Todos os direitos reservados.
      </p>
    </footer>
  );
};

export default Footer;
