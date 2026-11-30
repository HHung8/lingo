package com.lingo.controller;

import com.lingo.dto.Dto;
import com.lingo.service.AdminContentService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminContentController {
    private final AdminContentService content;

    public AdminContentController(AdminContentService content) {
        this.content = content;
    }

    @GetMapping("/units")
    public List<Dto.AdminUnit> units(@RequestParam String lang) {
        return content.units(lang);
    }

    @GetMapping("/lessons")
    public List<Dto.AdminLesson> lessons(@RequestParam String lang) {
        return content.lessons(lang);
    }

    @PostMapping("/lessons")
    public Dto.AdminLesson createLesson(@Valid @RequestBody Dto.CreateLessonRequest request) {
        return content.createLesson(request);
    }

    @PutMapping("/lessons/{lessonId}")
    public Dto.AdminLesson updateLesson(
            @PathVariable UUID lessonId,
            @Valid @RequestBody Dto.UpdateLessonRequest request) {
        return content.updateLesson(lessonId, request);
    }
}
