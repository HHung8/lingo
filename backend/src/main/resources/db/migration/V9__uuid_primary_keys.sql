CREATE TEMP TABLE id_map_languages ON COMMIT DROP AS
SELECT id AS old_id, gen_random_uuid() AS new_id FROM languages;
CREATE TEMP TABLE id_map_users ON COMMIT DROP AS
SELECT id AS old_id, gen_random_uuid() AS new_id FROM users;
CREATE TEMP TABLE id_map_units ON COMMIT DROP AS
SELECT id AS old_id, gen_random_uuid() AS new_id FROM units;
CREATE TEMP TABLE id_map_lessons ON COMMIT DROP AS
SELECT id AS old_id, gen_random_uuid() AS new_id FROM lessons;
CREATE TEMP TABLE id_map_cards ON COMMIT DROP AS
SELECT id AS old_id, gen_random_uuid() AS new_id FROM cards;
CREATE TEMP TABLE id_map_questions ON COMMIT DROP AS
SELECT id AS old_id, gen_random_uuid() AS new_id FROM questions;
CREATE TEMP TABLE id_map_question_options ON COMMIT DROP AS
SELECT id AS old_id, gen_random_uuid() AS new_id FROM question_options;
CREATE TEMP TABLE id_map_quiz_attempts ON COMMIT DROP AS
SELECT id AS old_id, gen_random_uuid() AS new_id FROM quiz_attempts;
CREATE TEMP TABLE id_map_study_logs ON COMMIT DROP AS
SELECT id AS old_id, gen_random_uuid() AS new_id FROM study_logs;
CREATE TEMP TABLE id_map_vocabulary_words ON COMMIT DROP AS
SELECT id AS old_id, gen_random_uuid() AS new_id FROM vocabulary_words;
CREATE TEMP TABLE id_map_jlpt_content_lessons ON COMMIT DROP AS
SELECT id AS old_id, public_id AS new_id FROM jlpt_content_lessons;

ALTER TABLE languages ADD COLUMN id_uuid UUID;
ALTER TABLE users ADD COLUMN id_uuid UUID;
ALTER TABLE units ADD COLUMN id_uuid UUID;
ALTER TABLE lessons ADD COLUMN id_uuid UUID;
ALTER TABLE cards ADD COLUMN id_uuid UUID;
ALTER TABLE questions ADD COLUMN id_uuid UUID;
ALTER TABLE question_options ADD COLUMN id_uuid UUID;
ALTER TABLE quiz_attempts ADD COLUMN id_uuid UUID;
ALTER TABLE study_logs ADD COLUMN id_uuid UUID;
ALTER TABLE vocabulary_words ADD COLUMN id_uuid UUID;
ALTER TABLE jlpt_content_lessons ADD COLUMN id_uuid UUID;

UPDATE languages t SET id_uuid = m.new_id FROM id_map_languages m WHERE t.id = m.old_id;
UPDATE users t SET id_uuid = m.new_id FROM id_map_users m WHERE t.id = m.old_id;
UPDATE units t SET id_uuid = m.new_id FROM id_map_units m WHERE t.id = m.old_id;
UPDATE lessons t SET id_uuid = m.new_id FROM id_map_lessons m WHERE t.id = m.old_id;
UPDATE cards t SET id_uuid = m.new_id FROM id_map_cards m WHERE t.id = m.old_id;
UPDATE questions t SET id_uuid = m.new_id FROM id_map_questions m WHERE t.id = m.old_id;
UPDATE question_options t SET id_uuid = m.new_id FROM id_map_question_options m WHERE t.id = m.old_id;
UPDATE quiz_attempts t SET id_uuid = m.new_id FROM id_map_quiz_attempts m WHERE t.id = m.old_id;
UPDATE study_logs t SET id_uuid = m.new_id FROM id_map_study_logs m WHERE t.id = m.old_id;
UPDATE vocabulary_words t SET id_uuid = m.new_id FROM id_map_vocabulary_words m WHERE t.id = m.old_id;
UPDATE jlpt_content_lessons t
SET id_uuid = m.new_id
FROM id_map_jlpt_content_lessons m
WHERE t.id = m.old_id;

