package com.lingo.repo;

import com.lingo.dto.Dto;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
public class ContentRepository {
    private static final RowMapper<Dto.Card> CARD_MAPPER = (rs, n) -> new Dto.Card(
            rs.getObject("id", UUID.class),
            rs.getString("front"),
            rs.getString("meaning"),
            rs.getString("reading"),
            rs.getString("example"),
            rs.getString("translation"));

    private final JdbcClient db;

    public ContentRepository(JdbcClient db) {
        this.db = db;
    }

    public boolean languageExists(String code) {
        Long n = db.sql("SELECT count(*) FROM languages WHERE code = :c").param("c", code).query(Long.class).single();
        return n > 0;
    }

    /** Trạng thái chặng: lấy theo tiến độ người dùng; chưa có thì chặng đầu là NOW, còn lại LOCK. */
    public List<Dto.Unit> units(String lang, UUID userId) {
        return db.sql("""
                SELECT u.glyph AS j, u.title AS t, u.subtitle AS s,
                       COALESCE(p.status, CASE WHEN u.position = 1 THEN 'NOW' ELSE 'LOCK' END) AS st,
                       p.percent AS pct
                FROM units u
                JOIN languages l ON l.id = u.language_id
                LEFT JOIN user_unit_progress p ON p.unit_id = u.id AND p.user_id = :uid
                WHERE l.code = :lang
                ORDER BY u.position
                """)
                .param("lang", lang)
                .param("uid", userId == null ? new UUID(0, 0) : userId)
                .query((rs, n) -> {
                    int pct = rs.getInt("pct");
                    Integer p = rs.wasNull() ? null : pct;
                    return new Dto.Unit(rs.getString("j"), rs.getString("t"), rs.getString("s"),
                            rs.getString("st").toLowerCase(), p);
                })
                .list();
    }

    public List<Dto.Card> cards(String lang) {
        return db.sql("""
                SELECT c.id, c.front, c.meaning, c.reading, c.example, c.translation
                FROM cards c JOIN languages l ON l.id = c.language_id
                WHERE l.code = :lang
                ORDER BY c.position
                """)
                .param("lang", lang)
                .query(CARD_MAPPER)
                .list();
    }

    public List<Dto.Card> cards(String lang, String level) {
        return db.sql("""
                SELECT c.id, c.front, c.meaning, c.reading, c.example, c.translation
                FROM cards c JOIN languages l ON l.id = c.language_id
                WHERE l.code = :lang AND c.jlpt_level = :level
                ORDER BY c.position
                """)
                .param("lang", lang)
                .param("level", level)
                .query(CARD_MAPPER)
                .list();
    }

    public List<Dto.Lesson> lessons(String lang) {
        return db.sql("""
                SELECT ls.id, ls.title, u.title AS unit, ls.content
                FROM lessons ls JOIN units u ON u.id = ls.unit_id JOIN languages l ON l.id = u.language_id
                WHERE l.code = :lang
                ORDER BY u.position, ls.position
                """)
                .param("lang", lang)
                .query((rs, n) -> new Dto.Lesson(rs.getObject("id", UUID.class), rs.getString("title"), rs.getString("unit"),
                        rs.getString("content")))
                .list();
    }

    public Optional<Dto.Lesson> lesson(String lang, UUID lessonId) {
        return db.sql("""
                SELECT ls.id, ls.title, u.title AS unit, ls.content
                FROM lessons ls JOIN units u ON u.id = ls.unit_id JOIN languages l ON l.id = u.language_id
                WHERE l.code = :lang AND ls.id = :id
                """)
                .param("lang", lang).param("id", lessonId)
                .query((rs, n) -> new Dto.Lesson(rs.getObject("id", UUID.class), rs.getString("title"), rs.getString("unit"),
                        rs.getString("content")))
                .optional();
    }

    public List<Dto.AdminUnit> adminUnits(String lang) {
        return db.sql("""
                SELECT u.id, u.title, l.code AS language
                FROM units u JOIN languages l ON l.id = u.language_id
                WHERE l.code = :lang
                ORDER BY u.position
                """)
                .param("lang", lang)
                .query((rs, n) -> new Dto.AdminUnit(rs.getObject("id", UUID.class), rs.getString("title"), rs.getString("language")))
                .list();
    }

