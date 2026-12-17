import 'dotenv/config';
import { HumanMessage, AIMessage, createAgent, toolStrategy } from 'langchain';
import { model2 } from '../models/model2.js';
import { getWeatherTool } from '../tools/weatherTool.js';
//import { haiukuModel } from '../models/openRouterModel';

export const genericAgent = createAgent({
    model: model2,
    tools: [getWeatherTool],
    systemPrompt: 'Sei un agente cordiale, rispondi in italiano',
});