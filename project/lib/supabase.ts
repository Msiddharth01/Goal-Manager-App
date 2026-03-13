import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Goal = {
  id: string;
  title: string;
  description: string;
  due_date: string | null;
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
  created_at: string;
  updated_at: string;
};
