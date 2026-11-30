package com.lingo.controller;

import com.lingo.dto.Dto;
import com.lingo.service.ProgressService;
import jakarta.validation.Valid;
import java.util.Map;
import java.util.UUID;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/** Các endpoint cần đăng nhập: ghi nhận tiến độ học. */
@RestController
@RequestMapping("/api")
public class ProgressController {
    private final ProgressService progress;

    public ProgressController(ProgressService progress) {
        this.progress = progress;
    }

    @PostMapping("/me/languages/{lang}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void enroll(@AuthenticationPrincipal UUID userId, @PathVariable String lang) {
        execute(() -> progress.enroll(userId, lang));
    }

    @GetMapping("/me/summary")
    public Dto.Summary summary(@AuthenticationPrincipal UUID userId, @RequestParam String lang) {
        return call(() -> progress.summary(userId, lang));
    }

    @PostMapping("/me/study")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void study(@AuthenticationPrincipal UUID userId, @Valid @RequestBody Dto.StudyRequest req) {
        execute(() -> progress.logStudy(userId, req.lang(), req.minutes()));
    }

    @PostMapping("/quiz/attempts")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, UUID> attempt(@AuthenticationPrincipal UUID userId, @Valid @RequestBody Dto.AttemptRequest req) {
        try {
            return Map.of("id", progress.saveAttempt(userId, req.lessonId(), req.score(), req.total()));
        } catch (ProgressService.ProgressBadRequestException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, e.getMessage());
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Không có bài học này");
        }
    }

    @PostMapping("/cards/{cardId}/review")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void review(@AuthenticationPrincipal UUID userId, @PathVariable UUID cardId,
                       @RequestBody Dto.ReviewRequest req) {
        try {
            progress.reviewCard(userId, cardId, req.known());
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Không có thẻ này");
        }
    }

    private void execute(Runnable action) {
        try {
            action.run();
        } catch (ProgressService.ProgressNotFoundException e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, e.getMessage());
        }
    }

    private <T> T call(java.util.function.Supplier<T> action) {
        try {
            return action.get();
        } catch (ProgressService.ProgressNotFoundException e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, e.getMessage());
        }
    }
}
