
import { GoogleGenAI, Type } from "@google/genai";
import type { Flashcard } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateActiveRecallQuestions = async (content: string): Promise<string> => {
  try {
    const prompt = `Dựa trên nội dung sau, hãy tạo 3-4 câu hỏi ngắn gọn để kiểm tra sự hiểu biết. Các câu hỏi nên khuyến khích việc gợi nhớ lại các khái niệm chính một cách chủ động.\n\nNội dung:\n"""${content}"""`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating questions:", error);
    return "Không thể tạo câu hỏi vào lúc này. Vui lòng thử lại.";
  }
};

export const generateMiniPractice = async (content: string): Promise<{ problem: string; solution: string }> => {
  try {
    const prompt = `Dựa trên khái niệm JavaScript sau, hãy tạo một bài thực hành nhỏ, thực tế với hướng dẫn rõ ràng. Đồng thời cung cấp một giải pháp ngắn gọn.\n\nKhái niệm:\n"""${content}"""`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            problem: { type: Type.STRING },
            solution: { type: Type.STRING },
          }
        }
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);

  } catch (error) {
    console.error("Error generating practice problem:", error);
    return { problem: "Không thể tạo bài thực hành.", solution: "Vui lòng thử lại." };
  }
};

export const evaluateFeynmanExplanation = async (concept: string, explanation: string): Promise<string> => {
  try {
    const prompt = `Một người dùng đang cố gắng giải thích một khái niệm bằng kỹ thuật Feynman. Hãy đánh giá lời giải thích của họ về sự đơn giản, rõ ràng và chính xác. Cung cấp phản hồi mang tính xây dựng về cách họ có thể đơn giản hóa nó hơn nữa cho một người mới bắt đầu hoàn toàn.\n\nKhái niệm:\n"""${concept}"""\n\nLời giải thích của người dùng:\n"""${explanation}"""`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error evaluating explanation:", error);
    return "Không thể đưa ra phản hồi vào lúc này. Vui lòng thử lại.";
  }
};

export const generateFlashcards = async (content: string): Promise<Flashcard[]> => {
  try {
    const prompt = `Dựa trên nội dung sau, hãy tạo 3 flashcard chính. Mỗi flashcard phải có "mặt trước" (câu hỏi hoặc thuật ngữ) và "mặt sau" (câu trả lời hoặc định nghĩa).\n\nNội dung:\n"""${content}"""`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              front: { type: Type.STRING },
              back: { type: Type.STRING },
            }
          }
        }
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);

  } catch (error) {
    console.error("Error generating flashcards:", error);
    return [];
  }
};
