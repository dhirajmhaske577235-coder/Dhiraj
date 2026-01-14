
import { GoogleGenAI, Type } from "@google/genai";
import { Marks } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeQuestionPaper = async (text: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following B.Pharmacy question paper text and extract questions with their marks (2, 5, or 10). 
    Identify if any questions seem repeated or extremely important for RGUHS exams.
    Return as JSON: { questions: [{ text: string, marks: number, isRepeated: boolean }] }
    
    Text: ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                text: { type: Type.STRING },
                marks: { type: Type.NUMBER },
                isRepeated: { type: Type.BOOLEAN }
              }
            }
          }
        }
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateExamNote = async (question: string, marks: Marks, includeHinglish: boolean) => {
  const systemPrompt = `You are a Pharmacy Professor specializing in RGUHS (Rajiv Gandhi University of Health Sciences) exam patterns.
  Format your answer strictly based on marks:
  - 10 marks: Detailed (2-2.5 pages depth), multiple headings, detailed diagram instructions.
  - 5 marks: Concise (1-1.5 pages), clear subheadings, key points.
  - 2 marks: Precise (short paragraph/definition).
  
  Always include:
  1. A clear 'Definition' to start.
  2. 'Headings' and 'Subheadings' with 'Point-wise explanation'.
  3. 'Keywords' that students should underline.
  4. 'Diagram Instruction' describing what to draw.
  5. 'Exam Tips' for better scoring.
  ${includeHinglish ? '6. A "Hinglish" (Hindi + English) explanation for conceptual clarity.' : ''}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Generate a model answer for: "${question}" for ${marks} marks.`,
    config: {
      systemInstruction: systemPrompt,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          definition: { type: Type.STRING },
          headings: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                points: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          diagramInstruction: { type: Type.STRING },
          keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          examTips: { type: Type.ARRAY, items: { type: Type.STRING } },
          hinglishExplanation: { type: Type.STRING }
        }
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateQuiz = async (subject: string, topic: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate 5 MCQs for B.Pharmacy students on the topic: ${topic} for the subject: ${subject}. 
    Include options, correct answer index, and a clear explanation.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswer: { type: Type.NUMBER },
            explanation: { type: Type.STRING }
          }
        }
      }
    }
  });
  return JSON.parse(response.text);
};
