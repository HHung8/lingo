package com.lingo.controller;

import com.lingo.dto.Dto;
import com.lingo.service.ContentService;
import java.util.List;
import java.util.UUID;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** Nội dung học theo ngôn ngữ. Công khai; nếu có token thì chặng hiển thị theo tiến độ người dùng. */
@RestController
@RequestMapping("/api/{lang}")
public class ContentController {
    private final ContentService content;

    public ContentController(ContentService content) {
        this.content = content;
    }

    @GetMapping("/units")
    public List<Dto.Unit> units(@PathVariable String lang, @AuthenticationPrincipal UUID userId) {
        return content.units(lang, userId);
    }

    @GetMapping("/cards")
    public List<Dto.Card> cards(
            @PathVariable String lang,
            @RequestParam(required = false) String level) {
        return level == null ? content.cards(lang) : content.cards(lang, level);
    }

    @GetMapping("/lessons")
    public List<Dto.Lesson> lessons(@PathVariable String lang) {
        return content.lessons(lang);
    }

    @GetMapping("/lessons/{lessonId}")
    public Dto.Lesson lesson(@PathVariable String lang, @PathVariable UUID lessonId) {
        return content.lesson(lang, lessonId);
    }

    @GetMapping("/quiz")
    public List<Dto.Question> quiz(@PathVariable String lang, @RequestParam(required = false) UUID lesson) {
        return content.quiz(lang, lesson);
    }
}
