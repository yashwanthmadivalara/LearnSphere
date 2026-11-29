/**
 * Application-owned Supabase schema types.
 *
 * Keep this file aligned with supabase/schema.sql until the Supabase CLI is
 * connected to the production project and can generate it automatically.
 */
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Insert = Partial<Row>, Update = Partial<Row>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      profiles: Table<{ id: string; display_name: string | null; theme: string; daily_goal_minutes: number; notifications_enabled: boolean; notification_lead_minutes: number; updated_at: string | null }, { id: string; display_name?: string | null; theme?: string; daily_goal_minutes?: number; notifications_enabled?: boolean; notification_lead_minutes?: number; updated_at?: string | null }>;
      courses: Table<{ id: string; user_id: string; name: string; description: string | null; category: string | null; status: string; priority: string; progress: number; schedule_days: string[]; schedule_start: string | null; schedule_end: string | null; created_at: string | null }, { id?: string; user_id: string; name: string; description?: string | null; category?: string | null; status?: string; priority?: string; progress?: number; schedule_days?: string[]; schedule_start?: string | null; schedule_end?: string | null }>;
      modules: Table<{ id: string; course_id: string; title: string; position: number }, { id?: string; course_id: string; title: string; position?: number }>;
      topics: Table<{ id: string; module_id: string; title: string; description: string | null; status: string; position: number; due_date: string | null; estimated_minutes: number }, { id?: string; module_id: string; title: string; description?: string | null; status?: string; position?: number; due_date?: string | null; estimated_minutes?: number }>;
      notes: Table<{ id: string; user_id: string; course_id: string | null; title: string; body: Json; tags: string[] | null; pinned: boolean; module_title: string | null; topic_title: string | null; updated_at: string | null }, { id?: string; user_id: string; course_id?: string | null; title: string; body?: Json; tags?: string[] | null; pinned?: boolean; module_title?: string | null; topic_title?: string | null; updated_at?: string | null }>;
      resources: Table<{ id: string; user_id: string; course_id: string | null; storage_path: string; name: string; mime_type: string | null; size_bytes: number | null; description: string | null; tags: string[] | null; created_at: string | null }, { id?: string; user_id: string; course_id?: string | null; storage_path: string; name: string; mime_type?: string | null; size_bytes?: number | null; description?: string | null; tags?: string[] | null }>;
      daily_tasks: Table<{ id: string; user_id: string; course_id: string | null; title: string; due_at: string | null; estimated_minutes: number; actual_minutes: number; completed: boolean }, { id?: string; user_id: string; course_id?: string | null; title: string; due_at?: string | null; estimated_minutes?: number; actual_minutes?: number; completed?: boolean }>;
      learning_activity: Table<{ id: string; user_id: string; course_id: string | null; activity_date: string; minutes: number; topics_completed: number }, { id?: string; user_id: string; course_id?: string | null; activity_date?: string; minutes?: number; topics_completed?: number }>;
      study_sessions: Table<{ id: string; user_id: string; course_id: string | null; started_at: string; ended_at: string | null; minutes: number; kind: string; created_at: string | null }, { id?: string; user_id: string; course_id?: string | null; started_at: string; ended_at?: string | null; minutes?: number; kind?: string }>;
      practice_tasks: Table<{ id: string; user_id: string; course_id: string | null; title: string; status: string; attempts: number; leetcode_link: string | null; submitted_count: number; observations: string | null; created_at: string | null }, { id?: string; user_id: string; course_id?: string | null; title: string; status?: string; attempts?: number; leetcode_link?: string | null; submitted_count?: number; observations?: string | null }>;
      revision_schedule: Table<{ id: string; user_id: string; course_id: string | null; title: string; review_date: string; due_at: string | null; reminder_minutes: number; repeat_minutes: number; notify_enabled: boolean; status: string; completed_at: string | null; history: Json; created_at: string | null }, { id?: string; user_id: string; course_id?: string | null; title: string; review_date?: string; due_at?: string | null; reminder_minutes?: number; repeat_minutes?: number; notify_enabled?: boolean; status?: string; completed_at?: string | null; history?: Json }>;
      assessments: Table<{ id: string; user_id: string; title: string; course_name: string; kind: 'quiz' | 'flashcard'; questions: Json; created_at: string | null; updated_at: string | null }, { id?: string; user_id: string; title: string; course_name?: string; kind?: 'quiz' | 'flashcard'; questions?: Json }>;
      assessment_attempts: Table<{ id: string; assessment_id: string; user_id: string; score: number; answers: Json; completed_at: string | null }, { id?: string; assessment_id: string; user_id: string; score: number; answers?: Json; completed_at?: string | null }>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
