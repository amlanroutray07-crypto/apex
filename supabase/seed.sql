-- Insert default exercises
INSERT INTO exercises (name, muscle_group, created_by) VALUES
  ('Bench Press', 'Chest', NULL),
  ('Incline Bench Press', 'Chest', NULL),
  ('Push-up', 'Chest', NULL),
  ('Squat', 'Legs', NULL),
  ('Leg Press', 'Legs', NULL),
  ('Deadlift', 'Back', NULL),
  ('Pull-up', 'Back', NULL),
  ('Barbell Row', 'Back', NULL),
  ('Overhead Press', 'Shoulders', NULL),
  ('Lateral Raise', 'Shoulders', NULL),
  ('Bicep Curl', 'Arms', NULL),
  ('Tricep Extension', 'Arms', NULL),
  ('Crunch', 'Core', NULL),
  ('Plank', 'Core', NULL)
ON CONFLICT (id) DO NOTHING;

-- RLS setup (assuming tables exist as described)
-- Example RLS policies to ensure users can only see their own data
-- You should run these on your Supabase dashboard or via migrations

ALTER TABLE workout_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own sessions" ON workout_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own sessions" ON workout_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own sessions" ON workout_sessions FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own sessions" ON workout_sessions FOR DELETE USING (auth.uid() = user_id);

ALTER TABLE sets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own sets" ON sets FOR SELECT USING (
  EXISTS (SELECT 1 FROM workout_sessions WHERE id = sets.session_id AND user_id = auth.uid())
);
CREATE POLICY "Users can insert their own sets" ON sets FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM workout_sessions WHERE id = sets.session_id AND user_id = auth.uid())
);
CREATE POLICY "Users can update their own sets" ON sets FOR UPDATE USING (
  EXISTS (SELECT 1 FROM workout_sessions WHERE id = sets.session_id AND user_id = auth.uid())
);
CREATE POLICY "Users can delete their own sets" ON sets FOR DELETE USING (
  EXISTS (SELECT 1 FROM workout_sessions WHERE id = sets.session_id AND user_id = auth.uid())
);

ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
-- Everyone can read all exercises (since they are shared)
CREATE POLICY "Anyone can view exercises" ON exercises FOR SELECT USING (true);
CREATE POLICY "Users can insert exercises" ON exercises FOR INSERT WITH CHECK (auth.uid() = created_by);

ALTER TABLE body_metrics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own body metrics" ON body_metrics FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own body metrics" ON body_metrics FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own body metrics" ON body_metrics FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own body metrics" ON body_metrics FOR DELETE USING (auth.uid() = user_id);
