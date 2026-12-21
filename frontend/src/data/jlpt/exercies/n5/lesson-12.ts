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

const readingPassage = `去年の夏休み

去年の夏休み、わたしは友達と京都へ行きました。

京都は暑かったです。でも、天気はよかったです。

お祭りがありました。人がとても多かったです。そして、とても楽しかったです。

食べ物の中で、わたしはおすしが一番好きでした。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("昨日は雨（　）。", {
      options: ["でした", "です", "じゃありません", "でしょう"],
      answerIndex: 0,
      explanation: "Quá khứ của danh từ: N + でした (昨日は雨でした).",
    }),
    question("昨日は天気がよ（　）です。", {
      options: ["い", "くない", "かった", "くなかった"],
      answerIndex: 2,
      explanation: "Quá khứ khẳng định của tính từ い: bỏ い thêm かったです (よかったです).",
    }),
    question("この本は高く（　）です。（đã không đắt）", {
      options: ["ない", "ありません", "でした", "なかった"],
      answerIndex: 3,
      explanation: "Quá khứ phủ định của tính từ い: ～くなかったです (高くなかったです).",
    }),
    question("京都は静か（　）。（đã yên tĩnh）", {
      options: ["かったです", "でした", "でしょう", "くないです"],
      answerIndex: 1,
      explanation: "Quá khứ của tính từ な: ～でした (静かでした).",
    }),
    question("昨日は暇（　）。（đã không rảnh）", {
      options: ["じゃありませんでした", "くありませんでした", "ではありませんです", "なかったでした"],
      answerIndex: 0,
      explanation: "Quá khứ phủ định của tính từ な: ～じゃありませんでした (hoặc ではありませんでした).",
    }),
    question("東京は大阪（　）人が多いです。", {
      options: ["より", "から", "まで", "だけ"],
      answerIndex: 0,
      explanation: "N1は N2より ～ nghĩa là “N1 ～ hơn N2”.",
    }),
    question("A：サッカーと野球とどちら（　）好きですか。B：サッカーのほうが好きです。", {
      options: ["を", "に", "が", "で"],
      answerIndex: 2,
      explanation: "Câu so sánh hai thứ: N1とN2とどちらが～ですか。",
    }),
    question("果物（　）何が一番好きですか。", {
      options: ["で", "から", "まで", "の中で"],
      answerIndex: 3,
      explanation: "～の中で ～が一番 dùng để chọn cái nhất trong một nhóm.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("昨日は雨（_____）。", {
      answer: "でした",
    }),
    question("昨日はとても暑（_____）です。", {
      answer: "かった",
    }),
    question("昨日は暇（_____）ありませんでした。", {
      answer: "じゃ",
      acceptedAnswers: ["では"],
      explanation: "Có thể dùng じゃありませんでした hoặc ではありませんでした。",
    }),
    question("東京は京都（_____）にぎやかです。", {
      answer: "より",
    }),
    question("A：サッカーと野球とどちら（_____）好きですか。", {
      answer: "が",
    }),
    question("果物（_____）何が一番好きですか。", {
      answer: "の中で",
      acceptedAnswers: ["のなかで"],
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "昨日は雨でした",
      tokens: ["でした", "昨日", "雨", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "昨日はとても暑かったです",
      tokens: ["暑かったです", "とても", "昨日", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "東京は大阪より大きいです",
      tokens: ["より", "大阪", "大きいです", "東京", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "夏は冬より暑いです",
      tokens: ["より", "冬", "暑いです", "夏", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "サッカーのほうが好きです",
      tokens: ["が", "サッカー", "好きです", "ほう", "の"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "果物の中で何が一番好きですか",
      tokens: ["の中で", "何", "果物", "が", "一番", "好きですか"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Hôm qua trời mưa.", {
      answer: "昨日は雨でした。",
      acceptedAnswers: ["きのうは雨でした。", "昨日雨でした。"],
    }),
    question("Hôm qua rất nóng.", {
      answer: "昨日はとても暑かったです。",
      acceptedAnswers: ["きのうはとても暑かったです。"],
    }),
    question("Tokyo lớn hơn Osaka.", {
      answer: "東京は大阪より大きいです。",
    }),
    question("Bóng đá và bóng chày, bạn thích cái nào hơn?", {
      answer: "サッカーと野球とどちらが好きですか。",
      acceptedAnswers: ["サッカーと野球とどちらが好きですか？"],
    }),
    question("Trong các loại trái cây, bạn thích gì nhất?", {
      answer: "果物の中で何が一番好きですか。",
      acceptedAnswers: [
        "果物の中で何が一番好きですか？",
        "果物で何が一番好きですか。",
        "果物で何が一番好きですか？",
      ],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("去年の夏休み、だれと京都へ行きましたか。", {
      options: ["一人", "家族", "友達"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 友達と京都へ行きました。",
    }),
    question("京都の天気はどうでしたか。", {
      options: ["よかったです", "雨でした", "寒かったです"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 天気はよかったです。",
    }),
    question("京都は暑かったですか。", {
      options: ["いいえ、寒かったです。", "はい、暑かったです。", "いいえ、暑くなかったです。"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 京都は暑かったです。",
    }),
    question("お祭りはどうでしたか。", {
      options: ["人が多かったです。そして、楽しかったです。", "人が少なかったです。", "静かでした。"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 人がとても多かったです。そして、とても楽しかったです。",
    }),
    question("食べ物の中で、何が一番好きでしたか。", {
      options: ["パン", "ごはん", "おすし"],
      answerIndex: 2,
      explanation: "Đoạn văn nói おすしが一番好きでした。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "12",
  level: "N5",
  category: "exercises",
  lessonNumber: 12,
  title: "Ngữ pháp bài 12 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;