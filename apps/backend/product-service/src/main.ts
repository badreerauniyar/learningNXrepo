import express from 'express';

const host = process.env.HOST ?? '0.0.0.0';
const port = process.env.PORT ? Number(process.env.PORT) : 3001;

const app = express();

app.get('/', (req, res) => {
    res.send({ 'message': 'Hello API changes'});
});

app.listen(port, host, () => {
    console.log(`[ ready ] http://${host}:${port}`);
});
