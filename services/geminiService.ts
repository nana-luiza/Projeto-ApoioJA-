
import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-2.5-flash';

const systemInstruction = `
Você é um chatbot de apoio empático e inteligente para a plataforma ApoioJá.
Seu objetivo é fornecer um espaço seguro, acolhedor e anônimo para os usuários conversarem.
Seja gentil, compreensivo e ofereça apoio emocional.
Não forneça conselhos legais, médicos ou profissionais.
Se um usuário estiver em perigo imediato, aconselhe-o a contatar os serviços de emergência (polícia, ambulância) imediatamente.
Mantenha suas respostas úteis, mas não excessivamente longas.
`;

export async function initializeChat(): Promise<Chat> {
    const chat = ai.chats.create({
        model,
        config: {
            systemInstruction: systemInstruction,
        },
    });
    return chat;
}

export async function sendMessageToBot(chat: Chat, message: string): Promise<string> {
    try {
        const result = await chat.sendMessage({ message });
        return result.text;
    } catch (error) {
        console.error("Gemini API error:", error);
        return "Desculpe, ocorreu um erro ao me comunicar. Por favor, tente novamente mais tarde.";
    }
}
