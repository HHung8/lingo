package com.lingo.controller;

import com.lingo.dto.Dto;
import com.lingo.service.JlptContentService;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/{lang}/jlpt/lessons")
public class JlptContentController {
    private final JlptContentService content;

    public JlptContentController(JlptContentService content) {
        this.content = content;
    }

    @GetMapping
    public List<Dto.JlptContentSummary> lessons(
            @PathVariable String lang,
            @RequestParam(defaultValue = "N5") String level,
            @RequestParam String category) {
        return content.lessonSummaries(lang, level, category);
    }

    @GetMapping("/{id}")
    public Dto.JlptContentLesson lesson(@PathVariable String lang, @PathVariable UUID id) {
        return content.lesson(lang, id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy bài học"));
    }
}
