package com.lingo.repo;

import com.lingo.dto.Dto;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
public class VocabularyRepository {
    private static final RowMapper<Dto.VocabularyWord> WORD_MAPPER = (rs, n) -> new Dto.VocabularyWord(
            rs.getObject("id", UUID.class),
            rs.getString("level"),
            rs.getInt("lesson_number"),
            rs.getString("word"),
            rs.getString("reading"),
            rs.getString("meaning"),
            rs.getString("example"),
            rs.getString("translation"));

    private final JdbcClient db;

    public VocabularyRepository(JdbcClient db) {
        this.db = db;
    }

    public List<Dto.VocabularyWord> findByLevel(String language, String level) {
        return db.sql("""
                SELECT v.id, v.jlpt_level AS level, v.lesson_number, v.word, v.reading, v.meaning, v.example, v.translation
                FROM vocabulary_words v
                JOIN languages l ON l.id = v.language_id
                WHERE l.code = :language AND v.jlpt_level = :level
                ORDER BY v.lesson_number, v.id
                """)
                .param("language", language)
                .param("level", level)
                .query(WORD_MAPPER)
                .list();
    }

    public List<Dto.VocabularyWord> findByLesson(String language, String level, int lessonNumber) {
        return db.sql("""
                SELECT v.id, v.jlpt_level AS level, v.lesson_number, v.word, v.reading, v.meaning, v.example, v.translation
                FROM vocabulary_words v
                JOIN languages l ON l.id = v.language_id
                WHERE l.code = :language AND v.jlpt_level = :level AND v.lesson_number = :lesson
                ORDER BY v.id
                """)
                .param("language", language)
                .param("level", level)
                .param("lesson", lessonNumber)
                .query(WORD_MAPPER)
                .list();
    }

    public Optional<Dto.VocabularyWord> create(Dto.VocabularyRequest request) {
        Optional<UUID> id = db.sql("""
                INSERT INTO vocabulary_words(language_id, jlpt_level, lesson_number, word, reading, meaning, example, translation)
                SELECT id, :level, :lesson, :word, :reading, :meaning, :example, :translation
                FROM languages
                WHERE code = 'ja'
                RETURNING id
                """)
                .param("level", request.level())
                .param("lesson", request.lessonNumber())
                .param("word", request.word().trim())
                .param("reading", valueOrEmpty(request.reading()))
                .param("meaning", request.meaning().trim())
                .param("example", valueOrEmpty(request.example()))
                .param("translation", valueOrEmpty(request.translation()))
                .query(UUID.class)
                .optional();
        return id.flatMap(this::findById);
    }

    public Optional<Dto.VocabularyWord> update(UUID id, Dto.VocabularyRequest request) {
        int updated = db.sql("""
                UPDATE vocabulary_words
                SET jlpt_level = :level, lesson_number = :lesson, word = :word, reading = :reading,
                    meaning = :meaning, example = :example, translation = :translation
                WHERE id = :id
                  AND language_id = (SELECT id FROM languages WHERE code = 'ja')
                """)
                .param("level", request.level())
                .param("lesson", request.lessonNumber())
                .param("word", request.word().trim())
                .param("reading", valueOrEmpty(request.reading()))
                .param("meaning", request.meaning().trim())
                .param("example", valueOrEmpty(request.example()))
                .param("translation", valueOrEmpty(request.translation()))
                .param("id", id)
                .update();
        return updated == 0 ? Optional.empty() : findById(id);
    }

    public boolean delete(UUID id) {
        return db.sql("""
                DELETE FROM vocabulary_words
                WHERE id = :id
                  AND language_id = (SELECT id FROM languages WHERE code = 'ja')
                """)
                .param("id", id)
                .update() > 0;
    }

    private Optional<Dto.VocabularyWord> findById(UUID id) {
        return db.sql("""
                SELECT id, jlpt_level AS level, lesson_number, word, reading, meaning, example, translation
                FROM vocabulary_words
                WHERE id = :id
                """)
                .param("id", id)
                .query(WORD_MAPPER)
                .optional();
    }

    private String valueOrEmpty(String value) {
        return value == null ? "" : value.trim();
    }
}
