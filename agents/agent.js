import 'dotenv/config';
import { HumanMessage, AIMessage, createAgent, toolStrategy } from 'langchain';
import { model2 } from '../models/model2.js';
import { getWeatherTool } from '../tools/weatherTool.js';

export const agent = createAgent({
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