
import type {
  ExerciseQuestion,
  ExerciseSection,
  JlptContentLesson,
} from "../../../../types";

function question(
  prompt: string,
  values: Partial<Omit<ExerciseQuestion, "prompt">> = {},
): ExerciseQuestion {
  return {
    prompt,
    options: [],
    answerIndex: 0,
    answer: "",
    acceptedAnswers: [],
    tokens: [],
    explanation: "",
    ...values,
  };
}

function section(
  kind: ExerciseSection["kind"],
  title: string,
  questions: ExerciseQuestion[],
  passage = "",
): ExerciseSection {
  return {
    kind,
    title,
    questions,
    passage,
  };
}

const readingPassage = `
来年、私は日本へ留学しようと思っています。
日本語の勉強を始めてから、もう二年になります。
まだ日本へ行ったことがありませんが、日本の大学で勉強するつもりです。

留学する前に、日本語能力試験を受ける予定です。
そのため、毎日図書館で勉強しています。
来月は日本語の試験がありますが、まだ申し込んでいません。

試験が終わったら、友達と旅行しようと思っています。
友達は「一緒に京都へ行こう」と言いました。
私は「いいですね。ぜひ行きましょう」と答えました。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("1. ちょっと疲れましたね。少し休み＿＿＿。", {
      options: ["ましょう", "よう", "つもりです", "予定です"],
      answerIndex: 1,
      answer: "よう",
      explanation:
        "Thể ý chí của 休みます là 休もう. 休もう: Hãy nghỉ một chút nhé.",
    }),
    question("2. 明日、友達と映画を見＿＿＿と思っています。", {
      options: ["る", "よう", "た", "て"],
      answerIndex: 1,
      answer: "よう",
      explanation:
        "V意向形 + と思っています: Đang dự định làm gì. 見ます → 見よう.",
    }),
    question("3. 来年、日本へ留学する＿＿＿です。", {
      options: ["よう", "予定", "て", "ながら"],
      answerIndex: 1,
      answer: "予定",
      explanation:
        "Động từ thể từ điển + 予定です: Có kế hoạch làm gì.",
    }),
    question("4. 私は来月から毎日運動する＿＿＿です。", {
      options: ["つもり", "よう", "て", "ながら"],
      answerIndex: 0,
      answer: "つもり",
      explanation:
        "Động từ thể từ điển + つもりです: Có ý định làm gì.",
    }),
    question("5. もう昼ご飯を食べましたか。いいえ、まだ食べ＿＿＿。", {
      options: ["ています", "てあります", "ていません", "ておきます"],
      answerIndex: 2,
      answer: "ていません",
      explanation:
        "まだ～ていません: Vẫn chưa làm gì.",
    }),
    question("6. 疲れましたね。早く帰り＿＿＿。", {
      options: ["よう", "ます", "る", "た"],
      answerIndex: 0,
      answer: "よう",
      explanation:
        "帰ります → 帰ろう. Thể ý chí dùng để thể hiện ý định hoặc đề nghị.",
    }),
    question("7. 夏休みに国へ帰る＿＿＿です。", {
      options: ["よう", "予定", "ながら", "こと"],
      answerIndex: 1,
      answer: "予定",
      explanation:
        "帰る予定です: Có kế hoạch về nước vào kỳ nghỉ hè.",
    }),
    question("8. 私は将来、日本で働こう＿＿＿います。", {
      options: ["と考えて", "と思って", "つもりで", "予定で"],
      answerIndex: 1,
      answer: "と思って",
      explanation:
        "V意向形 + と思っています: Đang có dự định làm gì.",
    }),
    question("9. まだ宿題を＿＿＿。", {
      options: ["しました", "していません", "します", "するつもり"],
      answerIndex: 1,
      answer: "していません",
      explanation:
        "まだ宿題をしていません: Vẫn chưa làm bài tập.",
    }),
    question("10. 週末、どこかへ遊びに行き＿＿＿か。", {
      options: ["ません", "ましょう", "よう", "つもり"],
      answerIndex: 2,
      answer: "よう",
      explanation:
        "遊びに行きます → 遊びに行こう. Dùng thể ý chí để rủ rê.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("1. 明日、早く起き＿＿＿。", {
      answer: "よう",
      acceptedAnswers: ["よう"],
      explanation: "起きます → 起きよう: Ngày mai tôi sẽ dậy sớm.",
    }),
    question("2. 来年、日本へ行こう＿＿＿います。", {
      answer: "と",
      acceptedAnswers: ["と"],
      explanation: "V意向形 + と思っています: Đang dự định đi Nhật.",
    }),
    question("3. 私は大学を卒業したら、会社に入る＿＿＿です。", {
      answer: "つもり",
      acceptedAnswers: ["つもり"],
      explanation: "Vる + つもりです: Có ý định vào công ty.",
    }),
    question("4. 来週、病院へ行く＿＿＿です。", {
      answer: "予定",
      acceptedAnswers: ["予定"],
      explanation: "Vる + 予定です: Có kế hoạch đi bệnh viện.",
    }),
    question("5. もう手紙を書きましたか。いいえ、まだ書い＿＿＿。", {
      answer: "ていません",
      acceptedAnswers: ["ていません"],
      explanation: "まだ～ていません: Vẫn chưa viết thư.",
    }),
    question("6. ちょっと休み＿＿＿。", {
      answer: "ましょう",
      acceptedAnswers: ["ましょう"],
      explanation: "休みましょう: Chúng ta hãy nghỉ một chút.",
    }),
    question("7. 今年は車を買わない＿＿＿です。", {
      answer: "つもり",
      acceptedAnswers: ["つもり"],
      explanation: "Vない + つもりです: Có ý định không mua ô tô.",
    }),
    question("8. みんなで一緒に帰ろう＿＿＿。", {
      answer: "と",
      acceptedAnswers: ["と"],
      explanation: "帰ろうと: Thể ý chí kết hợp với と để diễn tả dự định.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("1. Sắp xếp thành câu: Tôi dự định đi Nhật vào năm sau.", {
      tokens: ["来年", "日本へ", "行こう", "と", "思っています"],
      answer: "来年日本へ行こうと思っています。",
      explanation: "V意向形 + と思っています: Đang dự định làm gì.",
    }),
    question("2. Sắp xếp thành câu: Tôi có ý định học tiếng Nhật.", {
      tokens: ["日本語を", "勉強する", "つもり", "です", "私は"],
      answer: "私は日本語を勉強するつもりです。",
      explanation: "Vる + つもりです: Có ý định làm gì.",
    }),
    question("3. Sắp xếp thành câu: Ngày mai tôi có kế hoạch gặp bạn.", {
      tokens: ["明日", "友達に", "会う", "予定", "です"],
      answer: "明日友達に会う予定です。",
      explanation: "Vる + 予定です: Có kế hoạch làm gì.",
    }),
    question("4. Sắp xếp thành câu: Chúng ta hãy cùng đi ăn nhé.", {
      tokens: ["一緒に", "ご飯を", "食べに", "行こう"],
      answer: "一緒にご飯を食べに行こう。",
      explanation: "Thể ý chí dùng để rủ rê: Hãy cùng làm gì.",
    }),
    question("5. Sắp xếp thành câu: Tôi vẫn chưa đọc quyển sách đó.", {
      tokens: ["私は", "まだ", "その本を", "読んでいません"],
      answer: "私はまだその本を読んでいません。",
      explanation: "まだ～ていません: Vẫn chưa làm gì.",
    }),
    question("6. Sắp xếp thành câu: Tôi đang dự định mua máy tính mới.", {
      tokens: ["新しい", "パソコンを", "買おう", "と", "思っています"],
      answer: "新しいパソコンを買おうと思っています。",
      explanation: "買います → 買おう + と思っています.",
    }),
    question("7. Sắp xếp thành câu: Tuần sau tôi có kế hoạch đi Osaka.", {
      tokens: ["来週", "大阪へ", "行く", "予定", "です"],
      answer: "来週大阪へ行く予定です。",
      explanation: "Vる + 予定です: Dự kiến làm gì.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("1. Tôi dự định học tiếng Nhật mỗi ngày.", {
      answer: "毎日日本語を勉強しようと思っています。",
      acceptedAnswers: [
        "毎日日本語を勉強しようと思っています。",
        "毎日日本語を勉強するつもりです。",
      ],
      explanation: "勉強しようと思っています: Đang dự định học.",
    }),
    question("2. Chúng ta hãy cùng đi xem phim nhé.", {
      answer: "一緒に映画を見に行こう。",
      acceptedAnswers: [
        "一緒に映画を見に行こう。",
        "一緒に映画を見に行きましょう。",
      ],
      explanation: "行こう là thể ý chí của 行きます.",
    }),
    question("3. Tôi có ý định mua xe mới.", {
      answer: "新しい車を買うつもりです。",
      acceptedAnswers: ["新しい車を買うつもりです。"],
      explanation: "Vる + つもりです: Có ý định làm gì.",
    }),
    question("4. Tuần sau tôi có kế hoạch đi Tokyo.", {
      answer: "来週東京へ行く予定です。",
      acceptedAnswers: ["来週東京へ行く予定です。"],
      explanation: "Vる + 予定です: Có kế hoạch làm gì.",
    }),
    question("5. Tôi vẫn chưa ăn sáng.", {
      answer: "まだ朝ご飯を食べていません。",
      acceptedAnswers: ["まだ朝ご飯を食べていません。"],
      explanation: "まだ～ていません: Vẫn chưa làm gì.",
    }),
    question("6. Hôm nay chúng ta hãy về sớm nhé.", {
      answer: "今日は早く帰ろう。",
      acceptedAnswers: [
        "今日は早く帰ろう。",
        "今日は早く帰りましょう。",
      ],
      explanation: "帰ろう: Thể ý chí của 帰ります.",
    }),
    question("7. Tôi dự định cuối tuần này gặp bạn.", {
      answer: "今週末、友達に会おうと思っています。",
      acceptedAnswers: [
        "今週末、友達に会おうと思っています。",
        "今週末、友達に会うつもりです。",
      ],
      explanation: "会おうと思っています: Đang dự định gặp bạn.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("1. 筆者はいつ日本へ留学しようと思っていますか。", {
      options: [
        "今年",
        "来年",
        "来月",
        "再来年",
      ],
      answerIndex: 1,
      answer: "来年",
      explanation: "Tác giả dự định đi du học Nhật vào năm sau.",
    }),
    question("2. 日本語の勉強を始めてから、何年になりますか。", {
      options: [
        "一年",
        "三年",
        "二年",
        "四年",
      ],
      answerIndex: 2,
      answer: "二年",
      explanation: "Tác giả đã học tiếng Nhật được hai năm.",
    }),
    question("3. 筆者は日本で何をするつもりですか。", {
      options: [
        "会社で働きます",
        "大学で勉強します",
        "旅行します",
        "日本語を教えます",
      ],
      answerIndex: 1,
      answer: "大学で勉強します",
      explanation: "Tác giả có ý định học tại một trường đại học ở Nhật.",
    }),
    question("4. 留学する前に、何を受ける予定ですか。", {
      options: [
        "大学の試験",
        "日本語能力試験",
        "運転の試験",
        "会社の面接",
      ],
      answerIndex: 1,
      answer: "日本語能力試験",
      explanation: "Trước khi du học, tác giả dự định thi năng lực tiếng Nhật.",
    }),
    question("5. 筆者は毎日どこで勉強していますか。", {
      options: [
        "学校",
        "家",
        "図書館",
        "会社",
      ],
      answerIndex: 2,
      answer: "図書館",
      explanation: "Tác giả học mỗi ngày tại thư viện.",
    }),
    question("6. 筆者は来月の試験に申し込みましたか。", {
      options: [
        "はい、もう申し込みました",
        "いいえ、まだ申し込んでいません",
        "試験はありません",
        "友達が申し込みました",
      ],
      answerIndex: 1,
      answer: "いいえ、まだ申し込んでいません",
      explanation: "Tác giả vẫn chưa đăng ký kỳ thi tháng sau.",
    }),
    question("7. 試験が終わったら、何をしようと思っていますか。", {
      options: [
        "友達と旅行します",
        "日本へ留学します",
        "会社で働きます",
        "家で休みます",
      ],
      answerIndex: 0,
      answer: "友達と旅行します",
      explanation: "Sau khi kỳ thi kết thúc, tác giả dự định đi du lịch cùng bạn.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "31",
  level: "N5",
  category: "exercises",
  lessonNumber: 31,
  title: "Ngữ pháp bài 31 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
