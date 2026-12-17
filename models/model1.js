import { ChatGoogle } from '@langchain/google';

export const model1 = new ChatGoogle({
    apiKey: process.env.GOOGLE_API_KEY,
    model: 'gemini-3.6-flash',
});