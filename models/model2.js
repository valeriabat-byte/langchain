import { ChatOpenRouter } from '@langchain/openrouter';

export const model2 = new ChatOpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
    model: 'anthropic/claude-haiku-5.5',
});
