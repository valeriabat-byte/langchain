import 'dotenv/config';
import { ChatGoogle } from '@langchain/google';
import { HumanMessage } from 'langchain';
import { getWeatherTool } from './tools/weatherTool.js';

//setup del modello
const model = new ChatGoogle({
    apiKey: process.env.GOOGLE_API_KEY,
    model: 'gemini-3.6-flash',
});

//conversazione
const messages = [new HumanMessage('Ciao, sono Valeria')];
const response = await model.invoke(messages);
messages.push(response);

messages.push(new HumanMessage('Qual è il significato del mio nome?'));
const response2 = await model.invoke(messages);
messages.push(response2);

//console.log(messages);
messages.forEach((m) => console.log(m.content));

const modelWithTools = model.bindTools([getWeatherTool]);