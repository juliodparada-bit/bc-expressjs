import express from 'express';
import categoriesRouter from './routes/categories.routes';
import menusRouter from './routes/menus.routes';
import { errorHandler } from './middlewares/errorHandler';
import { notFound } from './middlewares/notFound';

export const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/v1/categories', categoriesRouter);
app.use('/api/v1/menus', menusRouter);

app.use(notFound);
app.use(errorHandler);
