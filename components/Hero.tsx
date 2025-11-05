import React from 'react';
import { PROFILE_IMAGE } from '../constants';

const Hero: React.FC = () => {

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToExperience = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center">
      <div className="flex flex-col md:flex-row items-center justify-between w-full">
        <div className="order-2 md:order-1 md:w-1/2 text-center md:text-left mt-10 md:mt-0">
          <h1 className="text-4xl md:text-6xl font-bold text-lightest-slate mb-2">Hamid Guelmame</h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-slate mb-4">Développeur Web Full Stack</h2>
          <p className="text-lg text-light-slate max-w-xl mx-auto md:mx-0">
            Technicien spécialisé en développement digital, passionné par la création d’applications web modernes et performantes.
          </p>
          <div className="mt-8 flex justify-center md:justify-start space-x-4">
            <button
              onClick={scrollToContact}
              className="px-6 py-3 bg-brand text-navy font-semibold rounded-md hover:bg-opacity-80 transition-all duration-300 shadow-lg"
            >
              Me Contacter
            </button>
            <button
              onClick={scrollToExperience}
              className="px-6 py-3 border border-brand text-brand font-semibold rounded-md hover:bg-brand hover:text-navy transition-all duration-300"
            >
              Voir mes Expériences
            </button>
          </div>
        </div>
        <div className="order-1 md:order-2 md:w-1/3 flex justify-center">
          <img
            src={PROFILE_IMAGE}
            alt="Hamid Guelmame"
            className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover shadow-2xl border-4 border-lightest-navy"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;