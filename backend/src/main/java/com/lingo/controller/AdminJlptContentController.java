package com.lingo.controller;

import com.lingo.dto.Dto;
import com.lingo.service.JlptContentService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/admin/jlpt-content")
public class AdminJlptContentController {
    private final JlptContentService content;

    public AdminJlptContentController(JlptContentService content) {
        this.content = content;
    }

    @GetMapping
    public List<Dto.JlptContentSummary> lessons(@RequestParam String category) {
        return content.lessonSummaries("ja", "N5", category);
    }

    @GetMapping("/{id}")
    public Dto.JlptContentLesson lesson(@PathVariable UUID id) {
        return content.lesson("ja", id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy bài học"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Dto.JlptContentLesson create(@Valid @RequestBody Dto.JlptContentRequest request) {
        return content.create(request);
    }

    @PutMapping("/{id}")
    public Dto.JlptContentLesson update(
            @PathVariable UUID id,
            @Valid @RequestBody Dto.JlptContentRequest request) {
        return content.update(id, request)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy bài học"));
    }

    @DeleteMapping("/{id}")
    public Map<String, Boolean> delete(@PathVariable UUID id) {
        if (!content.delete(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy bài học");
        }
        return Map.of("deleted", true);
    }
}
