
import type { ExerciseQuestion, ExerciseSection, JlptContentLesson } from "../../../../types";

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
  return { kind, title, questions, passage };
}

const readingPassage = `わたしの友達

わたしの友達の田中さんは毎日忙しいです。
朝、音楽を聞きながら朝ご飯を食べています。
そして、電車の中で新聞を読みながら会社へ行きます。

田中さんは料理が上手です。
料理が好きだし、いろいろな料理を知っているし、とてもおもしろい人です。

日曜日はよく友達とテニスをしています。
田中さんは元気だし、親切だし、みんなに人気があります。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("音楽を聞き（　）、勉強します。", {
      options: ["ながら", "たり", "ので", "ても"],
      answerIndex: 0,
      explanation: "Vます bỏ ます + ながら: vừa nghe nhạc vừa học.",
    }),
    question("ご飯を食べ（　）、テレビを見ます。", {
      options: ["ながら", "し", "ので", "ても"],
      answerIndex: 0,
      explanation: "食べます → 食べながら: vừa ăn vừa xem tivi.",
    }),
    question("田中さんは歌も上手だ（　）、ダンスも上手です。", {
      options: ["ながら", "し", "ても", "ので"],
      answerIndex: 1,
      explanation: "～し、～し: liệt kê nhiều lý do hoặc đặc điểm.",
    }),
    question("この店は安い（　）、おいしいです。", {
      options: ["ながら", "し", "ので", "ても"],
      answerIndex: 1,
      explanation: "安いし、おいしいです: vừa rẻ vừa ngon.",
    }),
    question("毎朝ジョギングを（　）。", {
      options: ["しています", "しながら", "しますながら", "してから"],
      answerIndex: 0,
      explanation: "～ています có thể diễn tả thói quen lặp lại thường xuyên.",
    }),
    question("父は新聞を読み（　）、コーヒーを飲みます。", {
      options: ["ながら", "し", "ので", "たり"],
      answerIndex: 0,
      explanation: "読みます → 読みながら: vừa đọc vừa uống.",
    }),
    question("この町は静かだ（　）、きれいです。", {
      options: ["ながら", "し", "ても", "から"],
      answerIndex: 1,
      explanation: "Tính từ な + だし: 静かだし.",
    }),
    question("このレストランは料理が（　）、サービスもいいです。", {
      options: ["おいしいし", "おいしくながら", "おいしいながら", "おいしくてし"],
      answerIndex: 0,
      explanation: "Tính từ い + し: おいしいし.",
    }),
    question("わたしは働き（　）、大学で勉強しています。", {
      options: ["し", "ながら", "ても", "ので"],
      answerIndex: 1,
      explanation: "働きながら勉強しています: vừa làm việc vừa học đại học.",
    }),
    question("「ながら」はどんな意味ですか。", {
      options: [
        "Sau khi làm",
        "Trước khi làm",
        "Vừa làm việc này vừa làm việc khác",
        "Nếu làm",
      ],
      answerIndex: 2,
      explanation: "～ながら diễn tả hai hành động được thực hiện đồng thời bởi cùng một chủ thể.",
    }),
  ]),

  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("音楽を聞き（_____）、料理します。", {
      answer: "ながら",
      explanation: "聞きます → 聞きながら.",
    }),
    question("テレビを見（_____）、ご飯を食べます。", {
      answer: "ながら",
      explanation: "見ます → 見ながら.",
    }),
    question("わたしは毎日日本語を勉強（_____）。", {
      answer: "しています",
      explanation: "～ています diễn tả hành động lặp lại hằng ngày.",
    }),
    question("この店は安い（_____）、おいしいです。", {
      answer: "し",
      explanation: "～し、～し dùng để liệt kê đặc điểm hoặc lý do.",
    }),
    question("田中さんは親切だ（_____）、おもしろいです。", {
      answer: "し",
      explanation: "Tính từ な + だし: 親切だし.",
    }),
    question("彼は歌も上手だ（_____）、ダンスも上手です。", {
      answer: "し",
      explanation: "Liệt kê hai đặc điểm: hát giỏi và nhảy giỏi.",
    }),
    question("働き（_____）、日本語を勉強しています。", {
      answer: "ながら",
      explanation: "働きます → 働きながら.",
    }),
    question("日曜日は友達とテニスを（_____）。", {
      answer: "しています",
      explanation: "～ています diễn tả hoạt động thường xuyên vào chủ nhật.",
    }),
  ]),

  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "音楽を聞きながら勉強します",
      tokens: ["勉強します", "音楽", "ながら", "聞き", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "テレビを見ながらご飯を食べます",
      tokens: ["食べます", "テレビ", "ながら", "ご飯", "見", "を", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "働きながら大学で勉強しています",
      tokens: ["大学で", "働き", "勉強しています", "ながら"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "この店は安いしおいしいです",
      tokens: ["おいしいです", "この店", "安い", "し", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "田中さんは親切だしおもしろいです",
      tokens: ["おもしろいです", "田中さん", "親切", "し", "は", "だ"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "毎朝ジョギングをしています",
      tokens: ["しています", "毎朝", "ジョギング", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "新聞を読みながらコーヒーを飲みます",
      tokens: ["飲みます", "新聞", "ながら", "コーヒー", "読み", "を", "を"],
    }),
  ]),

  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi vừa nghe nhạc vừa học bài.", {
      answer: "音楽を聞きながら勉強します。",
      acceptedAnswers: [
        "音楽を聞きながら勉強します",
        "音楽を聞きながら勉強しています。",
      ],
    }),
    question("Tôi vừa ăn cơm vừa xem tivi.", {
      answer: "テレビを見ながらご飯を食べます。",
      acceptedAnswers: [
        "テレビを見ながらご飯を食べます",
        "ご飯を食べながらテレビを見ます。",
      ],
    }),
    question("Tôi vừa làm việc vừa học tiếng Nhật.", {
      answer: "働きながら日本語を勉強しています。",
      acceptedAnswers: [
        "働きながら日本語を勉強しています",
        "働きながら日本語を勉強します。",
      ],
    }),
    question("Quán ăn này vừa rẻ vừa ngon.", {
      answer: "このレストランは安いし、おいしいです。",
      acceptedAnswers: [
        "このレストランは安いしおいしいです。",
        "この店は安いし、おいしいです。",
      ],
    }),
    question("Anh Tanaka vừa tốt bụng vừa thú vị.", {
      answer: "田中さんは親切だし、おもしろいです。",
      acceptedAnswers: [
        "田中さんは親切だしおもしろいです。",
      ],
    }),
    question("Mỗi ngày tôi đều học tiếng Nhật.", {
      answer: "毎日日本語を勉強しています。",
      acceptedAnswers: [
        "毎日日本語を勉強しています",
        "わたしは毎日日本語を勉強しています。",
      ],
    }),
    question("Bố tôi vừa đọc báo vừa uống cà phê.", {
      answer: "父は新聞を読みながらコーヒーを飲みます。",
      acceptedAnswers: [
        "父は新聞を読みながらコーヒーを飲みます",
      ],
    }),
  ]),

  section("reading", "Dạng 5 · Đọc hiểu", [
    question("田中さんは朝、何をしながら朝ご飯を食べていますか。", {
      options: [
        "テレビを見ながら",
        "新聞を読みながら",
        "音楽を聞きながら",
        "本を読みながら",
      ],
      answerIndex: 2,
      explanation: "Đoạn văn nói: 音楽を聞きながら朝ご飯を食べています。",
    }),
    question("田中さんは電車の中で何をしていますか。", {
      options: [
        "新聞を読んでいます",
        "音楽を聞いています",
        "寝ています",
        "料理をしています",
      ],
      answerIndex: 0,
      explanation: "電車の中で新聞を読みながら会社へ行きます。",
    }),
    question("田中さんは何が上手ですか。", {
      options: [
        "スポーツ",
        "料理",
        "歌",
        "ダンス",
      ],
      answerIndex: 1,
      explanation: "Đoạn văn nói: 田中さんは料理が上手です。",
    }),
    question("田中さんはどんな人ですか。", {
      options: [
        "忙しくて、冷たい人",
        "元気で、親切な人",
        "静かで、厳しい人",
        "弱くて、つまらない人",
      ],
      answerIndex: 1,
      explanation: "Đoạn văn nói 田中さんは元気だし、親切だし、とてもおもしろい人です。",
    }),
    question("田中さんは日曜日によく何をしていますか。", {
      options: [
        "友達とテニスをしています",
        "一人で勉強しています",
        "会社で働いています",
        "家で寝ています",
      ],
      answerIndex: 0,
      explanation: "日曜日はよく友達とテニスをしています。",
    }),
    question("「ながら」はどんな意味ですか。", {
      options: [
        "Vì vậy",
        "Mặc dù",
        "Vừa làm... vừa làm...",
        "Sau khi làm",
      ],
      answerIndex: 2,
      explanation: "ながら diễn tả hai hành động cùng xảy ra.",
    }),
    question("「し」は trong bài dùng để làm gì?", {
      options: [
        "Liệt kê nhiều lý do hoặc đặc điểm",
        "Diễn tả quá khứ",
        "Diễn tả khả năng",
        "Diễn tả sự cấm đoán",
      ],
      answerIndex: 0,
      explanation: "～し、～し dùng để nêu nhiều lý do hoặc đặc điểm của một người, sự vật.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "28",
  level: "N5",
  category: "exercises",
  lessonNumber: 28,
  title: "Ngữ pháp bài 28 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;