ALTER TABLE user_languages ADD COLUMN user_id_uuid UUID, ADD COLUMN language_id_uuid UUID;
ALTER TABLE units ADD COLUMN language_id_uuid UUID;
ALTER TABLE lessons ADD COLUMN unit_id_uuid UUID;
ALTER TABLE cards ADD COLUMN language_id_uuid UUID, ADD COLUMN unit_id_uuid UUID;
ALTER TABLE questions ADD COLUMN lesson_id_uuid UUID;
ALTER TABLE question_options ADD COLUMN question_id_uuid UUID;
ALTER TABLE user_unit_progress ADD COLUMN user_id_uuid UUID, ADD COLUMN unit_id_uuid UUID;
ALTER TABLE user_card_progress ADD COLUMN user_id_uuid UUID, ADD COLUMN card_id_uuid UUID;
ALTER TABLE quiz_attempts ADD COLUMN user_id_uuid UUID, ADD COLUMN lesson_id_uuid UUID;
ALTER TABLE study_logs ADD COLUMN user_id_uuid UUID, ADD COLUMN language_id_uuid UUID;
ALTER TABLE vocabulary_words ADD COLUMN language_id_uuid UUID;
ALTER TABLE jlpt_content_lessons ADD COLUMN language_id_uuid UUID;

UPDATE user_languages t SET user_id_uuid = m.new_id FROM id_map_users m WHERE t.user_id = m.old_id;
UPDATE user_languages t SET language_id_uuid = m.new_id FROM id_map_languages m WHERE t.language_id = m.old_id;
UPDATE units t SET language_id_uuid = m.new_id FROM id_map_languages m WHERE t.language_id = m.old_id;
UPDATE lessons t SET unit_id_uuid = m.new_id FROM id_map_units m WHERE t.unit_id = m.old_id;
UPDATE cards t SET language_id_uuid = m.new_id FROM id_map_languages m WHERE t.language_id = m.old_id;
UPDATE cards t SET unit_id_uuid = m.new_id FROM id_map_units m WHERE t.unit_id = m.old_id;
UPDATE questions t SET lesson_id_uuid = m.new_id FROM id_map_lessons m WHERE t.lesson_id = m.old_id;
UPDATE question_options t SET question_id_uuid = m.new_id FROM id_map_questions m WHERE t.question_id = m.old_id;
UPDATE user_unit_progress t SET user_id_uuid = m.new_id FROM id_map_users m WHERE t.user_id = m.old_id;
UPDATE user_unit_progress t SET unit_id_uuid = m.new_id FROM id_map_units m WHERE t.unit_id = m.old_id;
UPDATE user_card_progress t SET user_id_uuid = m.new_id FROM id_map_users m WHERE t.user_id = m.old_id;
UPDATE user_card_progress t SET card_id_uuid = m.new_id FROM id_map_cards m WHERE t.card_id = m.old_id;
UPDATE quiz_attempts t SET user_id_uuid = m.new_id FROM id_map_users m WHERE t.user_id = m.old_id;
UPDATE quiz_attempts t SET lesson_id_uuid = m.new_id FROM id_map_lessons m WHERE t.lesson_id = m.old_id;
UPDATE study_logs t SET user_id_uuid = m.new_id FROM id_map_users m WHERE t.user_id = m.old_id;
UPDATE study_logs t SET language_id_uuid = m.new_id FROM id_map_languages m WHERE t.language_id = m.old_id;
UPDATE vocabulary_words t SET language_id_uuid = m.new_id FROM id_map_languages m WHERE t.language_id = m.old_id;
UPDATE jlpt_content_lessons t SET language_id_uuid = m.new_id FROM id_map_languages m WHERE t.language_id = m.old_id;

DO $$
DECLARE
  fk RECORD;
BEGIN
  FOR fk IN
    SELECT quote_ident(n.nspname) || '.' || quote_ident(t.relname) AS table_name, c.conname
    FROM pg_constraint c
    JOIN pg_class t ON t.oid = c.conrelid
    JOIN pg_namespace n ON n.oid = t.relnamespace
    WHERE c.contype = 'f'
      AND c.conrelid IN (
        'user_languages'::regclass, 'units'::regclass, 'lessons'::regclass,
        'cards'::regclass, 'questions'::regclass, 'question_options'::regclass,
        'user_unit_progress'::regclass, 'user_card_progress'::regclass,
        'quiz_attempts'::regclass, 'study_logs'::regclass,
        'vocabulary_words'::regclass, 'jlpt_content_lessons'::regclass
      )
  LOOP
    EXECUTE format('ALTER TABLE %s DROP CONSTRAINT %I', fk.table_name, fk.conname);
  END LOOP;
END $$;

