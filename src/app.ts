import express from 'express';
import helmet from 'helmet';
import { authRouter } from './routes/auth.routes.js';
import { menusRouter } from './routes/menus.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

export const app = express();

app.use(helmet());
app.use(express.json());

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/menus', menusRouter);

app.get('/api/v1/health', (_req, res) => res.json({ status: 'ok' }));

app.use(errorHandler);
