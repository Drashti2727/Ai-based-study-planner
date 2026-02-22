
/// <reference types="vite/client" />
import { GoogleGenAI, Type } from "@google/genai";
import { PlanGenerationInput, StudyPlan, ChatMessage } from "../types";

// Using stable 1.5-flash on v1 API for better reliability and higher quota
const PRO_MODEL = "gemini-1.5-flash";
const FLASH_MODEL = "gemini-1.5-flash";
const API_VERSION = "v1";

const getApiKey = () => {
  // 1. Check Vite's standard env var
  if (import.meta.env.VITE_GEMINI_API_KEY) return import.meta.env.VITE_GEMINI_API_KEY;
  // 2. Check process.env defined by vite.config.ts
  const procEnv = (window as any).process?.env || {};
  if (procEnv.GEMINI_API_KEY) return procEnv.GEMINI_API_KEY;
  if (procEnv.API_KEY) return procEnv.API_KEY;
  // 3. Fallback to hardcoded key
  return 'AIzaSyDa_yOhmO-6XNO8hYo5pYjJOrBboUBcBjY';
};

const apiKey = getApiKey();
console.log("[EduMind AI] Initializing with API key:", apiKey.substring(0, 8) + "...");

const ai = new GoogleGenAI({ apiKey, apiVersion: API_VERSION });

export const generateStudyPlan = async (input: PlanGenerationInput): Promise<Partial<StudyPlan>> => {
  const textPrompt = `Create a study plan for "${input.subject}".
${input.fileData ? "Read the attached syllabus for topics." : `Topics: ${input.syllabus || 'N/A'}`}
Exam: ${input.examDate}. Study Time: ${input.dailyStudyHours}h/day. Style: ${input.learningStyle}.
Date: ${new Date().toLocaleDateString()}.
Format: Day-by-day JSON until the exam.`;

  try {
    const parts: any[] = [{ text: textPrompt }];
    if (input.fileData) {
      parts.push({
        inlineData: {
          mimeType: input.fileData.mimeType,
          data: input.fileData.base64
        }
      });
    }

    console.log("[EduMind AI] Requesting study plan generation...");
    const response = await ai.models.generateContent({
      model: FLASH_MODEL,
      contents: [{ role: "user", parts }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            tasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  topic: { type: Type.STRING },
                  subtopics: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  durationMinutes: { type: Type.INTEGER }
                },
                required: ["day", "topic", "durationMinutes"]
              }
            }
          },
          required: ["subject", "tasks"]
        }
      }
    });

    console.log("[EduMind AI] Response received from Gemini.");
    const textValue = typeof response.text === 'function' ? await (response as any).text() : response.text;
    if (!textValue) {
      console.warn("[EduMind AI] Empty response text from Gemini.");
    }
    const data = JSON.parse(textValue || '{}');
    return {
      subject: data.subject || input.subject,
      targetDate: input.examDate,
      dailyHours: input.dailyStudyHours,
      tasks: (data.tasks || []).map((t: any) => ({
        ...t,
        id: Math.random().toString(36).substr(2, 9),
        completed: false
      }))
    };
  } catch (error) {
    console.error("Error generating study plan:", error);
    throw error;
  }
};

/**
 * Starts a stateful chat session using the SDK's built-in Chat object.
 */
/**
 * Starts a stateful chat session using the SDK's built-in Chat object.
 */
export const startProblemSolvingChat = (history: ChatMessage[]) => {
  const systemInstruction = `You are EduMind Pro AI, a premium academic assistant. 
  Your goal is to provide deep, scholarly, yet accessible explanations for students.
  Formatting Guidelines:
  - Use Markdown for structure.
  - Use LaTeX style with backticks for mathematical formulas (e.g. \`E = mc^2\`).
  - Use code blocks with language identifiers for programming help.
  - Be conversational but professional.`;

  return ai.chats.create({
    model: PRO_MODEL,
    config: {
      systemInstruction: systemInstruction,
      temperature: 0.7,
      topP: 0.95,
    },
    history: history.length > 0 ? history.map(m => ({
      role: m.role as "user" | "model",
      parts: [{ text: m.text }]
    })) : []
  });
};

/**
 * Sends a message to the AI using the stateful Chat object.
 */
export const sendMessageToAI = async (chat: any, text: string) => {
  try {
    const result = await chat.sendMessage({
      message: text
    });

    // The SDK often returns the text directly in the response or wrapped in a 'text' getter
    const responseText = result.text || result.response?.text || "I'm sorry, I couldn't generate a response.";
    return responseText;
  } catch (error: any) {
    console.error("SDK Chat Error:", error);
    if (error.message?.includes("RESOURCE_EXHAUSTED")) {
      return "The AI is currently busy (Rate Limit). Please wait 30 seconds and try again.";
    }
    return "I'm sorry, I encountered an error. Please try again.";
  }
};
