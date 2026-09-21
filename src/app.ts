import express from 'express';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.routes';
import menusRouter from './routes/menus.routes';
import { errorHandler } from './middlewares/errorHandler';
import { notFound } from './middlewares/notFound';

export const app: express.Application = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/menus', menusRouter);

app.use(notFound);
app.use(errorHandler);
