package com.lingo.service;

import com.lingo.dto.Dto;
import com.lingo.repo.ContentRepository;
import com.lingo.repo.ProgressRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;

/** Xử lý quy tắc nghiệp vụ liên quan đến tiến độ học. */
@Service
public class ProgressService {
    private final ProgressRepository progress;
    private final ContentRepository content;

    public ProgressService(ProgressRepository progress, ContentRepository content) {
        this.progress = progress;
        this.content = content;
    }

    public void requireLanguage(String lang) {
        if (!content.languageExists(lang)) {
            throw new ProgressNotFoundException("Không có ngôn ngữ: " + lang);
        }
    }

    public void enroll(UUID userId, String lang) {
        requireLanguage(lang);
        progress.enroll(userId, lang);
    }

    public Dto.Summary summary(UUID userId, String lang) {
        requireLanguage(lang);
        List<LocalDate> days = progress.studyDays(userId, lang);
        LocalDate today = LocalDate.now();
        int streak = 0;
        if (!days.isEmpty() && !days.get(0).isBefore(today.minusDays(1))) {
            LocalDate expected = days.get(0);
            for (LocalDate day : days) {
                if (!day.equals(expected)) break;
                streak++;
                expected = expected.minusDays(1);
            }
        }
        return new Dto.Summary(streak, progress.todayMinutes(userId, lang),
                progress.dailyGoal(userId, lang).orElse(20));
    }

    public void logStudy(UUID userId, String lang, int minutes) {
        requireLanguage(lang);
        progress.logStudy(userId, lang, minutes);
    }

    public UUID saveAttempt(UUID userId, UUID lessonId, int score, int total) {
        if (score > total) throw new ProgressBadRequestException("Điểm không được lớn hơn tổng số câu");
        return progress.saveAttempt(userId, lessonId, score, total);
    }

    /** SM-2 rút gọn: nhớ thì giãn khoảng ôn, quên thì quay về đầu. */
    public void reviewCard(UUID userId, UUID cardId, boolean known) {
        ProgressRepository.CardProgress current = progress.cardProgress(userId, cardId)
                .orElse(new ProgressRepository.CardProgress(0, 2.5, 0));
        int repetitions;
        int interval;
        double ease;
        if (known) {
            repetitions = current.repetitions() + 1;
            interval = repetitions == 1 ? 1 : repetitions == 2 ? 3
                    : (int) Math.round(Math.max(1, current.intervalDays()) * current.ease());
            ease = Math.min(2.8, current.ease() + 0.05);
        } else {
            repetitions = 0;
            interval = 0;
            ease = Math.max(1.3, current.ease() - 0.2);
        }
        progress.saveCardProgress(userId, cardId,
                new ProgressRepository.CardProgress(repetitions, ease, interval));
    }

    public static class ProgressNotFoundException extends RuntimeException {
        public ProgressNotFoundException(String message) { super(message); }
    }

    public static class ProgressBadRequestException extends RuntimeException {
        public ProgressBadRequestException(String message) { super(message); }
    }
}
