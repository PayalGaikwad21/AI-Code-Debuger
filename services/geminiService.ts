
import { GoogleGenAI, Type } from "@google/genai";
import type { ReviewResult } from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const reviewSchema = {
    type: Type.OBJECT,
    properties: {
        bugs: {
            type: Type.ARRAY,
            description: "List of bugs, errors, and security vulnerabilities found in the code.",
            items: {
                type: Type.OBJECT,
                properties: {
                    line: { type: Type.INTEGER, description: "The line number where the issue occurs." },
                    type: { type: Type.STRING, description: "The type of bug (e.g., 'Syntax Error', 'Security Vulnerability', 'Logic Error')." },
                    description: { type: Type.STRING, description: "A detailed explanation of the bug." },
                    suggestion: { type: Type.STRING, description: "A concrete suggestion on how to fix the bug." },
                },
                required: ["line", "type", "description", "suggestion"]
            },
        },
        improvements: {
            type: Type.ARRAY,
            description: "Suggestions for code optimization, readability, and performance.",
            items: {
                type: Type.OBJECT,
                properties: {
                    line: { type: Type.INTEGER, description: "The line number where the improvement can be applied." },
                    type: { type: Type.STRING, description: "The type of improvement (e.g., 'Performance', 'Readability', 'Refactoring')." },
                    description: { type: Type.STRING, description: "Explanation of why this is an improvement." },
                    suggestion: { type: Type.STRING, description: "The improved code snippet." },
                },
                 required: ["line", "type", "description", "suggestion"]
            },
        },
        bestPractices: {
            type: Type.ARRAY,
            description: "Guidance on following language-specific best practices and style guides.",
            items: {
                type: Type.OBJECT,
                properties: {
                    topic: { type: Type.STRING, description: "The topic of the best practice (e.g., 'Naming Conventions', 'Error Handling', 'Modularity')." },
                    description: { type: Type.STRING, description: "A detailed description of the best practice." },
                    example: { type: Type.STRING, description: "A code example demonstrating the best practice." },
                },
                required: ["topic", "description", "example"]
            },
        },
        correctedCode: {
            type: Type.STRING,
            description: "The complete, corrected, ready-to-use version of the provided code.",
        },
    },
    required: ["bugs", "improvements", "bestPractices", "correctedCode"]
};


export const runCodeReview = async (code: string, language: string): Promise<ReviewResult> => {
    const prompt = `
        You are an expert AI code reviewer and auto-corrector.
        Analyze the following ${language} code. Your task is to perform a comprehensive review and provide a structured JSON response.

        The review must include:
        1.  **Bug Detection:** Identify syntax errors, runtime issues, logic flaws, and critical security vulnerabilities (like SQL injection, XSS, memory leaks). For each bug, specify the line number.
        2.  **Improvement Suggestions:** Provide suggestions to optimize the code for better performance, readability, and efficiency. Show improved code snippets.
        3.  **Best Practices Enforcement:** Comment on naming conventions, formatting, comments, and architectural patterns. Provide examples of how to adhere to best practices for ${language}.
        4.  **Learning Mode:** For each bug and major improvement, briefly explain *why* it's an issue and *why* the suggestion is better.
        5.  **Corrected Code:** Provide the full, ready-to-use, corrected version of the entire code snippet.

        Here is the code to review:
        \`\`\`${language}
        ${code}
        \`\`\`

        Provide your response strictly in the JSON format defined by the provided schema. Do not include any markdown formatting or other text outside of the JSON object.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: reviewSchema,
            },
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);

        // Basic validation to ensure the response shape is correct
        if (
            !result ||
            !Array.isArray(result.bugs) ||
            !Array.isArray(result.improvements) ||
            !Array.isArray(result.bestPractices) ||
            typeof result.correctedCode !== 'string'
        ) {
            throw new Error('AI response is not in the expected format.');
        }

        return result as ReviewResult;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get a valid response from the AI. The model may be overloaded or the input code could be problematic. Please try again.");
    }
};