    public List<Dto.AdminLesson> adminLessons(String lang) {
        return db.sql("""
                SELECT ls.id, ls.unit_id, ls.title, u.title AS unit, l.code AS language, ls.content
                FROM lessons ls JOIN units u ON u.id = ls.unit_id JOIN languages l ON l.id = u.language_id
                WHERE l.code = :lang
                ORDER BY u.position, ls.position
                """)
                .param("lang", lang)
                .query((rs, n) -> new Dto.AdminLesson(rs.getObject("id", UUID.class), rs.getObject("unit_id", UUID.class),
                        rs.getString("title"), rs.getString("unit"), rs.getString("language"),
                        rs.getString("content")))
                .list();
    }

    @Transactional
    public Optional<Dto.AdminLesson> createLesson(UUID requestedUnitId, String title, String content) {
        Optional<UUID> unitId = db.sql("SELECT id FROM units WHERE id = :id FOR UPDATE")
                .param("id", requestedUnitId)
                .query(UUID.class)
                .optional();
        if (unitId.isEmpty()) return Optional.empty();

        int position = db.sql("SELECT COALESCE(MAX(position), 0) + 1 FROM lessons WHERE unit_id = :id")
                .param("id", unitId.get())
                .query(Integer.class)
                .single();
        UUID id = db.sql("""
                INSERT INTO lessons(unit_id, position, title, content)
                VALUES (:unitId, :position, :title, :content)
                RETURNING id
                """)
                .param("unitId", unitId.get())
                .param("position", position)
                .param("title", title)
                .param("content", content)
                .query(UUID.class)
                .single();
        return adminLesson(id);
    }

    public Optional<Dto.AdminLesson> updateLesson(UUID id, String title, String content) {
        int updated = db.sql("UPDATE lessons SET title = :title, content = :content WHERE id = :id")
                .param("title", title)
                .param("content", content)
                .param("id", id)
                .update();
        return updated == 0 ? Optional.empty() : adminLesson(id);
    }

    private Optional<Dto.AdminLesson> adminLesson(UUID id) {
        return db.sql("""
                SELECT ls.id, ls.unit_id, ls.title, u.title AS unit, l.code AS language, ls.content
                FROM lessons ls JOIN units u ON u.id = ls.unit_id JOIN languages l ON l.id = u.language_id
                WHERE ls.id = :id
                """)
                .param("id", id)
                .query((rs, n) -> new Dto.AdminLesson(rs.getObject("id", UUID.class), rs.getObject("unit_id", UUID.class),
                        rs.getString("title"), rs.getString("unit"), rs.getString("language"),
                        rs.getString("content")))
                .optional();
    }

    private record QRow(UUID id, String prompt, String explanation) {}
    private record Opt(String text, boolean correct) {}

    /** Câu hỏi của một ngôn ngữ; nếu có lessonId thì chỉ lấy bài đó. */
    public List<Dto.Question> quiz(String lang, UUID lessonId) {
        List<QRow> rows = db.sql("""
                SELECT q.id, q.prompt, q.explanation
                FROM questions q
                JOIN lessons ls ON ls.id = q.lesson_id
                JOIN units u ON u.id = ls.unit_id
                JOIN languages l ON l.id = u.language_id
                WHERE l.code = :lang AND (:lesson = :noLesson OR ls.id = :lesson)
                ORDER BY u.position, ls.position, q.position
                """)
                .param("lang", lang)
                .param("lesson", lessonId == null ? new UUID(0, 0) : lessonId)
                .param("noLesson", new UUID(0, 0))
                .query((rs, n) -> new QRow(rs.getObject("id", UUID.class), rs.getString("prompt"), rs.getString("explanation")))
                .list();

        List<Dto.Question> out = new ArrayList<>();
        for (QRow r : rows) {
            List<Opt> opts = db.sql("SELECT text, is_correct FROM question_options WHERE question_id = :q ORDER BY position")
                    .param("q", r.id())
                    .query((rs, n) -> new Opt(rs.getString("text"), rs.getBoolean("is_correct")))
                    .list();
            List<String> texts = new ArrayList<>();
            int correct = 0;
            for (int i = 0; i < opts.size(); i++) {
                texts.add(opts.get(i).text());
                if (opts.get(i).correct()) correct = i;
            }
            out.add(new Dto.Question(r.prompt(), texts, correct, r.explanation()));
        }
        return out;
    }
}
