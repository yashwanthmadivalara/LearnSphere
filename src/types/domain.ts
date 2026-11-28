export type AssessmentKind = 'quiz' | 'flashcard';
export type PracticeStatus = 'Not Started' | 'Practising' | 'Completed' | 'Needs More Practice';

export interface LearningActivity {
  activity_date: string;
  minutes: number;
  topics_completed: number;
  course_id?: string | null;
}

export interface AssessmentQuestion {
  prompt: string;
  kind: 'multiple_choice' | 'written' | 'flashcard';
  options: string[];
  answer: string;
}

export interface Assessment {
  id: string;
  user_id: string;
  title: string;
  course_name: string;
  kind: AssessmentKind;
  questions: AssessmentQuestion[];
  created_at: string;
}
