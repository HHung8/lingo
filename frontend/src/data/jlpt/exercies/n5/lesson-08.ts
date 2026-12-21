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

const readingPassage = `わたしの町

わたしの町は小さいですが、きれいな町です。

春は桜がとてもきれいです。桜は有名です。

町の食べ物はあまり高くないです。そして、おいしいです。

町はあまりにぎやかじゃありません。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("京都はきれい（　）町です。", {
      options: ["な", "い", "の", "で"],
      answerIndex: 0,
      explanation: "Tính từ な đứng trước danh từ thì giữ な (きれいな町).",
    }),
    question("この本は高（　）です。（không đắt）", {
      options: ["じゃない", "ない", "くない", "ではない"],
      answerIndex: 2,
      explanation: "Phủ định của tính từ い: bỏ い thêm くないです (高くないです).",
    }),
    question("この町は静か（　）。（không yên tĩnh）", {
      options: ["くないです", "じゃありません", "なくないです", "ないです"],
      answerIndex: 1,
      explanation: "Phủ định của tính từ な dùng じゃありません (hoặc ではありません).",
    }),
    question("A：日本の生活は（　）ですか。B：おもしろいです。", {
      options: ["どう", "どこ", "いくら", "だれ"],
      answerIndex: 0,
      explanation: "どうですか dùng để hỏi cảm nhận, đánh giá về một việc.",
    }),
    question("東京はにぎやか（　）、京都は静かです。", {
      options: ["です", "でも", "ですが", "ですね"],
      answerIndex: 2,
      explanation: "が nối hai vế câu có ý đối lập (“tuy ～ nhưng ～”).",
    }),
    question("この料理は（　）おいしくないです。", {
      options: ["とても", "あまり", "よく", "もう"],
      answerIndex: 1,
      explanation: "あまり luôn đi với phủ định, nghĩa là “không ～ lắm”.",
    }),
    question("A：ミラーさんは（　）人ですか。B：親切な人です。", {
      options: ["どう", "どの", "どんな", "どこ"],
      answerIndex: 2,
      explanation: "どんな + danh từ dùng để hỏi tính chất, đặc điểm.",
    }),
    question("「大きい」の反対の言葉はどれですか。", {
      options: ["新しい", "小さい", "古い", "低い"],
      answerIndex: 1,
      explanation: "大きい (to) ↔ 小さい (nhỏ).",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("富士山は有名（_____）山です。", {
      answer: "な",
      explanation: "有名 là tính từ な, đứng trước danh từ thì thêm な.",
    }),
    question("この靴は高（_____）ないです。", {
      answer: "く",
      explanation: "高いです → 高くないです。",
    }),
    question("A：日本の生活はどうです（_____）。B：楽しいです。", {
      answer: "か",
    }),
    question("ここは静か（_____）ありません。", {
      answer: "じゃ",
      acceptedAnswers: ["では"],
      explanation: "Có thể dùng じゃありません hoặc ではありません。",
    }),
    question("この料理は（_____）おいしくないです。", {
      answer: "あまり",
    }),
    question("A：（_____）人ですか。B：親切な人です。", {
      answer: "どんな",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "桜はきれいです",
      tokens: ["です", "桜", "きれい", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "この本は高くないです",
      tokens: ["ないです", "高く", "この", "本", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "京都は静かな町です",
      tokens: ["町", "静かな", "です", "京都", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ミラーさんはとても親切な人です",
      tokens: ["とても", "親切な", "人", "です", "ミラーさん", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "この料理はあまりおいしくないです",
      tokens: ["おいしくないです", "あまり", "この", "料理", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日本の生活はどうですか",
      tokens: ["どう", "ですか", "日本", "の", "生活", "は"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Hoa anh đào rất đẹp.", {
      answer: "桜はとてもきれいです。",
      acceptedAnswers: ["さくらはとてもきれいです。"],
    }),
    question("Quyển sách này không đắt.", {
      answer: "この本は高くないです。",
      acceptedAnswers: ["この本は高くありません。"],
    }),
    question("Kyoto là thành phố yên tĩnh.", {
      answer: "京都は静かな町です。",
      acceptedAnswers: ["京都は静かなまちです。"],
    }),
    question("Món này không ngon lắm.", {
      answer: "この料理はあまりおいしくないです。",
      acceptedAnswers: ["この料理はあまりおいしくありません。"],
    }),
    question("Cuộc sống ở Nhật thế nào?", {
      answer: "日本の生活はどうですか。",
      acceptedAnswers: ["日本の生活はどうですか？"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("わたしの町はどんな町ですか。", {
      options: ["大きい町", "小さいですが、きれいな町", "にぎやかな町"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 小さいですが、きれいな町です。",
    }),
    question("春は何がきれいですか。", {
      options: ["桜", "山", "食べ物"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 春は桜がとてもきれいです。",
    }),
    question("町の食べ物はどうですか。", {
      options: [
        "高いです。そして、おいしくないです。",
        "高くないです。そして、おいしいです。",
        "高いです。そして、おいしいです。",
      ],
      answerIndex: 1,
      explanation: "Đoạn văn nói あまり高くないです。そして、おいしいです。",
    }),
    question("町はにぎやかですか。", {
      options: ["はい、とてもにぎやかです。", "いいえ、あまりにぎやかじゃありません。", "わかりません。"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 町はあまりにぎやかじゃありません。",
    }),
    question("有名なものは何ですか。", {
      options: ["寺", "山", "桜"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 桜は有名です。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "8",
  level: "N5",
  category: "exercises",
  lessonNumber: 8,
  title: "Ngữ pháp bài 8 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;