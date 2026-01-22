
import { GoogleGenAI } from "@google/genai";

// Strictly adhering to the requirement to use process.env.API_KEY exclusively
const getApiKey = () => {
  try {
    return process.env.API_KEY || '';
  } catch (e) {
    console.warn("API Key not found in process.env");
    return '';
  }
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });

export async function polishText(text: string, context: 'summary' | 'experience' | 'project'): Promise<string> {
  const promptMap = {
    summary: "Refine this professional summary for a final year student resume. Make it more professional and impactful, focusing on career goals and core strengths.",
    experience: "Improve this internship/work experience description. Use strong action verbs and quantify achievements where possible. Keep it concise.",
    project: "Enhance this project description. Highlight the technologies used, the problem solved, and the final impact."
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `${promptMap[context]}\n\nInput: ${text}`,
    });
    
    return response.text?.trim() || text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return text;
  }
}

export async function suggestSkills(projects: string): Promise<string[]> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on these project descriptions, suggest 5 relevant technical skills for a computer science resume. Return only the skills as a comma-separated list.\n\nProjects: ${projects}`,
    });
    
    const text = response.text || '';
    return text.split(',').map(s => s.trim()).filter(s => s.length > 0);
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
}
