
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, children }) => {
  return (
    <section id={id} className="py-20 md:py-28">
      <div className="flex items-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-lightest-slate mr-4">{title}</h2>
        <div className="flex-grow h-px bg-lightest-navy"></div>
      </div>
      {children}
    </section>
  );
};

export default Section;
