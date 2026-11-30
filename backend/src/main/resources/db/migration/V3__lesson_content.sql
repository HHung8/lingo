ALTER TABLE lessons ADD COLUMN content TEXT NOT NULL DEFAULT '';

UPDATE lessons
SET content = $lesson$
Các câu chào thường gặp

おはようございます — Ohayō gozaimasu — Chào buổi sáng (lịch sự)
こんにちは — Konnichiwa — Xin chào, dùng vào ban ngày
こんばんは — Konbanwa — Chào buổi tối
はじめまして — Hajimemashite — Rất vui được gặp lần đầu
よろしくお願いします — Yoroshiku onegaishimasu — Rất mong được làm quen

Mẫu tự giới thiệu

はじめまして。
わたしは〇〇です。
ベトナムから来ました。
どうぞよろしくお願いします。

Hội thoại

リン: はじめまして。リンです。ベトナムから来ました。
田中: はじめまして。田中です。どうぞよろしくお願いします。

Ghi nhớ: は trong câu わたしは là trợ từ chủ đề và được đọc là “wa”. です làm câu lịch sự hơn.
$lesson$
WHERE id = (
  SELECT ls.id
  FROM lessons ls
  JOIN units u ON u.id = ls.unit_id
  JOIN languages l ON l.id = u.language_id
  WHERE l.code = 'ja' AND ls.position = 1
  ORDER BY u.position
  LIMIT 1
);
