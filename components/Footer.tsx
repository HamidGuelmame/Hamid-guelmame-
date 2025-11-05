
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-6 text-center text-slate border-t border-lightest-navy">
      <div className="container mx-auto">
        <p>&copy; {new Date().getFullYear()} Hamid Guelmame. Tous droits réservés.</p>
        <p className="text-sm mt-1">Conçu et développé avec ❤️</p>
      </div>
    </footer>
  );
};

export default Footer;
