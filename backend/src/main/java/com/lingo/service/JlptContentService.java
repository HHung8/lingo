package com.lingo.service;

import com.lingo.dto.Dto;
import com.lingo.repo.JlptContentRepository;
import java.net.URI;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class JlptContentService {
    private static final Set<String> CATEGORIES = Set.of("grammar", "reading", "listening", "exercises");
    private static final Set<String> EXERCISE_KINDS =
            Set.of("multipleChoice", "fillBlank", "sentenceOrder", "translation", "reading");

    private final ContentService content;
    private final JlptContentRepository lessons;

    public JlptContentService(ContentService content, JlptContentRepository lessons) {
        this.content = content;
        this.lessons = lessons;
    }

    public List<Dto.JlptContentLesson> lessons(String language, String level, String category) {
        content.requireLanguage(language);
        requireN5(level);
        requireCategory(category);
        return lessons.findByCategory(language, level, category);
    }

    public List<Dto.JlptContentSummary> lessonSummaries(String language, String level, String category) {
        content.requireLanguage(language);
        requireN5(level);
        requireCategory(category);
        return lessons.findSummariesByCategory(language, level, category);
    }

    public Optional<Dto.JlptContentLesson> lesson(String language, UUID id) {
        content.requireLanguage(language);
        return lessons.findById(language, id);
    }

    public Dto.JlptContentLesson create(Dto.JlptContentRequest request) {
        validateRequest(request);
        if (lessons.lessonNumberExists("N5", request.category(), request.lessonNumber())) {
            throw duplicateLessonNumber();
        }
        try {
            return lessons.create(request, normalizeAudioUrl(request.category(), request.audioUrl()))
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy tiếng Nhật"));
        } catch (DuplicateKeyException exception) {
            throw duplicateLessonNumber();
        }
    }

    public Optional<Dto.JlptContentLesson> update(UUID id, Dto.JlptContentRequest request) {
        validateRequest(request);
        if (lessons.findById("ja", id).isEmpty()) return Optional.empty();
        if (lessons.lessonNumberExistsForOtherId("N5", request.category(), request.lessonNumber(), id)) {
            throw duplicateLessonNumber();
        }
        try {
            return lessons.update(id, request, normalizeAudioUrl(request.category(), request.audioUrl()));
        } catch (DuplicateKeyException exception) {
            throw duplicateLessonNumber();
        }
    }

    public boolean delete(UUID id) {
        return lessons.delete(id);
    }

    private void validateRequest(Dto.JlptContentRequest request) {
        requireCategory(request.category());
        if (request.lessonNumber() < 1) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Số bài phải lớn hơn 0");
        }
        if ("exercises".equals(request.category())) {
            validateExercises(request.exerciseSet(), request.content());
        } else if (request.content() == null || request.content().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nội dung không được để trống");
        }
    }

    private void validateExercises(Dto.ExerciseSet exerciseSet, String content) {
        List<Dto.ExerciseSection> sections = exerciseSet == null ? List.of() : exerciseSet.sections();
        if (sections == null || sections.isEmpty()) {
            if (content == null || content.isBlank()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Hãy thêm ít nhất một dạng bài tập");
            }
            return;
        }
        if (sections.size() > 10) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mỗi bài tối đa 10 dạng bài tập");
        }

        int totalQuestions = 0;
        int totalCharacters = 0;
        for (Dto.ExerciseSection section : sections) {
            if (section == null || section.title() == null || section.title().isBlank()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mỗi dạng bài cần có tiêu đề");
            }
            if (section.title().length() > 120 || (section.passage() != null && section.passage().length() > 10000)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Tiêu đề hoặc đoạn văn vượt quá giới hạn");
            }
            if (section.kind() == null || !EXERCISE_KINDS.contains(section.kind())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Dạng bài tập không hợp lệ");
            }
            if ("reading".equals(section.kind())
                    && (section.passage() == null || section.passage().isBlank())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Dạng đọc hiểu cần có đoạn văn");
            }
            if (section.questions() == null || section.questions().isEmpty()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mỗi dạng bài cần có ít nhất một câu hỏi");
            }
            totalQuestions += section.questions().size();
            if (totalQuestions > 200) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mỗi bài tối đa 200 câu hỏi");
            }
            totalCharacters += section.title().length() + (section.passage() == null ? 0 : section.passage().length());
            for (Dto.ExerciseQuestion question : section.questions()) {
                validateExerciseQuestion(section.kind(), question);
                totalCharacters += question.prompt().length()
                        + (question.answer() == null ? 0 : question.answer().length())
                        + (question.explanation() == null ? 0 : question.explanation().length());
                totalCharacters += question.options().stream().mapToInt(String::length).sum();
                totalCharacters += question.acceptedAnswers().stream().mapToInt(String::length).sum();
                totalCharacters += question.tokens().stream().mapToInt(String::length).sum();
                if (totalCharacters > 50000) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nội dung bài tập vượt quá 50.000 ký tự");
                }
            }
        }
    }

    private void validateExerciseQuestion(String sectionKind, Dto.ExerciseQuestion question) {
        if (question == null || question.prompt() == null || question.prompt().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mỗi câu hỏi cần có nội dung");
        }
        if (question.prompt().length() > 1000
                || (question.answer() != null && question.answer().length() > 500)
                || (question.explanation() != null && question.explanation().length() > 1500)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nội dung câu hỏi hoặc đáp án vượt quá giới hạn");
        }
        if (question.options().stream().anyMatch(option -> option == null || option.length() > 300)
                || question.acceptedAnswers().stream().anyMatch(answer -> answer == null || answer.length() > 500)
                || question.tokens().stream().anyMatch(token -> token == null || token.length() > 100)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Lựa chọn hoặc đáp án thay thế vượt quá giới hạn");
        }
        if ("multipleChoice".equals(sectionKind) || "reading".equals(sectionKind)) {
            if (question.options() == null || question.options().size() < 2 || question.options().size() > 8) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Câu trắc nghiệm cần từ 2 đến 8 lựa chọn");
            }
            if (question.options().stream().anyMatch(option -> option.isBlank())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Không được để trống lựa chọn");
            }
            if (question.answerIndex() < 0 || question.answerIndex() >= question.options().size()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Hãy chọn đáp án đúng cho câu trắc nghiệm");
            }
        } else if ("sentenceOrder".equals(sectionKind)) {
            if (question.tokens() == null || question.tokens().size() < 2
                    || question.tokens().stream().anyMatch(token -> token == null || token.isBlank() || token.length() > 100)
                    || question.answer() == null || question.answer().isBlank()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Câu sắp xếp cần có từ gợi ý và đáp án mẫu");
            }
        } else if (question.answer() == null || question.answer().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Câu hỏi cần có đáp án mẫu");
        }
    }

    private void requireN5(String level) {
        if (!"N5".equals(level)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mục nội dung này hiện chỉ hỗ trợ JLPT N5");
        }
    }

    private void requireCategory(String category) {
        if (!CATEGORIES.contains(category)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mục nội dung không hợp lệ");
        }
    }

    private ResponseStatusException duplicateLessonNumber() {
        return new ResponseStatusException(HttpStatus.CONFLICT, "Số bài này đã tồn tại trong mục đã chọn");
    }

    private String normalizeAudioUrl(String category, String requestedUrl) {
        String audioUrl = requestedUrl == null ? "" : requestedUrl.trim();
        if (!"listening".equals(category) && !audioUrl.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Chỉ mục bài nghe mới nhận URL audio");
        }
        if (audioUrl.isEmpty()) return "";
        try {
            URI uri = URI.create(audioUrl);
            String scheme = uri.getScheme();
            if (uri.getHost() == null || !("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme))) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "URL audio phải bắt đầu bằng http:// hoặc https://");
            }
        } catch (IllegalArgumentException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "URL audio không hợp lệ", ex);
        }
        return audioUrl;
    }
}
