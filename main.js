import 'dotenv/config';
import { ChatGoogle } from '@langchain/google';
import { ChatOpenRouter } from '@langchain/openrouter';
import { HumanMessage, AIMessage, createAgent, toolStrategy } from 'langchain';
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
    systemPrompt: 'Sei un agente cordiale, rispondi in italiano',
    responseFormat: toolStrategy({
        type: 'object',
        properties: {
            forecasts: {
                type: 'array',
                description: 'Elenco delle previsioni meteo per ciascuna città richiesta',
                items: {
                    type: 'object',
                    properties: {
                        city: {
                            type: 'string',
                            description: 'Nome della città richiesta'
                        },
                        result: {
                            type: 'string',
                            description: 'Il risultato delle condizioni meteo'
                        }
                    },
                    required: ['city', 'result']
                }
            }
        },
        required: ['forecasts']
    })
});

//conversazione
const firstMessage = [new HumanMessage('Che tempo fa a Torino?')];
const response = await agent.invoke({ messages: firstMessage });
//const finalResponse = response.messages.at(-1).content;                     //lo trasforma in un array di messaggi
const finalResponse2 = JSON.stringify(response.structuredResponse);
console.log(finalResponse2);

//messages.forEach((m) => console.log(m.content));