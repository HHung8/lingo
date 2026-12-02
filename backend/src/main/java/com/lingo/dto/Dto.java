package com.lingo.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.util.List;
import java.util.UUID;

/** Tên trường khớp đúng với kiểu dữ liệu của frontend (frontend/src/types.ts). */
public final class Dto {
    private Dto() {}

    @JsonInclude(JsonInclude.Include.NON_NULL)
    public record Unit(String j, String t, String s, String st, Integer p) {}
    public record Card(UUID id, String front, String meaning, String reading, String ex, String tr) {}
    public record Question(String q, List<String> a, int c, String e) {}
    public record Lesson(UUID id, String title, String unit, String content) {}
    public record VocabularyWord(
            UUID id, String level, int lessonNumber, String word, String reading, String meaning, String example, String translation) {}
    public record VocabularyRequest(
            @Pattern(regexp = "N[1-5]") String level,
            @Min(1) int lessonNumber,
            @NotBlank @Size(max = 120) String word,
            @Size(max = 160) String reading,
            @NotBlank @Size(max = 300) String meaning,
            @Size(max = 500) String example,
            @Size(max = 500) String translation) {}
    public record ExerciseSet(List<ExerciseSection> sections) {
        public ExerciseSet {
            sections = sections == null ? List.of() : sections;
        }
    }
    public record ExerciseSection(String kind, String title, String passage, List<ExerciseQuestion> questions) {
        public ExerciseSection {
            questions = questions == null ? List.of() : questions;
        }
    }
    public record ExerciseQuestion(
            String prompt,
            List<String> options,
            int answerIndex,
            String answer,
            List<String> acceptedAnswers,
            List<String> tokens,
            String explanation) {
        public ExerciseQuestion {
            options = options == null ? List.of() : options;
            acceptedAnswers = acceptedAnswers == null ? List.of() : acceptedAnswers;
            tokens = tokens == null ? List.of() : tokens;
        }
    }
    public record JlptContentSummary(
            String id, String level, String category, int lessonNumber, String title, boolean hasAudio) {}
    public record JlptContentLesson(
            String id,
            String level,
            String category,
            int lessonNumber,
            String title,
            String content,
            String audioUrl,
            ExerciseSet exerciseSet) {}
    public record JlptContentRequest(
            @Pattern(regexp = "grammar|reading|listening|exercises") String category,
            @Min(1) int lessonNumber,
            @NotBlank @Size(max = 160) String title,
            @Size(max = 20000) String content,
            @Size(max = 2048) String audioUrl,
            ExerciseSet exerciseSet) {
        public JlptContentRequest {
            if (exerciseSet == null) {
                exerciseSet = new ExerciseSet(List.of());
            }
        }
    }
    public record AdminUnit(UUID id, String title, String language) {}
    public record AdminLesson(UUID id, UUID unitId, String title, String unit, String language, String content) {}
    public record CreateLessonRequest(
            @NotNull UUID unitId,
            @NotBlank @Size(max = 160) String title,
            @NotBlank @Size(max = 20000) String content) {}
    public record UpdateLessonRequest(
            @NotBlank @Size(max = 160) String title,
            @NotBlank @Size(max = 20000) String content) {}

    public record RegisterRequest(
            @NotBlank @Email String email,
            @NotBlank @Size(min = 8, max = 72) String password,
            @NotBlank @Size(max = 80) String displayName) {}
    public record LoginRequest(@NotBlank String email, @NotBlank String password) {}
    public record AuthResponse(UUID id, String token, String email, String displayName, String role) {}

    public record AttemptRequest(@NotNull UUID lessonId, @Min(0) int score, @Min(1) int total) {}
    public record ReviewRequest(boolean known) {}
    public record StudyRequest(@NotBlank String lang, @Min(1) @Max(600) int minutes) {}
    public record Summary(int streakDays, int minutesToday, int dailyGoalMinutes) {}

    public record TranslateRequest(
            @NotBlank @Size(max = 500) String text,
            @Pattern(regexp = "auto|ja-vi|vi-ja") String direction) {}
    public record TranslateResponse(String translation, String reading, String direction) {}
}
