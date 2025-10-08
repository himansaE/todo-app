import express, { type Request, type Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());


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