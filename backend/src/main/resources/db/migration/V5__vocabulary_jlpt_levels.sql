ALTER TABLE vocabulary_words
  DROP CONSTRAINT vocabulary_words_lesson_number_check;

ALTER TABLE vocabulary_words
  ALTER COLUMN lesson_number TYPE INTEGER,
  ADD COLUMN jlpt_level VARCHAR(2) NOT NULL DEFAULT 'N5',
  ADD CONSTRAINT vocabulary_words_jlpt_level_check
    CHECK (jlpt_level IN ('N1', 'N2', 'N3', 'N4', 'N5'));

DROP INDEX idx_vocabulary_lesson;

CREATE INDEX idx_vocabulary_level_lesson
  ON vocabulary_words(language_id, jlpt_level, lesson_number, id);
