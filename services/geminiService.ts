
import { GoogleGenAI, Type } from "@google/genai";

const getAIInstance = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const getCareerAdvice = async (query: string) => {
  const ai = getAIInstance();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: query,
    config: {
      systemInstruction: "You are 'Placement Oracle', a world-class career counselor. Provide sharp, actionable, and encouraging advice for college students. Keep responses concise and use markdown formatting.",
    },
  });
  return response.text;
};

export const architectResume = async (resume: string, jobDescription: string) => {
  const ai = getAIInstance();
  const prompt = `
    Resume: ${resume}
    ---
    Job Description: ${jobDescription}
    ---
    Please analyze the resume against the job description. 
    1. Provide a tailored 'Professional Summary' that highlights relevant experience.
    2. List 5 key skills from the job description that the candidate should emphasize.
    3. Suggest 3 specific bullet points for the 'Experience' section to better align with the requirements.
    Return the response in a clear, structured markdown format.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      systemInstruction: "You are 'Resume Architect', a specialist in HR and recruitment. You help students tailor their resumes to pass ATS systems and impress hiring managers.",
    },
  });
  return response.text;
};

export const generatePlacementReport = async (dataSummary: string) => {
  const ai = getAIInstance();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these placement stats and provide a summary report: ${dataSummary}`,
    config: {
      systemInstruction: "You are a data analyst for a university placement office. Summarize the trends, highlights, and areas for improvement based on the data provided.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          trends: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["summary", "trends", "recommendations"],
      }
    },
  });
  return JSON.parse(response.text || '{}');
};
