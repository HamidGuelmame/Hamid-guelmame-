
import React from 'react';
import Section from './Section';
import { EDUCATION } from '../constants';
import { FaGraduationCap } from 'react-icons/fa';

const Education: React.FC = () => {
  return (
    <Section id="education" title="Formation">
      <div className="space-y-8">
        {EDUCATION.map((edu, index) => (
          <div key={index} className="flex items-start bg-light-navy p-6 rounded-lg shadow-lg">
            <div className="bg-brand text-navy p-3 rounded-full mr-6 mt-1">
              <FaGraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-lightest-slate">{edu.degree}</h3>
              <p className="text-brand">{edu.year}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Education;
