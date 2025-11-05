
import React from 'react';
import Section from './Section';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Compétences">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {SKILLS.map((skill) => (
          <div
            key={skill.name}
            className="bg-light-navy p-6 rounded-lg shadow-lg flex flex-col items-center justify-center text-center transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-brand/20"
          >
            <skill.Icon className="text-5xl text-brand mb-4" />
            <h3 className="font-semibold text-lightest-slate">{skill.name}</h3>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
