package com.lingo.controller;

import com.lingo.dto.Dto;
import com.lingo.service.TranslateService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api")
public class TranslateController {
    private final TranslateService translator;
    public TranslateController(TranslateService translator) {
        this.translator = translator;
    }
    @PostMapping("/translate")
    public Dto.TranslateResponse translate(@AuthenticationPrincipal UUID userId,
                                           @Valid @RequestBody Dto.TranslateRequest req) {
        return translator.translate(userId, req.text().trim(), req.direction());
    }
}
