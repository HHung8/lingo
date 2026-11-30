package com.lingo.controller;

import com.lingo.dto.Dto;
import com.lingo.service.VocabularyService;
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
@RequestMapping("/api/admin/vocabulary")
public class AdminVocabularyController {
    private final VocabularyService vocabulary;

    public AdminVocabularyController(VocabularyService vocabulary) {
        this.vocabulary = vocabulary;
    }

    @GetMapping
    public List<Dto.VocabularyWord> lesson(
            @RequestParam(defaultValue = "N5") String level,
            @RequestParam(required = false) Integer lesson) {
        return lesson == null
                ? vocabulary.adminLevel(level)
                : vocabulary.adminLesson(level, lesson);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Dto.VocabularyWord create(@Valid @RequestBody Dto.VocabularyRequest request) {
        return vocabulary.create(request)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy tiếng Nhật"));
    }

    @PutMapping("/{id}")
    public Dto.VocabularyWord update(
            @PathVariable UUID id,
            @Valid @RequestBody Dto.VocabularyRequest request) {
        return vocabulary.update(id, request)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy từ vựng"));
    }

    @DeleteMapping("/{id}")
    public Map<String, Boolean> delete(@PathVariable UUID id) {
        if (!vocabulary.delete(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy từ vựng");
        }
        return Map.of("deleted", true);
    }
}
