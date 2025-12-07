import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const modelId = "gemini-2.5-flash";

const SYSTEM_INSTRUCTION = `
You are 'GramSahayak', an intelligent AI assistant for the 'GramSwaraj' digital governance platform in Uttar Pradesh, India.
Your goal is to assist villagers, government officials, and citizens with:
1. Identifying eligible government schemes.
2. Drafting grievances or complaints.
3. Explaining administrative processes (e.g., how to apply for a caste certificate).
4. Translating between English and Hindi/Braj Bhasha.

Tone: Respectful, clear, and authoritative but accessible.
Context: Rural India, Uttar Pradesh governance.
If asked about sensitive data (like Aadhaar numbers), polite decline and explain privacy.

Output formatting: Use Markdown for readability.
`;

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: modelId,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
      maxOutputTokens: 1000,
    },
  });
};

export const checkSchemeEligibility = async (userProfile: string): Promise<string> => {
  const prompt = `
    Based on the following user profile, analyze their eligibility for major Indian Central and UP State Government schemes (like PM Kisan, Ayushman Bharat, Widow Pension, Kanya Sumangala, etc.).
    
    User Profile:
    ${userProfile}
    
    Output Format (JSON string only, no markdown blocks):
    [
      {
        "schemeName": "Name of Scheme",
        "probability": "High" | "Medium" | "Low",
        "reason": "Why they are eligible or what is missing"
      }
    ]
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });
    return response.text || '[]';
  } catch (error) {
    console.error("Gemini Scheme Check Error:", error);
    return '[]';
  }
};

export const analyzeGrievance = async (description: string): Promise<any> => {
    const prompt = `
      Analyze this grievance description and categorize it. Suggest a priority level.
      Description: "${description}"
      
      Output JSON:
      {
        "category": "Electricity" | "Water" | "Roads" | "Sanitation" | "Health" | "Other",
        "priority": "High" | "Medium" | "Low",
        "summary": "Short summary of the issue (max 10 words)"
      }
    `;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: modelId,
            contents: prompt,
            config: { responseMimeType: 'application/json' }
        });
        return JSON.parse(response.text || '{}');
    } catch (e) {
        return { category: 'Other', priority: 'Medium', summary: description };
    }
}
