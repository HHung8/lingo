WITH seed AS (
  SELECT
    l.id AS language_id,
    jsonb_build_object('sections', jsonb_build_array(
      jsonb_build_object(
        'kind', 'multipleChoice',
        'title', 'Dạng 1 · Chọn đáp án đúng',
        'passage', '',
        'questions', jsonb_build_array(
          jsonb_build_object('prompt', 'わたし（　）学生です。', 'options', jsonb_build_array('の', 'は', 'も', 'か'), 'answerIndex', 1, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'は là trợ từ chỉ chủ đề của câu.'),
          jsonb_build_object('prompt', 'ミラーさんは会社員です（　）。', 'options', jsonb_build_array('は', 'の', 'か', 'も'), 'answerIndex', 2, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'か đứng cuối câu để tạo câu hỏi.'),
          jsonb_build_object('prompt', 'わたしは先生（　）ありません。', 'options', jsonb_build_array('じゃ', 'も', 'の', 'は'), 'answerIndex', 0, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'じゃありません là dạng phủ định lịch sự.'),
          jsonb_build_object('prompt', 'アンさん（　）ベトナム人です。わたしもベトナム人です。', 'options', jsonb_build_array('の', 'は', 'か', 'を'), 'answerIndex', 1, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'は giới thiệu chủ đề mới trong câu.'),
          jsonb_build_object('prompt', 'わたしはIMC（　）社員です。', 'options', jsonb_build_array('は', 'も', 'の', 'か'), 'answerIndex', 2, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'の nối hai danh từ, thể hiện quan hệ thuộc về.'),
          jsonb_build_object('prompt', 'あなたは学生です（　）。', 'options', jsonb_build_array('も', 'の', 'か', 'は'), 'answerIndex', 2, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'か đặt cuối câu hỏi xác nhận.'),
          jsonb_build_object('prompt', 'わたし（　）ベトナム人です。アンさんもベトナム人です。', 'options', jsonb_build_array('も', 'は', 'の', 'か'), 'answerIndex', 1, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'は giới thiệu chủ đề trước khi bổ sung thông tin về An.'),
          jsonb_build_object('prompt', 'ミラーさんは医者（　）ありません。', 'options', jsonb_build_array('では', 'も', 'の', 'か'), 'answerIndex', 0, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'ではありません là cách phủ định lịch sự, trang trọng hơn.')
        )
      ),
      jsonb_build_object(
        'kind', 'fillBlank',
        'title', 'Dạng 2 · Điền từ thích hợp',
        'passage', '',
        'questions', jsonb_build_array(
          jsonb_build_object('prompt', 'わたし（_____）フンです。', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'は', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', ''),
          jsonb_build_object('prompt', 'わたしは学生（_____）。', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'です', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', ''),
          jsonb_build_object('prompt', 'アンさん（_____）学生です。わたしも学生です。', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'も', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'も diễn đạt ý “cũng”.'),
          jsonb_build_object('prompt', 'わたしは日本人（_____）ありません。', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'じゃ', 'acceptedAnswers', jsonb_build_array('では'), 'tokens', jsonb_build_array(), 'explanation', 'Có thể dùng じゃありません hoặc ではありません.'),
          jsonb_build_object('prompt', 'ミラーさんは会社員です（_____）。', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'か', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', ''),
          jsonb_build_object('prompt', 'わたしはABC会社（_____）社員です。', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'の', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'の nối tên công ty với danh từ 社員.')
        )
      ),
      jsonb_build_object(
        'kind', 'sentenceOrder',
        'title', 'Dạng 3 · Sắp xếp câu',
        'passage', '',
        'questions', jsonb_build_array(
          jsonb_build_object('prompt', 'Sắp xếp các từ thành câu hoàn chỉnh.', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'わたしは学生です', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array('学生', 'わたし', 'です', 'は'), 'explanation', ''),
          jsonb_build_object('prompt', 'Sắp xếp các từ thành câu hoàn chỉnh.', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'ミラーさんは会社員です', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array('会社員', 'ミラーさん', 'は', 'です'), 'explanation', ''),
          jsonb_build_object('prompt', 'Sắp xếp các từ thành câu hoàn chỉnh.', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'アンさんもベトナム人です', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array('も', 'アンさん', 'ベトナム人', 'です'), 'explanation', ''),
          jsonb_build_object('prompt', 'Sắp xếp các từ thành câu hoàn chỉnh.', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'わたしはIMCの社員です', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array('の', 'わたし', 'IMC', 'は', '社員', 'です'), 'explanation', ''),
          jsonb_build_object('prompt', 'Sắp xếp các từ thành câu hoàn chỉnh.', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'あなたは学生ですか', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array('です', 'あなた', '学生', 'は', 'か'), 'explanation', ''),
          jsonb_build_object('prompt', 'Sắp xếp các từ thành câu hoàn chỉnh.', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'わたしは先生じゃありません', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array('じゃありません', '先生', 'わたし', 'は'), 'explanation', '')
        )
      ),
      jsonb_build_object(
        'kind', 'translation',
        'title', 'Dạng 4 · Dịch câu Việt sang Nhật',
        'passage', '',
        'questions', jsonb_build_array(
          jsonb_build_object('prompt', 'Tôi là người Việt Nam.', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'わたしはベトナム人です。', 'acceptedAnswers', jsonb_build_array('私はベトナム人です。'), 'tokens', jsonb_build_array(), 'explanation', ''),
          jsonb_build_object('prompt', 'Tôi không phải là giáo viên.', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'わたしは先生じゃありません。', 'acceptedAnswers', jsonb_build_array('私は先生じゃありません。', 'わたしは先生ではありません。', '私は先生ではありません。'), 'tokens', jsonb_build_array(), 'explanation', ''),
          jsonb_build_object('prompt', 'Bạn có phải là sinh viên không?', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'あなたは学生ですか。', 'acceptedAnswers', jsonb_build_array('あなたは学生ですか？'), 'tokens', jsonb_build_array(), 'explanation', ''),
          jsonb_build_object('prompt', 'An cũng là người Việt Nam.', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'アンさんもベトナム人です。', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', ''),
          jsonb_build_object('prompt', 'Tôi là nhân viên công ty IMC.', 'options', jsonb_build_array(), 'answerIndex', 0, 'answer', 'わたしはIMCの社員です。', 'acceptedAnswers', jsonb_build_array('私はIMCの社員です。'), 'tokens', jsonb_build_array(), 'explanation', '')
        )
      ),
      jsonb_build_object(
        'kind', 'reading',
        'title', 'Dạng 5 · Đọc hiểu',
        'passage', E'わたしの友達\n\nはじめまして。わたしはグエンです。ベトナム人です。学生です。\n\nわたしの友達はミラーさんです。ミラーさんはアメリカ人です。会社員です。\n\nアンさんもわたしの友達です。アンさんはベトナム人です。学生です。\n\nわたしたちは友達です。',
        'questions', jsonb_build_array(
          jsonb_build_object('prompt', 'グエンさんは何人ですか。', 'options', jsonb_build_array('アメリカ人', 'ベトナム人', '日本人'), 'answerIndex', 1, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'Đoạn văn nói グエンさんはベトナム人です。'),
          jsonb_build_object('prompt', 'グエンさんは学生ですか。', 'options', jsonb_build_array('はい、学生です。', 'いいえ、学生じゃありません。', '会社員です。'), 'answerIndex', 0, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'Đoạn văn giới thiệu グエンさん là 学生です。'),
          jsonb_build_object('prompt', 'ミラーさんは何人ですか。', 'options', jsonb_build_array('ベトナム人', '日本人', 'アメリカ人'), 'answerIndex', 2, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'Đoạn văn nói ミラーさんはアメリカ人です。'),
          jsonb_build_object('prompt', 'ミラーさんは学生ですか。', 'options', jsonb_build_array('はい、学生です。', 'いいえ、会社員です。', 'ベトナム人です。'), 'answerIndex', 1, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'ミラーさんは会社員です。'),
          jsonb_build_object('prompt', 'アンさんも友達ですか。', 'options', jsonb_build_array('はい、友達です。', 'いいえ、友達じゃありません。', 'わかりません。'), 'answerIndex', 0, 'answer', '', 'acceptedAnswers', jsonb_build_array(), 'tokens', jsonb_build_array(), 'explanation', 'Đoạn văn nói アンさんもわたしの友達です。')
        )
      )
    )) AS exercise_data
  FROM languages l
  WHERE l.code = 'ja'
)
UPDATE jlpt_content_lessons existing
SET exercise_data = seed.exercise_data
FROM seed
WHERE existing.language_id = seed.language_id
  AND existing.jlpt_level = 'N5'
  AND existing.category = 'exercises'
  AND existing.lesson_number = 1
  AND existing.exercise_data->'sections' = '[]'::jsonb;
