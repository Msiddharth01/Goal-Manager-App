/*
  # Create Goals Table

  1. New Tables
    - `goals`
      - `id` (uuid, primary key) - Unique identifier for each goal
      - `title` (text, required) - Goal title
      - `description` (text) - Detailed goal description
      - `due_date` (date) - Target completion date
      - `priority` (text) - Priority level (Low, Medium, High)
      - `completed` (boolean, default false) - Completion status
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `goals` table
    - Add policies for public access (for demo purposes)
    
  3. Important Notes
    - Priority field has check constraint to ensure valid values
    - Timestamps auto-update on modification
*/

CREATE TABLE IF NOT EXISTS goals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  due_date date,
  priority text NOT NULL DEFAULT 'Medium',
  completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT valid_priority CHECK (priority IN ('Low', 'Medium', 'High'))
);

ALTER TABLE goals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access"
  ON goals
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert access"
  ON goals
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update access"
  ON goals
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access"
  ON goals
  FOR DELETE
  TO anon
  USING (true);

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_goals_updated_at BEFORE UPDATE ON goals
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();