import express, { json, urlencoded } from 'express';
import routes from './routes/index';

const app = express();
app.use(json());
app.use(urlencoded({ extended: true }));

app.use('/api', routes);

app.get('/', (req, res) => res.json({ ok: true }));

export default app;