ALTER TABLE languages DROP CONSTRAINT languages_pkey;
ALTER TABLE users DROP CONSTRAINT users_pkey;
ALTER TABLE units DROP CONSTRAINT units_pkey;
ALTER TABLE units DROP CONSTRAINT units_language_id_position_key;
ALTER TABLE lessons DROP CONSTRAINT lessons_pkey;
ALTER TABLE lessons DROP CONSTRAINT lessons_unit_id_position_key;
ALTER TABLE cards DROP CONSTRAINT cards_pkey;
ALTER TABLE questions DROP CONSTRAINT questions_pkey;
ALTER TABLE question_options DROP CONSTRAINT question_options_pkey;
ALTER TABLE user_languages DROP CONSTRAINT user_languages_pkey;
ALTER TABLE user_unit_progress DROP CONSTRAINT user_unit_progress_pkey;
ALTER TABLE user_card_progress DROP CONSTRAINT user_card_progress_pkey;
ALTER TABLE quiz_attempts DROP CONSTRAINT quiz_attempts_pkey;
ALTER TABLE study_logs DROP CONSTRAINT study_logs_pkey;
ALTER TABLE vocabulary_words DROP CONSTRAINT vocabulary_words_pkey;
ALTER TABLE jlpt_content_lessons DROP CONSTRAINT jlpt_content_lessons_pkey;

DO $$
DECLARE
  uq RECORD;
BEGIN
  FOR uq IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'jlpt_content_lessons'::regclass AND contype = 'u'
  LOOP
    EXECUTE format('ALTER TABLE jlpt_content_lessons DROP CONSTRAINT %I', uq.conname);
  END LOOP;
END $$;

DROP INDEX IF EXISTS uq_one_correct_option;
DROP INDEX IF EXISTS idx_cards_language;
DROP INDEX IF EXISTS idx_attempts_user;
DROP INDEX IF EXISTS idx_card_due;
DROP INDEX IF EXISTS idx_study_user_day;
DROP INDEX IF EXISTS idx_vocabulary_level_lesson;
DROP INDEX IF EXISTS idx_jlpt_content_lessons;

ALTER TABLE languages DROP COLUMN id;
ALTER TABLE users DROP COLUMN id;
ALTER TABLE units DROP COLUMN id;
ALTER TABLE lessons DROP COLUMN id;
ALTER TABLE cards DROP COLUMN id;
ALTER TABLE questions DROP COLUMN id;
ALTER TABLE question_options DROP COLUMN id;
ALTER TABLE quiz_attempts DROP COLUMN id;
ALTER TABLE study_logs DROP COLUMN id;
ALTER TABLE vocabulary_words DROP COLUMN id;
ALTER TABLE jlpt_content_lessons DROP COLUMN id;
ALTER TABLE jlpt_content_lessons DROP COLUMN public_id;

ALTER TABLE languages RENAME COLUMN id_uuid TO id;
ALTER TABLE users RENAME COLUMN id_uuid TO id;
ALTER TABLE units RENAME COLUMN id_uuid TO id;
ALTER TABLE lessons RENAME COLUMN id_uuid TO id;
ALTER TABLE cards RENAME COLUMN id_uuid TO id;
ALTER TABLE questions RENAME COLUMN id_uuid TO id;
ALTER TABLE question_options RENAME COLUMN id_uuid TO id;
ALTER TABLE quiz_attempts RENAME COLUMN id_uuid TO id;
ALTER TABLE study_logs RENAME COLUMN id_uuid TO id;
ALTER TABLE vocabulary_words RENAME COLUMN id_uuid TO id;
ALTER TABLE jlpt_content_lessons RENAME COLUMN id_uuid TO id;

ALTER TABLE user_languages DROP COLUMN user_id, DROP COLUMN language_id;
ALTER TABLE units DROP COLUMN language_id;
ALTER TABLE lessons DROP COLUMN unit_id;
ALTER TABLE cards DROP COLUMN language_id, DROP COLUMN unit_id;
ALTER TABLE questions DROP COLUMN lesson_id;
ALTER TABLE question_options DROP COLUMN question_id;
ALTER TABLE user_unit_progress DROP COLUMN user_id, DROP COLUMN unit_id;
ALTER TABLE user_card_progress DROP COLUMN user_id, DROP COLUMN card_id;
ALTER TABLE quiz_attempts DROP COLUMN user_id, DROP COLUMN lesson_id;
ALTER TABLE study_logs DROP COLUMN user_id, DROP COLUMN language_id;
ALTER TABLE vocabulary_words DROP COLUMN language_id;
ALTER TABLE jlpt_content_lessons DROP COLUMN language_id;

