ALTER TABLE cards
  ADD COLUMN jlpt_level VARCHAR(2);

UPDATE cards
SET jlpt_level = 'N5'
WHERE language_id = (SELECT id FROM languages WHERE code = 'ja');

ALTER TABLE cards
  ADD CONSTRAINT cards_jlpt_level_check
    CHECK (jlpt_level IS NULL OR jlpt_level IN ('N1', 'N2', 'N3', 'N4', 'N5'));

CREATE INDEX idx_cards_jlpt_level
  ON cards(language_id, jlpt_level, position);
