
import { Question } from './types';

export const SAMPLE_QUESTIONS: Question[] = [
  { id: '1', text: 'Define Pharmacokinetics. Explain the mechanism of drug absorption.', marks: 10, subject: 'Pharmaceutics-I' },
  { id: '2', text: 'Write a note on factors affecting drug absorption.', marks: 5, subject: 'Pharmaceutics-I' },
  { id: '3', text: 'Define Posology.', marks: 2, subject: 'Pharmaceutics-I' },
  { id: '4', text: 'Explain the principle and working of Ball Mill.', marks: 10, subject: 'Pharmaceutical Engineering' },
  { id: '5', text: 'Distinguish between Tablet and Capsule.', marks: 5, subject: 'Pharmaceutics-I' },
];

export const SUBJECTS_BY_SEM: Record<string, string[]> = {
  '1st Sem': ['HAP-I', 'Pharmaceutics-I', 'Pharmaceutical Analysis', 'Inorganic Chemistry'],
  '2nd Sem': ['HAP-II', 'Organic Chemistry-I', 'Biochemistry', 'Pathophysiology'],
  '3rd Sem': ['Organic Chemistry-II', 'Physical Pharmaceutics-I', 'Microbiology', 'Pharmaceutical Engineering'],
  // Simplified for prototype
};
