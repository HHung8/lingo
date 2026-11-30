CREATE TABLE vocabulary_words (
  id            BIGSERIAL PRIMARY KEY,
  language_id   SMALLINT NOT NULL REFERENCES languages(id) ON DELETE CASCADE,
  lesson_number SMALLINT NOT NULL CHECK (lesson_number BETWEEN 1 AND 25),
  word          VARCHAR(120) NOT NULL,
  reading       VARCHAR(160) NOT NULL DEFAULT '',
  meaning       VARCHAR(300) NOT NULL,
  example       VARCHAR(500) NOT NULL DEFAULT '',
  translation   VARCHAR(500) NOT NULL DEFAULT ''
);

CREATE INDEX idx_vocabulary_lesson
  ON vocabulary_words(language_id, lesson_number, id);
