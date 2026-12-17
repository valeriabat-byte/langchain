import 'dotenv/config';
import { HumanMessage, AIMessage, createAgent, toolStrategy } from 'langchain';
import { agent } from './agents/agent.js';

//conversazione
const firstMessage = [new HumanMessage('Che tempo fa a Torino?')];
const response = await agent.invoke({ messages: firstMessage });
//const finalResponse = response.messages.at(-1).content;                     //lo trasforma in un array di messaggi
const finalResponse2 = JSON.stringify(response.structuredResponse);
console.log(finalResponse2);

//messages.forEach((m) => console.log(m.content));