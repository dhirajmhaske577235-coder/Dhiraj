
export type University = 'RGUHS' | 'PCI' | 'MUHS' | 'JNTU';
export type Semester = '1st Sem' | '2nd Sem' | '3rd Sem' | '4th Sem' | '5th Sem' | '6th Sem' | '7th Sem' | '8th Sem';
export type Marks = 2 | 5 | 10;

export interface Question {
  id: string;
  text: string;
  marks: Marks;
  subject: string;
  isRepeated?: boolean;
}

export interface GeneratedNote {
  id: string;
  questionId: string;
  questionText: string;
  marks: Marks;
  content: {
    definition: string;
    headings: {
      title: string;
      points: string[];
    }[];
    diagramInstruction?: string;
    keywords: string[];
    examTips: string[];
    hinglishExplanation?: string;
  };
  createdAt: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UserProfile {
  name: string;
  university: University;
  semester: Semester;
  onboarded: boolean;
}

export type View = 'landing' | 'onboarding' | 'dashboard' | 'input' | 'notes' | 'quiz' | 'history';
