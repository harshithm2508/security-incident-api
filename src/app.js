import express from 'express';
import { router as UserRouter } from './routes/auth.routes.js'

const app = express();
app.use(express.json());

app.use('/users/', UserRouter);

app.get('/health', (req, res) => {
    res.json({
        status: "OK"
    })
})

export default app;