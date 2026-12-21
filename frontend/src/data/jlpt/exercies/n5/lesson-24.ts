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

const readingPassage = `わたしの誕生日

昨日はわたしの誕生日でした。田中さんは花をくれました。山田さんはケーキを作ってくれました。

わたしは母から新しいかばんをもらいました。そして、ミラーさんに日本語の本を貸してもらいました。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("わたしは田中さん（　）花をあげました。", {
      options: ["に", "が", "を", "で"],
      answerIndex: 0,
      explanation: "Người nhận đi với に: ～に Nをあげます (tặng cho ~).",
    }),
    question("田中さんはわたし（　）本をくれました。", {
      options: ["を", "に", "が", "で"],
      answerIndex: 1,
      explanation: "くれます: người khác cho mình, người nhận (mình) đi với に.",
    }),
    question("わたしは山田さん（　）時計をもらいました。", {
      options: ["を", "が", "に", "で"],
      answerIndex: 2,
      explanation: "～に Nをもらいます: nhận ~ từ ai (có thể dùng から).",
    }),
    question("友達がわたしに日本語を教え（　）くれました。", {
      options: ["て", "で", "た", "に"],
      answerIndex: 0,
      explanation: "Vてくれます: ai đó làm việc gì giúp mình.",
    }),
    question("わたしは友達に荷物を持っ（　）あげました。", {
      options: ["で", "て", "に", "を"],
      answerIndex: 1,
      explanation: "Vてあげます: mình làm việc gì giúp ai đó.",
    }),
    question("わたしは先生に日本語を教え（　）もらいました。", {
      options: ["て", "で", "た", "に"],
      answerIndex: 0,
      explanation: "Vてもらいます: được ai đó làm việc gì cho mình.",
    }),
    question("A：その時計はだれにもらいましたか。B：兄（　）もらいました。", {
      options: ["に", "を", "が", "へ"],
      answerIndex: 0,
      explanation: "Người cho đi với に (hoặc から) với もらいます.",
    }),
    question("「しょうかいします」はどんな意味ですか。", {
      options: ["Giới thiệu", "Giải thích", "Hướng dẫn", "Đưa đi"],
      answerIndex: 0,
      explanation: "紹介します nghĩa là “giới thiệu”.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("わたしは友達に花を（_____）。", {
      answer: "あげました",
      explanation: "Mình cho người khác: あげます.",
    }),
    question("友達がわたしに本を（_____）。", {
      answer: "くれました",
      explanation: "Người khác cho mình: くれます.",
    }),
    question("わたしは山田さん（_____）チョコレートをもらいました。", {
      answer: "に",
      acceptedAnswers: ["から"],
      explanation: "Người cho + に/から + もらいます.",
    }),
    question("田中さんは荷物を持っ（_____）くれました。", {
      answer: "て",
      explanation: "Vてくれます.",
    }),
    question("わたしは母に料理を作っ（_____）もらいました。", {
      answer: "て",
      explanation: "Vてもらいます.",
    }),
    question("友達に日本語を教え（_____）あげました。", {
      answer: "て",
      explanation: "Vてあげます.",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは田中さんに花をあげました",
      tokens: ["は", "わたし", "田中さん", "に", "花", "を", "あげました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "田中さんはわたしに本をくれました",
      tokens: ["は", "田中さん", "わたし", "に", "本", "を", "くれました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは山田さんに時計をもらいました",
      tokens: ["は", "わたし", "山田さん", "に", "時計", "を", "もらいました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "友達が荷物を持ってくれました",
      tokens: ["が", "友達", "荷物", "を", "持って", "くれました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは友達に日本語を教えてもらいました",
      tokens: ["は", "わたし", "友達", "に", "日本語", "を", "教えて", "もらいました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "母に料理を作ってあげました",
      tokens: ["に", "母", "料理", "を", "作って", "あげました"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi đã tặng hoa cho anh Tanaka.", {
      answer: "田中さんに花をあげました。",
      acceptedAnswers: ["わたしは田中さんに花をあげました。", "私は田中さんに花をあげました。"],
    }),
    question("Anh Tanaka đã cho tôi quyển sách.", {
      answer: "田中さんはわたしに本をくれました。",
      acceptedAnswers: ["田中さんは私に本をくれました。"],
    }),
    question("Tôi đã nhận chiếc đồng hồ từ anh Yamada.", {
      answer: "山田さんに時計をもらいました。",
      acceptedAnswers: [
        "山田さんから時計をもらいました。",
        "わたしは山田さんに時計をもらいました。",
        "私は山田さんに時計をもらいました。",
        "わたしは山田さんから時計をもらいました。",
        "私は山田さんから時計をもらいました。",
      ],
    }),
    question("Bạn đã mang hành lý giúp tôi.", {
      answer: "友達が荷物を持ってくれました。",
      acceptedAnswers: ["友達は荷物を持ってくれました。"],
    }),
    question("Tôi đã được bạn dạy tiếng Nhật cho.", {
      answer: "友達に日本語を教えてもらいました。",
      acceptedAnswers: ["わたしは友達に日本語を教えてもらいました。", "私は友達に日本語を教えてもらいました。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("昨日は何の日でしたか。", {
      options: ["誕生日", "お祭り", "休み"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 昨日はわたしの誕生日でした。",
    }),
    question("田中さんは何をくれましたか。", {
      options: ["花", "ケーキ", "かばん"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 田中さんは花をくれました。",
    }),
    question("だれがケーキを作ってくれましたか。", {
      options: ["母", "山田さん", "ミラーさん"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 山田さんはケーキを作ってくれました。",
    }),
    question("母から何をもらいましたか。", {
      options: ["花", "本", "新しいかばん"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 母から新しいかばんをもらいました。",
    }),
    question("ミラーさんに何を貸してもらいましたか。", {
      options: ["花", "日本語の本", "かばん"],
      answerIndex: 1,
      explanation: "Đoạn văn nói ミラーさんに日本語の本を貸してもらいました。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "24",
  level: "N5",
  category: "exercises",
  lessonNumber: 24,
  title: "Ngữ pháp bài 24 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;