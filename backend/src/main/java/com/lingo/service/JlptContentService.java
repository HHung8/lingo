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
