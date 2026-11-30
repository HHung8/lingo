package com.lingo.service;

import com.lingo.dto.Dto;
import com.lingo.repo.VocabularyRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class VocabularyService {
    private final ContentService content;
    private final VocabularyRepository vocabulary;

    public VocabularyService(ContentService content, VocabularyRepository vocabulary) {
        this.content = content;
        this.vocabulary = vocabulary;
    }

    public List<Dto.VocabularyWord> level(String language, String level) {
        content.requireLanguage(language);
        requireLevel(level);
        return vocabulary.findByLevel(language, level);
    }

    public List<Dto.VocabularyWord> lesson(String language, String level, int lessonNumber) {
        content.requireLanguage(language);
        requireLevel(level);
        requireLessonNumber(lessonNumber);
        return vocabulary.findByLesson(language, level, lessonNumber);
    }

    public List<Dto.VocabularyWord> adminLevel(String level) {
        requireLevel(level);
        return vocabulary.findByLevel("ja", level);
    }

    public List<Dto.VocabularyWord> adminLesson(String level, int lessonNumber) {
        requireLevel(level);
        requireLessonNumber(lessonNumber);
        return vocabulary.findByLesson("ja", level, lessonNumber);
    }

    public Optional<Dto.VocabularyWord> create(Dto.VocabularyRequest request) {
        requireLevel(request.level());
        requireLessonNumber(request.lessonNumber());
        return vocabulary.create(request);
    }

    public Optional<Dto.VocabularyWord> update(UUID id, Dto.VocabularyRequest request) {
        requireLevel(request.level());
        requireLessonNumber(request.lessonNumber());
        return vocabulary.update(id, request);
    }

    public boolean delete(UUID id) {
        return vocabulary.delete(id);
    }

    private void requireLessonNumber(int lessonNumber) {
        if (lessonNumber < 1) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Số bài từ vựng phải lớn hơn 0");
        }
    }

    private void requireLevel(String level) {
        if (level == null || !level.matches("N[1-5]")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cấp độ phải là N1, N2, N3, N4 hoặc N5");
        }
    }
}
