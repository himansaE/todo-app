import express, { type Request, type Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectToDatabase } from './utils/db';
import todoRoutes from "./services/todo"
import { todoSchema, validateData } from './utils/validator';

dotenv.config();


const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

connectToDatabase();

// health check endpoint 
app.get('/api/health', (_req: Request, res: Response) => {
  const response = {
    status: 'ok',
  };
  res.json(response);
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});

app.post('/api/todo', validateData(todoSchema), todoRoutes.createTodo);
app.get('/api/todos', todoRoutes.getTodos);
app.put('/api/todo/:id', validateData(todoSchema.partial()), todoRoutes.updateTodo);
app.delete('/api/todo/:id', todoRoutes.deleteTodo);

