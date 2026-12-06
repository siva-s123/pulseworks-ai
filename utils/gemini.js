import { GoogleGenAI } from "@google/genai";

const apiKey = "AQ.Ab8RN6J8QcqecmGPXQ-LYw1x280PAJBi03j1wzmc1aMniu7V3w";//process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing");
}

const ai = new GoogleGenAI({
    apiKey: apiKey
});

async function main() {

    // Step 5: Send request to Gemini
    const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: "Explain what Node.js is in simple terms."
    });

    // Step 6: Display AI response
    console.log(response.text);
}

// Step 7: Execute function
main().catch(console.error);