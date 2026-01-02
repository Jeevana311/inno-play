import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(__dirname, '../data/submissions.json');

class SubmissionService {
  private submissions: any[] = [];

  constructor() {
    this.load();
  }

  private load() {
    try {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      this.submissions = JSON.parse(raw);
    } catch (err) {
      this.submissions = [];
    }
  }

  private persist() {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(this.submissions, null, 2), 'utf-8');
    } catch (err) {
      // ignore
    }
  }

  getAll() {
    return this.submissions;
  }

  create(payload: any) {
    const item = { id: `s_${Date.now()}`, createdAt: new Date().toISOString(), payload };
    this.submissions.push(item);
    this.persist();
    return item;
  }
}

export default new SubmissionService();
