import 'dotenv/config';
import { ChatGoogle } from '@langchain/google';
import { ChatOpenRouter } from '@langchain/openrouter';
import { HumanMessage, AIMessage, createAgent } from 'langchain';
import { getWeatherTool } from './tools/weatherTool.js';

//setup del modello
const model1 = new ChatGoogle({
    apiKey: process.env.GOOGLE_API_KEY,
    model: 'gemini-3.6-flash',
});

const model2 = new ChatOpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
    model: 'anthropic/claude-haiku-5.5',
});

const agent = createAgent({
    model: model2,
    tools: [getWeatherTool],
    systemPrompt: 'Sei un agente cordiale, rispondi in italiano'
});

//conversazione
const firstMessage = [new HumanMessage('Che tempo fa a Bergamo e Torino?')];
const response = await agent.invoke({ messages: firstMessage });
const finalResponse = response.messages.at(-1).content;                     //lo trasforma in un array di messaggi
//const finalResponse2 = JSON.stringify(finalResponse.structuredResponse)
console.log(finalResponse);

//messages.forEach((m) => console.log(m.content));