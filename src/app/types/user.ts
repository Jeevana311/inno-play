export type SkillLevel = 'naive' | 'beginner' | 'intermediate' | 'advanced';

export interface User {
  id: string;
  email: string;
  name: string;
  currentLevel: SkillLevel;
  progress: UserProgress;
  profile: UserProfile;
  streak: number;
  lastActive: string;
}

export interface UserProgress {
  naive: {
    dti: number; // 0-100
    ppt: number;
    googleAI: number;
    frontendBackend: number;
    completed: boolean;
  };
  beginner: {
    themesCompleted: string[];
    problemsSolved: number;
    completed: boolean;
  };
  intermediate: {
    projectsDeployed: number;
    completed: boolean;
  };
  advanced: {
    feedbackReceived: number;
    completed: boolean;
  };
  badges: Badge[];
  certificates: Certificate[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export interface Certificate {
  id: string;
  level: SkillLevel;
  issuedAt: string;
}

export interface UserProfile {
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface Feedback {
  id: string;
  userId: string;
  level: SkillLevel;
  sublevel?: string;
  rating: number;
  comment: string;
  createdAt: string;
}
