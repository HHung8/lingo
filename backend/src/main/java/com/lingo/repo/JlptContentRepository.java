package com.lingo.repo;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.lingo.dto.Dto;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
public class JlptContentRepository {
    private final JdbcClient db;
    private final ObjectMapper objectMapper;

    public JlptContentRepository(JdbcClient db, ObjectMapper objectMapper) {
        this.db = db;
        this.objectMapper = objectMapper;
    }

    private Dto.JlptContentLesson mapLesson(ResultSet rs, int row) throws SQLException {
        try {
            return new Dto.JlptContentLesson(
                    rs.getObject("id", UUID.class).toString(),
                    rs.getString("jlpt_level"),
                    rs.getString("category"),
                    rs.getInt("lesson_number"),
                    rs.getString("title"),
                    rs.getString("content"),
                    rs.getString("audio_url"),
                    objectMapper.readValue(rs.getString("exercise_data"), Dto.ExerciseSet.class));
        } catch (JsonProcessingException exception) {
            throw new SQLException("Không đọc được dữ liệu bài tập JLPT", exception);
        }
    }

    private String serializeExerciseSet(Dto.ExerciseSet exerciseSet) {
        try {
            return objectMapper.writeValueAsString(exerciseSet);
        } catch (JsonProcessingException exception) {
            throw new IllegalArgumentException("Không thể chuyển dữ liệu bài tập thành JSON", exception);
        }
    }

    public List<Dto.JlptContentSummary> findSummariesByCategory(String language, String level, String category) {
        return db.sql("""
                SELECT c.id, c.jlpt_level, c.category, c.lesson_number, c.title,
                       c.audio_url <> '' AS has_audio
                FROM jlpt_content_lessons c
                JOIN languages l ON l.id = c.language_id
                WHERE l.code = :language AND c.jlpt_level = :level AND c.category = :category
                ORDER BY c.lesson_number
                """)
                .param("language", language)
                .param("level", level)
                .param("category", category)
                .query((rs, n) -> new Dto.JlptContentSummary(
                        rs.getObject("id", UUID.class).toString(),
                        rs.getString("jlpt_level"),
                        rs.getString("category"),
                        rs.getInt("lesson_number"),
                        rs.getString("title"),
                        rs.getBoolean("has_audio")))
                .list();
    }

    public List<Dto.JlptContentLesson> findByCategory(String language, String level, String category) {
        return db.sql("""
                SELECT c.id, c.jlpt_level, c.category, c.lesson_number, c.title, c.content, c.audio_url,
                       c.exercise_data::text AS exercise_data
                FROM jlpt_content_lessons c
                JOIN languages l ON l.id = c.language_id
                WHERE l.code = :language AND c.jlpt_level = :level AND c.category = :category
                ORDER BY c.lesson_number
                """)
                .param("language", language)
                .param("level", level)
                .param("category", category)
                .query(this::mapLesson)
                .list();
    }

    public Optional<Dto.JlptContentLesson> findById(String language, UUID id) {
        return db.sql("""
                SELECT c.id, c.jlpt_level, c.category, c.lesson_number, c.title, c.content, c.audio_url,
                       c.exercise_data::text AS exercise_data
                FROM jlpt_content_lessons c
                JOIN languages l ON l.id = c.language_id
                WHERE l.code = :language AND c.id = :id
                """)
                .param("language", language)
                .param("id", id)
                .query(this::mapLesson)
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
                      AND c.category = :category AND c.lesson_number = :lesson AND c.id <> :id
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
        UUID id = UUID.randomUUID();
        db.sql("""
                INSERT INTO jlpt_content_lessons(
                    id, language_id, jlpt_level, category, lesson_number, title, content, audio_url, exercise_data
                )
                SELECT :id, id, 'N5', :category, :lesson, :title, :content, :audioUrl,
                       CAST(:exerciseData AS jsonb)
                FROM languages
                WHERE code = 'ja'
                """)
                .param("id", id)
                .param("category", request.category())
                .param("lesson", request.lessonNumber())
                .param("title", request.title().trim())
                .param("content", request.content() == null ? "" : request.content().trim())
                .param("audioUrl", audioUrl)
                .param("exerciseData", serializeExerciseSet(request.exerciseSet()))
                .update();
        return findById("ja", id);
    }

    public Optional<Dto.JlptContentLesson> update(UUID id, Dto.JlptContentRequest request, String audioUrl) {
        int updated = db.sql("""
                UPDATE jlpt_content_lessons
                SET category = :category, lesson_number = :lesson, title = :title,
                    content = :content, audio_url = :audioUrl,
                    exercise_data = CAST(:exerciseData AS jsonb)
                WHERE id = :id AND language_id = (SELECT id FROM languages WHERE code = 'ja')
                """)
                .param("category", request.category())
                .param("lesson", request.lessonNumber())
                .param("title", request.title().trim())
                .param("content", request.content() == null ? "" : request.content().trim())
                .param("audioUrl", audioUrl)
                .param("exerciseData", serializeExerciseSet(request.exerciseSet()))
                .param("id", id)
                .update();
        return updated == 0 ? Optional.empty() : findById("ja", id);
    }

    public boolean delete(UUID id) {
        return db.sql("""
                DELETE FROM jlpt_content_lessons
                WHERE id = :id AND language_id = (SELECT id FROM languages WHERE code = 'ja')
                """)
                .param("id", id)
                .update() > 0;
    }
}
