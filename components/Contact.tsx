
import React from 'react';
import Section from './Section';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';
import { INTERESTS } from '../constants';

const Contact: React.FC = () => {
  return (
    <Section id="contact" title="Contact & Intérêts">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-lg text-slate mb-8">
          N'hésitez pas à me contacter. Je suis ouvert aux opportunités et j'aimerais discuter de la manière dont je peux contribuer à vos projets.
        </p>
        <div className="space-y-4 mb-10">
          <a href="mailto:hamidguelmame@gmail.com" className="flex items-center justify-center text-light-slate hover:text-brand transition-colors duration-300">
            <FaEnvelope className="mr-3 text-brand" /> hamidguelmame@gmail.com
          </a>
          <div className="flex items-center justify-center text-light-slate">
            <FaPhone className="mr-3 text-brand" /> 0679765715
          </div>
          <div className="flex items-center justify-center text-light-slate">
            <FaMapMarkerAlt className="mr-3 text-brand" /> Mansouria, Maroc
          </div>
        </div>
        <div className="flex justify-center space-x-6 mb-16">
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-light-slate hover:text-brand transition-colors duration-300">
            <FaLinkedin className="w-8 h-8" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-light-slate hover:text-brand transition-colors duration-300">
            <FaGithub className="w-8 h-8" />
          </a>
           <a href="mailto:hamidguelmame@gmail.com" aria-label="Email" className="text-light-slate hover:text-brand transition-colors duration-300">
            <FaEnvelope className="w-8 h-8" />
          </a>
        </div>

        <h3 className="text-2xl font-bold text-lightest-slate mb-4">Centres d’intérêt</h3>
        <div className="flex justify-center space-x-8">
          {INTERESTS.map(interest => (
            <div key={interest.name} className="flex flex-col items-center">
                <span className="text-4xl mb-2">{interest.icon}</span>
                <p className="text-slate">{interest.name}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Contact;
