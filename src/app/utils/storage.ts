import { User, Feedback } from '../types/user';

const USER_KEY = 'innovplay_user';
const FEEDBACK_KEY = 'innovplay_feedback';

export const storage = {
  // User operations
  getUser: (): User | null => {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  },

  saveUser: (user: User): void => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  clearUser: (): void => {
    localStorage.removeItem(USER_KEY);
  },

  // Feedback operations
  getFeedback: (): Feedback[] => {
    const data = localStorage.getItem(FEEDBACK_KEY);
    return data ? JSON.parse(data) : [];
  },

  addFeedback: (feedback: Feedback): void => {
    const allFeedback = storage.getFeedback();
    allFeedback.push(feedback);
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify(allFeedback));
  },

  // Streak management
  updateStreak: (user: User): User => {
    const today = new Date().toDateString();
    const lastActive = new Date(user.lastActive).toDateString();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();

    let newStreak = user.streak;

    if (lastActive === today) {
      // Already active today, keep streak
      newStreak = user.streak;
    } else if (lastActive === yesterdayStr) {
      // Was active yesterday, increment streak
      newStreak = user.streak + 1;
    } else {
      // Streak broken
      newStreak = 1;
    }

    return {
      ...user,
      streak: newStreak,
      lastActive: new Date().toISOString(),
    };
  },
};