ALTER TABLE user_languages RENAME COLUMN user_id_uuid TO user_id;
ALTER TABLE user_languages RENAME COLUMN language_id_uuid TO language_id;
ALTER TABLE units RENAME COLUMN language_id_uuid TO language_id;
ALTER TABLE lessons RENAME COLUMN unit_id_uuid TO unit_id;
ALTER TABLE cards RENAME COLUMN language_id_uuid TO language_id;
ALTER TABLE cards RENAME COLUMN unit_id_uuid TO unit_id;
ALTER TABLE questions RENAME COLUMN lesson_id_uuid TO lesson_id;
ALTER TABLE question_options RENAME COLUMN question_id_uuid TO question_id;
ALTER TABLE user_unit_progress RENAME COLUMN user_id_uuid TO user_id;
ALTER TABLE user_unit_progress RENAME COLUMN unit_id_uuid TO unit_id;
ALTER TABLE user_card_progress RENAME COLUMN user_id_uuid TO user_id;
ALTER TABLE user_card_progress RENAME COLUMN card_id_uuid TO card_id;
ALTER TABLE quiz_attempts RENAME COLUMN user_id_uuid TO user_id;
ALTER TABLE quiz_attempts RENAME COLUMN lesson_id_uuid TO lesson_id;
ALTER TABLE study_logs RENAME COLUMN user_id_uuid TO user_id;
ALTER TABLE study_logs RENAME COLUMN language_id_uuid TO language_id;
ALTER TABLE vocabulary_words RENAME COLUMN language_id_uuid TO language_id;
ALTER TABLE jlpt_content_lessons RENAME COLUMN language_id_uuid TO language_id;

ALTER TABLE languages ALTER COLUMN id SET DEFAULT gen_random_uuid(), ALTER COLUMN id SET NOT NULL;
ALTER TABLE users ALTER COLUMN id SET DEFAULT gen_random_uuid(), ALTER COLUMN id SET NOT NULL;
ALTER TABLE units ALTER COLUMN id SET DEFAULT gen_random_uuid(), ALTER COLUMN id SET NOT NULL;
ALTER TABLE lessons ALTER COLUMN id SET DEFAULT gen_random_uuid(), ALTER COLUMN id SET NOT NULL;
ALTER TABLE cards ALTER COLUMN id SET DEFAULT gen_random_uuid(), ALTER COLUMN id SET NOT NULL;
ALTER TABLE questions ALTER COLUMN id SET DEFAULT gen_random_uuid(), ALTER COLUMN id SET NOT NULL;
ALTER TABLE question_options ALTER COLUMN id SET DEFAULT gen_random_uuid(), ALTER COLUMN id SET NOT NULL;
ALTER TABLE quiz_attempts ALTER COLUMN id SET DEFAULT gen_random_uuid(), ALTER COLUMN id SET NOT NULL;
ALTER TABLE study_logs ALTER COLUMN id SET DEFAULT gen_random_uuid(), ALTER COLUMN id SET NOT NULL;
ALTER TABLE vocabulary_words ALTER COLUMN id SET DEFAULT gen_random_uuid(), ALTER COLUMN id SET NOT NULL;
ALTER TABLE jlpt_content_lessons ALTER COLUMN id SET DEFAULT gen_random_uuid(), ALTER COLUMN id SET NOT NULL;

ALTER TABLE user_languages ALTER COLUMN user_id SET NOT NULL, ALTER COLUMN language_id SET NOT NULL;
ALTER TABLE units ALTER COLUMN language_id SET NOT NULL;
ALTER TABLE lessons ALTER COLUMN unit_id SET NOT NULL;
ALTER TABLE cards ALTER COLUMN language_id SET NOT NULL;
ALTER TABLE questions ALTER COLUMN lesson_id SET NOT NULL;
ALTER TABLE question_options ALTER COLUMN question_id SET NOT NULL;
ALTER TABLE user_unit_progress ALTER COLUMN user_id SET NOT NULL, ALTER COLUMN unit_id SET NOT NULL;
ALTER TABLE user_card_progress ALTER COLUMN user_id SET NOT NULL, ALTER COLUMN card_id SET NOT NULL;
ALTER TABLE quiz_attempts ALTER COLUMN user_id SET NOT NULL, ALTER COLUMN lesson_id SET NOT NULL;
ALTER TABLE study_logs ALTER COLUMN user_id SET NOT NULL, ALTER COLUMN language_id SET NOT NULL;
ALTER TABLE vocabulary_words ALTER COLUMN language_id SET NOT NULL;
ALTER TABLE jlpt_content_lessons ALTER COLUMN language_id SET NOT NULL;

