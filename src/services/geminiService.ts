// Future Gemini API integration for FAQ assistant
// This will be implemented in Phase 5

import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let genAI: GoogleGenerativeAI | null = null;

if (API_KEY) {
  genAI = new GoogleGenerativeAI(API_KEY);
}

/**
 * Get FAQ answer using Gemini API
 * @param question - User's question
 */
export async function getFAQAnswer(question: string): Promise<string> {
  if (!genAI || !API_KEY) {
    return 'AI assistant is not yet configured. Please contact us directly for assistance.';
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
    
    const context = `You are a helpful assistant for Rocco's Eats, a breakfast and lunch restaurant in downtown Fresno, CA.
    
Business Information:
- Address: 2119 Merced St, Fresno, CA 93721
- Hours: Monday-Friday 7:00 AM - 2:00 PM, Saturday 8:00 AM - 2:00 PM, Closed Sunday
- Specialties: Breakfast burritos, bowls, Greek salads, burgers, and sandwiches
- Ordering: Available through VividPOS online ordering system

Answer the customer's question helpfully and concisely. If you don't know something, suggest they contact the restaurant directly.`;

    const result = await model.generateContent(`${context}\n\nCustomer Question: ${question}`);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return 'Sorry, I encountered an error. Please contact us directly for assistance.';
  }
}

