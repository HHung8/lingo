package com.lingo.service;

import com.lingo.dto.Dto;
import com.lingo.repo.ContentRepository;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;

@Service
public class AdminContentService {
    private final ContentRepository content;

    public AdminContentService(ContentRepository content) { this.content = content; }

    public List<Dto.AdminUnit> units(String lang) {
        requireLanguage(lang);
        return content.adminUnits(lang);
    }
    public List<Dto.AdminLesson> lessons(String lang) {
        requireLanguage(lang);
        return content.adminLessons(lang);
    }
    public Dto.AdminLesson createLesson(Dto.CreateLessonRequest request) {
        return content.createLesson(request.unitId(), request.title().trim(), request.content().trim())
                .orElseThrow(() -> new AdminContentNotFoundException("Không tìm thấy chặng học"));
    }
    public Dto.AdminLesson updateLesson(UUID id, Dto.UpdateLessonRequest request) {
        return content.updateLesson(id, request.title().trim(), request.content().trim())
                .orElseThrow(() -> new AdminContentNotFoundException("Không tìm thấy bài học"));
    }
    private void requireLanguage(String lang) {
        if (!content.languageExists(lang)) throw new AdminContentNotFoundException("Không có ngôn ngữ: " + lang);
    }

    public static class AdminContentNotFoundException extends RuntimeException {
        public AdminContentNotFoundException(String message) { super(message); }
    }
}
