
import { IconType } from 'react-icons';

export interface Skill {
  name: string;
  Icon: IconType;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  tasks: string[];
}

export interface EducationItem {
  degree: string;
  year: number;
}
