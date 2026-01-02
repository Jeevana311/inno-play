export async function getQuiz(id: string) {
  const res = await fetch(`/api/quizzes/${id}`);
  if (!res.ok) throw new Error('Failed to load quiz');
  return res.json();
}

export async function submitQuiz(id: string, answers: number[]) {
  const res = await fetch(`/api/quizzes/${id}/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answers }),
  });
  if (!res.ok) throw new Error('Submission failed');
  return res.json();
}

export async function submitProject(payload: { projectUrl?: string; description?: string }) {
  const res = await fetch('/api/submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Project submission failed');
  return res.json();
}

export async function getSubmissions() {
  const res = await fetch('/api/submissions');
  if (!res.ok) throw new Error('Failed to load submissions');
  return res.json();
}
