import fs from 'fs';
import path from 'path';

type Question = {
  question: string;
  options: string[];
  correct: number;
  explanation?: string;
};

type Quiz = {
  id: string;
  title: string;
  questions: Question[];
};

class QuizService {
  private quizzes: Quiz[] = [];

  constructor() {
    this.load();
  }

  private load() {
    const file = path.join(__dirname, '../data/quizzes.json');
    try {
      const raw = fs.readFileSync(file, 'utf-8');
      this.quizzes = JSON.parse(raw) as Quiz[];
    } catch (err) {
      this.quizzes = [];
    }
  }

  getAll() {
    return this.quizzes;
  }

  getById(id: string) {
    return this.quizzes.find((q) => q.id === id) || null;
  }

  evaluate(id: string, answers: number[]) {
    const quiz = this.getById(id);
    if (!quiz) return null;

    let correct = 0;
    const perQuestion = quiz.questions.map((q, idx) => {
      const given = answers[idx];
      const isCorrect = typeof given === 'number' && given === q.correct;
      if (isCorrect) correct++;
      return {
        index: idx,
        question: q.question,
        given,
        correctIndex: q.correct,
        isCorrect,
        explanation: q.explanation || ''
      };
    });

    const percent = Math.round((correct / quiz.questions.length) * 100);

    return { quizId: id, total: quiz.questions.length, correct, percent, details: perQuestion };
  }
}

export default new QuizService();
