import express from 'express';
import aiRouter from './routers/aiRouter.js'
//import {genericAgent} from './agents/genericAgent.js'

//setup
const app = express();
const port = process.env.APP_PORT;
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Index here')
});

app.use('/tempo', aiRouter);

app.listen(port, () => {
    console.log('http://localhost:' + port)
});