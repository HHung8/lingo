package com.lingo.repo;

import com.lingo.dto.Dto;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
public class JlptContentRepository {
    private static final RowMapper<Dto.JlptContentLesson> LESSON_MAPPER = (rs, n) -> new Dto.JlptContentLesson(
            rs.getObject("public_id", UUID.class).toString(),
            rs.getString("jlpt_level"),
            rs.getString("category"),
            rs.getInt("lesson_number"),
            rs.getString("title"),
            rs.getString("content"),
            rs.getString("audio_url"));

    private final JdbcClient db;

    public JlptContentRepository(JdbcClient db) {
        this.db = db;
    }

    public List<Dto.JlptContentLesson> findByCategory(String language, String level, String category) {
        return db.sql("""
                SELECT c.public_id, c.jlpt_level, c.category, c.lesson_number, c.title, c.content, c.audio_url
                FROM jlpt_content_lessons c
                JOIN languages l ON l.id = c.language_id
                WHERE l.code = :language AND c.jlpt_level = :level AND c.category = :category
                ORDER BY c.lesson_number
                """)
                .param("language", language)
                .param("level", level)
                .param("category", category)
                .query(LESSON_MAPPER)
                .list();
    }

    public Optional<Dto.JlptContentLesson> findById(String language, UUID id) {
        return db.sql("""
                SELECT c.public_id, c.jlpt_level, c.category, c.lesson_number, c.title, c.content, c.audio_url
                FROM jlpt_content_lessons c
                JOIN languages l ON l.id = c.language_id
                WHERE l.code = :language AND c.public_id = :id
                """)
                .param("language", language)
                .param("id", id)
                .query(LESSON_MAPPER)
                .optional();
    }

    public boolean lessonNumberExists(String level, String category, int lessonNumber) {
        return db.sql("""
                SELECT EXISTS (
                    SELECT 1
                    FROM jlpt_content_lessons c
                    JOIN languages l ON l.id = c.language_id
                    WHERE l.code = 'ja' AND c.jlpt_level = :level
                      AND c.category = :category AND c.lesson_number = :lesson
                )
                """)
                .param("level", level)
                .param("category", category)
                .param("lesson", lessonNumber)
                .query(Boolean.class)
                .single();
    }

    public boolean lessonNumberExistsForOtherId(String level, String category, int lessonNumber, UUID id) {
        return db.sql("""
                SELECT EXISTS (
                    SELECT 1
                    FROM jlpt_content_lessons c
                    JOIN languages l ON l.id = c.language_id
                    WHERE l.code = 'ja' AND c.jlpt_level = :level
                      AND c.category = :category AND c.lesson_number = :lesson AND c.public_id <> :id
                )
                """)
                .param("level", level)
                .param("category", category)
                .param("lesson", lessonNumber)
                .param("id", id)
                .query(Boolean.class)
                .single();
    }

    public Optional<Dto.JlptContentLesson> create(Dto.JlptContentRequest request, String audioUrl) {
        UUID id = db.sql("""
                INSERT INTO jlpt_content_lessons(
                    language_id, jlpt_level, category, lesson_number, title, content, audio_url
                )
                SELECT id, 'N5', :category, :lesson, :title, :content, :audioUrl
                FROM languages
                WHERE code = 'ja'
                RETURNING public_id
                """)
                .param("category", request.category())
                .param("lesson", request.lessonNumber())
                .param("title", request.title().trim())
                .param("content", request.content().trim())
                .param("audioUrl", audioUrl)
                .query(UUID.class)
                .single();
        return findById("ja", id);
    }

    public Optional<Dto.JlptContentLesson> update(UUID id, Dto.JlptContentRequest request, String audioUrl) {
        int updated = db.sql("""
                UPDATE jlpt_content_lessons
                SET category = :category, lesson_number = :lesson, title = :title,
                    content = :content, audio_url = :audioUrl
                WHERE public_id = :id AND language_id = (SELECT id FROM languages WHERE code = 'ja')
                """)
                .param("category", request.category())
                .param("lesson", request.lessonNumber())
                .param("title", request.title().trim())
                .param("content", request.content().trim())
                .param("audioUrl", audioUrl)
                .param("id", id)
                .update();
        return updated == 0 ? Optional.empty() : findById("ja", id);
    }

    public boolean delete(UUID id) {
        return db.sql("""
                DELETE FROM jlpt_content_lessons
                WHERE public_id = :id AND language_id = (SELECT id FROM languages WHERE code = 'ja')
                """)
                .param("id", id)
                .update() > 0;
    }
}
