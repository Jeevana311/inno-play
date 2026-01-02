# Interactive Learning Backend

This small Express + TypeScript backend serves quiz data and evaluates submissions.

Setup

1. cd backend
2. npm install
3. npm run dev

Available endpoints

- `GET /api/quizzes` — list quizzes
- `GET /api/quizzes/:id` — get quiz (questions without correct answers)
- `POST /api/quizzes/:id/submit` — submit answers: JSON `{ "answers": [0,1,2] }`
