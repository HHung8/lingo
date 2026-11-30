package com.lingo.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;

import com.lingo.dto.Dto;
import com.lingo.repo.JlptContentRepository;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

class JlptContentServiceTest {
    @Test
    void rejectsExercisesWithoutQuestionsOrLegacyContent() {
        StubRepository lessons = new StubRepository();
        JlptContentService service = new JlptContentService(null, lessons);
        Dto.JlptContentRequest request = new Dto.JlptContentRequest(
                "exercises", 1, "Bài tập", "", "", new Dto.ExerciseSet(List.of()));

        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> service.create(request));

        assertEquals(HttpStatus.BAD_REQUEST, exception.getStatusCode());
        assertFalse(lessons.accessed);
    }

    @Test
    void rejectsMultipleChoiceQuestionWithoutAValidCorrectOption() {
        StubRepository lessons = new StubRepository();
        JlptContentService service = new JlptContentService(null, lessons);
        Dto.ExerciseQuestion question = new Dto.ExerciseQuestion(
                "Chọn đáp án đúng", List.of("A", "B"), 2, "", List.of(), List.of(), "");
        Dto.ExerciseSection section = new Dto.ExerciseSection(
                "multipleChoice", "Dạng 1", "", List.of(question));
        Dto.JlptContentRequest request = new Dto.JlptContentRequest(
                "exercises", 1, "Bài tập", "", "", new Dto.ExerciseSet(List.of(section)));

        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> service.create(request));

        assertEquals(HttpStatus.BAD_REQUEST, exception.getStatusCode());
        assertFalse(lessons.accessed);
    }

    @Test
    void acceptsStructuredExerciseSetWithCorrectChoice() {
        StubRepository lessons = new StubRepository();
        JlptContentService service = new JlptContentService(null, lessons);
        Dto.ExerciseQuestion question = new Dto.ExerciseQuestion(
                "Chọn đáp án đúng", List.of("A", "B"), 1, "", List.of(), List.of(), "");
        Dto.ExerciseSection section = new Dto.ExerciseSection(
                "multipleChoice", "Dạng 1", "", List.of(question));
        Dto.ExerciseSet exerciseSet = new Dto.ExerciseSet(List.of(section));
        Dto.JlptContentRequest request = new Dto.JlptContentRequest(
                "exercises", 1, "Bài tập", "", "", exerciseSet);

        Dto.JlptContentLesson result = service.create(request);

        assertEquals(exerciseSet, result.exerciseSet());
    }

    private static class StubRepository extends JlptContentRepository {
        private boolean accessed;

        private StubRepository() {
            super(null, null);
        }

        @Override
        public boolean lessonNumberExists(String level, String category, int lessonNumber) {
            accessed = true;
            return false;
        }

        @Override
        public Optional<Dto.JlptContentLesson> create(Dto.JlptContentRequest request, String audioUrl) {
            accessed = true;
            return Optional.of(new Dto.JlptContentLesson(
                    "lesson-id",
                    "N5",
                    "exercises",
                    request.lessonNumber(),
                    request.title(),
                    "",
                    audioUrl,
                    request.exerciseSet()));
        }
    }
}
