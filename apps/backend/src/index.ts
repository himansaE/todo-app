import express, { type Request, type Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectToDatabase } from '@utils/db';
import todoRoutes from "@routes/todo"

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

app.use('/api', todoRoutes);


app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});