ALTER TABLE languages ADD CONSTRAINT languages_pkey PRIMARY KEY (id);
ALTER TABLE users ADD CONSTRAINT users_pkey PRIMARY KEY (id);
ALTER TABLE units ADD CONSTRAINT units_pkey PRIMARY KEY (id);
ALTER TABLE units ADD CONSTRAINT units_language_id_position_key UNIQUE (language_id, position);
ALTER TABLE lessons ADD CONSTRAINT lessons_pkey PRIMARY KEY (id);
ALTER TABLE lessons ADD CONSTRAINT lessons_unit_id_position_key UNIQUE (unit_id, position);
ALTER TABLE cards ADD CONSTRAINT cards_pkey PRIMARY KEY (id);
ALTER TABLE questions ADD CONSTRAINT questions_pkey PRIMARY KEY (id);
ALTER TABLE question_options ADD CONSTRAINT question_options_pkey PRIMARY KEY (id);
ALTER TABLE user_languages ADD CONSTRAINT user_languages_pkey PRIMARY KEY (user_id, language_id);
ALTER TABLE user_unit_progress ADD CONSTRAINT user_unit_progress_pkey PRIMARY KEY (user_id, unit_id);
ALTER TABLE user_card_progress ADD CONSTRAINT user_card_progress_pkey PRIMARY KEY (user_id, card_id);
ALTER TABLE quiz_attempts ADD CONSTRAINT quiz_attempts_pkey PRIMARY KEY (id);
ALTER TABLE study_logs ADD CONSTRAINT study_logs_pkey PRIMARY KEY (id);
ALTER TABLE vocabulary_words ADD CONSTRAINT vocabulary_words_pkey PRIMARY KEY (id);
ALTER TABLE jlpt_content_lessons ADD CONSTRAINT jlpt_content_lessons_pkey PRIMARY KEY (id);
ALTER TABLE jlpt_content_lessons
  ADD CONSTRAINT jlpt_content_lessons_language_level_category_lesson_key
  UNIQUE (language_id, jlpt_level, category, lesson_number);

ALTER TABLE user_languages
  ADD CONSTRAINT user_languages_user_id_fkey FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  ADD CONSTRAINT user_languages_language_id_fkey FOREIGN KEY (language_id) REFERENCES languages(id);
ALTER TABLE units
  ADD CONSTRAINT units_language_id_fkey FOREIGN KEY (language_id) REFERENCES languages(id);
ALTER TABLE lessons
  ADD CONSTRAINT lessons_unit_id_fkey FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE CASCADE;
ALTER TABLE cards
  ADD CONSTRAINT cards_language_id_fkey FOREIGN KEY (language_id) REFERENCES languages(id),
  ADD CONSTRAINT cards_unit_id_fkey FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE SET NULL;
ALTER TABLE questions
  ADD CONSTRAINT questions_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE;
ALTER TABLE question_options
  ADD CONSTRAINT question_options_question_id_fkey FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE;
ALTER TABLE user_unit_progress
  ADD CONSTRAINT user_unit_progress_user_id_fkey FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  ADD CONSTRAINT user_unit_progress_unit_id_fkey FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE CASCADE;
ALTER TABLE user_card_progress
  ADD CONSTRAINT user_card_progress_user_id_fkey FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  ADD CONSTRAINT user_card_progress_card_id_fkey FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE;
ALTER TABLE quiz_attempts
  ADD CONSTRAINT quiz_attempts_user_id_fkey FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  ADD CONSTRAINT quiz_attempts_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE;
ALTER TABLE study_logs
  ADD CONSTRAINT study_logs_user_id_fkey FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  ADD CONSTRAINT study_logs_language_id_fkey FOREIGN KEY (language_id) REFERENCES languages(id);
ALTER TABLE vocabulary_words
  ADD CONSTRAINT vocabulary_words_language_id_fkey FOREIGN KEY (language_id) REFERENCES languages(id) ON DELETE CASCADE;
ALTER TABLE jlpt_content_lessons
  ADD CONSTRAINT jlpt_content_lessons_language_id_fkey FOREIGN KEY (language_id) REFERENCES languages(id) ON DELETE CASCADE;

CREATE UNIQUE INDEX uq_one_correct_option ON question_options(question_id) WHERE is_correct;
CREATE INDEX idx_cards_language ON cards(language_id, position);
CREATE INDEX idx_attempts_user ON quiz_attempts(user_id, taken_at DESC);
CREATE INDEX idx_card_due ON user_card_progress(user_id, due_at);
CREATE INDEX idx_study_user_day ON study_logs(user_id, language_id, studied_on);
CREATE INDEX idx_vocabulary_level_lesson ON vocabulary_words(language_id, jlpt_level, lesson_number, id);
CREATE INDEX idx_jlpt_content_lessons
  ON jlpt_content_lessons(language_id, jlpt_level, category, lesson_number);
