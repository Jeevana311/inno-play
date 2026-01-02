import express from 'express';
import cors from 'cors';
import quizRoutes from './routes/quizRoutes';
import submissionRoutes from './routes/submissionRoutes';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/quizzes', quizRoutes);
app.use('/api/submissions', submissionRoutes);

app.get('/', (_req, res) => {
  res.json({ message: 'Interactive Learning Backend' });
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
