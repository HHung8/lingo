ALTER TABLE jlpt_content_lessons
  ADD COLUMN exercise_data JSONB NOT NULL DEFAULT '{"sections":[]}'::jsonb;
