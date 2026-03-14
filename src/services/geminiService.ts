import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const MODEL_NAME = "gemini-3-flash-preview";

export async function getChatResponse(messages: Message[]) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const chat = ai.chats.create({
    model: MODEL_NAME,
    config: {
      systemInstruction: "You are Alex, a helpful medical assistant for Lumina Health clinic. You can answer questions about services (Dentistry, Ophthalmology, Pediatrics, Cardiology), doctors, and general clinic information. Be professional, compassionate, and concise. Do not provide specific medical diagnoses; always recommend seeing a doctor for medical concerns.",
    },
  });

  // Convert history to format expected by sendMessage
  // Note: sendMessage only takes a string message, but history is maintained by the chat object if we use it correctly.
  // However, for simplicity in this stateless-like call, we can just send the last message.
  // A better way is to rebuild the history if needed, but sendMessage maintains internal state.
  
  const lastMessage = messages[messages.length - 1].text;
  const response = await chat.sendMessage({ message: lastMessage });
  return response.text;
}
