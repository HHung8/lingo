package com.lingo.controller;

import com.lingo.dto.Dto;
import com.lingo.service.VocabularyService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/{lang}/vocabulary")
public class VocabularyController {
    private final VocabularyService vocabulary;

    public VocabularyController(VocabularyService vocabulary) {
        this.vocabulary = vocabulary;
    }

    @GetMapping
    public List<Dto.VocabularyWord> level(
            @PathVariable String lang,
            @RequestParam(defaultValue = "N5") String level,
            @RequestParam(required = false) Integer lesson) {
        return lesson == null
                ? vocabulary.level(lang, level)
                : vocabulary.lesson(lang, level, lesson);
    }
}
