package com.lingo.service;

import com.lingo.dto.Dto;
import com.lingo.repo.ContentRepository;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ContentService {
    private final ContentRepository content;

    public ContentService(ContentRepository content) { this.content = content; }

    public List<Dto.Unit> units(String lang, UUID userId) {
        requireLanguage(lang);
        return content.units(lang, userId);
    }
    public List<Dto.Card> cards(String lang) {
        requireLanguage(lang);
        return content.cards(lang);
    }
    public List<Dto.Card> cards(String lang, String level) {
        requireLanguage(lang);
        if (!"ja".equals(lang) || level == null || !level.matches("N[1-5]")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cấp độ Kanji phải là N1, N2, N3, N4 hoặc N5");
        }
        return content.cards(lang, level);
    }
    public List<Dto.Lesson> lessons(String lang) {
        requireLanguage(lang);
        return content.lessons(lang);
    }
    public Dto.Lesson lesson(String lang, UUID lessonId) {
        requireLanguage(lang);
        return content.lesson(lang, lessonId).orElseThrow(() -> new ContentNotFoundException("Không tìm thấy bài học"));
    }
    public List<Dto.Question> quiz(String lang, UUID lessonId) {
        requireLanguage(lang);
        return content.quiz(lang, lessonId);
    }
    public void requireLanguage(String lang) {
        if (!content.languageExists(lang)) throw new ContentNotFoundException("Không có ngôn ngữ: " + lang);
    }

    public static class ContentNotFoundException extends RuntimeException {
        public ContentNotFoundException(String message) { super(message); }
    }
}
