ALTER TABLE jlpt_content_lessons
  ADD COLUMN public_id UUID NOT NULL DEFAULT gen_random_uuid();

ALTER TABLE jlpt_content_lessons
  ADD CONSTRAINT uq_jlpt_content_lessons_public_id UNIQUE (public_id);
