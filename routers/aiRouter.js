import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
    res.send('AI data here');
    console.log('Sei nella pagina principale del router')
});

export default router;