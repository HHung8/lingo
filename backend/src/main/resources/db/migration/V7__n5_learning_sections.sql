CREATE TABLE jlpt_content_lessons (
  id            BIGSERIAL PRIMARY KEY,
  language_id   SMALLINT NOT NULL REFERENCES languages(id) ON DELETE CASCADE,
  jlpt_level    VARCHAR(2) NOT NULL CHECK (jlpt_level = 'N5'),
  category      VARCHAR(20) NOT NULL CHECK (category IN ('grammar', 'reading', 'listening', 'exercises')),
  lesson_number INTEGER NOT NULL CHECK (lesson_number > 0),
  title         VARCHAR(160) NOT NULL,
  content       VARCHAR(20000) NOT NULL,
  audio_url     VARCHAR(2048) NOT NULL DEFAULT '',
  UNIQUE (language_id, jlpt_level, category, lesson_number),
  CHECK (category = 'listening' OR audio_url = '')
);

CREATE INDEX idx_jlpt_content_lessons
  ON jlpt_content_lessons(language_id, jlpt_level, category, lesson_number);
