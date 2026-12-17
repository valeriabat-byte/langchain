import express from 'express';
import { HumanMessage, AIMessage, createAgent, toolStrategy } from 'langchain';
import { genericAgent } from '../agents/genericAgent.js'

const router = express.Router();

router.get('/', async (req, res) => {
    res.send('AI data here');
    console.log('Sei nella pagina principale del router')

    const firstMessage = [new HumanMessage('Che tempo fa a MIlano?')];
    const response = await genericAgent.invoke({ messages: firstMessage });
    const finalResponse = JSON.stringify(response);
    console.log(finalResponse.content);
});

export default router;