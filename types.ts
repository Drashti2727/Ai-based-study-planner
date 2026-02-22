
export type Role = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  joins: string;
}

export interface Task {
  id: string;
  day: number;
  topic: string;
  subtopics: string[];
  durationMinutes: number;
  completed: boolean;
}

export interface StudyPlan {
  id: string;
  subject: string;
  targetDate: string;
  dailyHours: number;
  tasks: Task[];
  createdAt: string;
  ownerId?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface PlanGenerationInput {
  subject: string;
  examDate: string;
  dailyStudyHours: number;
  currentLevel: string;
  specificTopics?: string;
  fileData?: {
    base64: string;
    mimeType: string;
  };
  syllabus?: string;
  learningStyle?: string;
}
