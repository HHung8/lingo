package com.lingo.repo;

import com.lingo.dto.Dto;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
public class ProgressRepository {
    public record CardProgress(int repetitions, double ease, int intervalDays) {}

    private final JdbcClient db;

    public ProgressRepository(JdbcClient db) {
        this.db = db;
    }

    public void enroll(UUID userId, String lang) {
        db.sql("""
                INSERT INTO user_languages(user_id, language_id)
                SELECT :u, id FROM languages WHERE code = :l
                ON CONFLICT DO NOTHING
                """).param("u", userId).param("l", lang).update();
    }

    public UUID saveAttempt(UUID userId, UUID lessonId, int score, int total) {
        return db.sql("INSERT INTO quiz_attempts(user_id, lesson_id, score, total) VALUES (:u, :ls, :s, :t) RETURNING id")
                .param("u", userId).param("ls", lessonId).param("s", score).param("t", total)
                .query(UUID.class).single();
    }

    /** SM-2 rút gọn: nhớ thì giãn khoảng ôn, quên thì quay về đầu. */
    public Optional<CardProgress> cardProgress(UUID userId, UUID cardId) {
        return db.sql("SELECT repetitions, ease, interval_days FROM user_card_progress WHERE user_id = :u AND card_id = :c")
                .param("u", userId).param("c", cardId)
                .query((rs, n) -> new CardProgress(rs.getInt("repetitions"), rs.getDouble("ease"), rs.getInt("interval_days")))
                .optional();
    }

    public void saveCardProgress(UUID userId, UUID cardId, CardProgress progress) {
        db.sql("""
                INSERT INTO user_card_progress(user_id, card_id, repetitions, ease, interval_days, due_at, last_reviewed_at)
                VALUES (:u, :c, :rep, :ease, :iv, now() + (:iv * interval '1 day'), now())
                ON CONFLICT (user_id, card_id) DO UPDATE SET
                  repetitions = EXCLUDED.repetitions, ease = EXCLUDED.ease, interval_days = EXCLUDED.interval_days,
                  due_at = EXCLUDED.due_at, last_reviewed_at = EXCLUDED.last_reviewed_at
                """)
                .param("u", userId).param("c", cardId).param("rep", progress.repetitions())
                .param("ease", progress.ease()).param("iv", progress.intervalDays())
                .update();
    }

    public void logStudy(UUID userId, String lang, int minutes) {
        db.sql("INSERT INTO study_logs(user_id, language_id, minutes) SELECT :u, id, :m FROM languages WHERE code = :l")
                .param("u", userId).param("m", minutes).param("l", lang).update();
    }

    public List<LocalDate> studyDays(UUID userId, String lang) {
        return db.sql("""
                SELECT DISTINCT sl.studied_on AS d
                FROM study_logs sl JOIN languages l ON l.id = sl.language_id
                WHERE sl.user_id = :u AND l.code = :l
                ORDER BY d DESC LIMIT 400
                """)
                .param("u", userId).param("l", lang)
                .query((rs, n) -> rs.getObject("d", LocalDate.class)).list();
    }

    public int todayMinutes(UUID userId, String lang) {
        return db.sql("""
                SELECT COALESCE(SUM(sl.minutes), 0)
                FROM study_logs sl JOIN languages l ON l.id = sl.language_id
                WHERE sl.user_id = :u AND l.code = :l AND sl.studied_on = current_date
                """)
                .param("u", userId).param("l", lang).query(Long.class).single().intValue();
    }

    public Optional<Integer> dailyGoal(UUID userId, String lang) {
        return db.sql("""
                SELECT ul.daily_goal_minutes
                FROM user_languages ul JOIN languages l ON l.id = ul.language_id
                WHERE ul.user_id = :u AND l.code = :l
                """)
                .param("u", userId).param("l", lang).query(Integer.class).optional();
    }
}
