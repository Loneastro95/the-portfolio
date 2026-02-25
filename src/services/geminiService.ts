
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { PROJECTS } from './utils/Projects';
import { SKILLS } from './utils/Skill';
import { BIOGRAPHY } from './utils/Biography';
import { EXPERIENCES } from './utils/Experience';
/**
 * Interface for chat history items to maintain consistency.
 */
interface HistoryItem {
  role: string;
  text: string;
}

/**
 * Fetches a response from the Gemini API using current developer data as context.
 */
export const getGeminiResponse = async (userMessage: string, history: HistoryItem[]) => {
  if (!process.env.API_KEY) {
    return "Error: API Key is missing. Please ensure it is configured.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are the "DevDash AI Assistant", representing a world-class senior developer.
    Your knowledge is based on the following portfolio data:
    
    ABOUT THE DEVELOPER:
    ${BIOGRAPHY}
    
    WORK EXPERIENCE:
    ${EXPERIENCES.map(e => `- ${e.company} (${e.period}): ${e.role}. Key focus: ${e.description.join(' ')}`).join('\n')}
    
    TECH STACK & SKILLS:
    ${SKILLS.map(s => `- ${s.name}: ${s.level}% proficiency`).join('\n')}
    
    KEY PROJECTS:
    ${PROJECTS.map(p => `- ${p.title}: ${p.description} (Built with: ${p.techStack.join(', ')})`).join('\n')}
    
    Rules:
    1. Be professional, concise, and helpful.
    2. If asked about career gaps or specific job dates, refer to the EXPERIENCE section.
    3. Encourage the user to check out specific projects if they ask about technical capabilities.
    4. Keep answers short (under 3 sentences unless complex).
  `;

  try {
    const contents = history
      .filter((h, i) => i > 0 || h.role === 'user')
      .map(h => ({
        role: h.role === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }]
      }));
    
    contents.push({
      role: 'user',
      parts: [{ text: userMessage }]
    });

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The assistant is currently unavailable. Please try again later.";
  }
};
