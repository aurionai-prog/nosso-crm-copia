
import { GoogleGenAI } from "@google/genai";

// Initialize the GoogleGenAI client with the API key from environment variables
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLeadResponse = async (leadName: string, query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Você é um assistente de vendas prestativo para o NexusCRM. Um lead chamado ${leadName} perguntou: "${query}". Escreva uma resposta profissional, amigável e concisa em português do Brasil para qualificá-lo.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });
    return response.text || "Desculpe, não consegui gerar uma resposta no momento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Erro ao gerar resposta da IA. Por favor, tente novamente mais tarde.";
  }
};

export const analyzeLeads = async (leadsSummary: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analise estes leads do CRM e sugira prioridades em português: ${leadsSummary}. Foque em negócios de alto valor e leads parados.`,
    });
    return response.text;
  } catch (error) {
    return "Não foi possível analisar os leads agora.";
  }
};
