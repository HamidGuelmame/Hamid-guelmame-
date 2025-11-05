
import React from 'react';
import Section from './Section';
import { EXPERIENCES } from '../constants';
import { FaBriefcase } from 'react-icons/fa';

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Expériences Professionnelles">
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full border-l-2 border-lightest-navy"></div>
        {EXPERIENCES.map((exp, index) => (
          <div key={index} className="mb-12 flex items-center w-full">
            <div className={`hidden md:block w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
              {index % 2 !== 0 && (
                <>
                  <h3 className="text-xl font-bold text-lightest-slate">{exp.role}</h3>
                  <p className="text-md text-brand">{exp.company}</p>
                  <p className="text-sm text-slate mb-2">{exp.period}</p>
                </>
              )}
            </div>
            <div className="z-10 bg-navy p-1 rounded-full">
                <div className="bg-brand text-navy p-2 rounded-full">
                    <FaBriefcase className="w-4 h-4" />
                </div>
            </div>
            <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pl-8' : 'md:pr-8 md:text-right'}`}>
              <div className="bg-light-navy p-6 rounded-lg shadow-lg">
                <div className="md:hidden mb-2">
                    <h3 className="text-xl font-bold text-lightest-slate">{exp.role}</h3>
                    <p className="text-md text-brand">{exp.company}</p>
                    <p className="text-sm text-slate mb-2">{exp.period}</p>
                </div>
                 <div className="hidden md:block">
                     {index % 2 === 0 && (
                        <>
                          <h3 className="text-xl font-bold text-lightest-slate">{exp.role}</h3>
                          <p className="text-md text-brand">{exp.company}</p>
                          <p className="text-sm text-slate mb-2">{exp.period}</p>
                        </>
                      )}
                 </div>
                <ul className="list-disc list-inside text-slate text-left">
                  {exp.tasks.map((task, i) => (
                    <li key={i}>{task}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
