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

const readingPassage = `昨日のお客さん

昨日、友達が来ました。友達は青いセーターを着て、黒いぼうしをかぶっていました。

友達は、わたしが作ったケーキを食べました。そして、「おいしいです」と言いました。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("これはミラーさん（　）作ったケーキです。", {
      options: ["が", "を", "に", "で"],
      answerIndex: 0,
      explanation: "Trong mệnh đề bổ nghĩa cho danh từ, chủ ngữ của mệnh đề dùng が (ミラーさんが作った).",
    }),
    question("あそこで本を読んでいる人は（　）ですか。", {
      options: ["どこ", "だれ", "いつ", "なに"],
      answerIndex: 1,
      explanation: "人 (người) → hỏi bằng だれ.",
    }),
    question("昨日買った（　）はこれです。", {
      options: ["本", "本を", "本が", "本に"],
      answerIndex: 0,
      explanation: "Mệnh đề bổ nghĩa đứng ngay trước danh từ: 昨日買った + 本.",
    }),
    question("これはわたしが毎日（　）かばんです。", {
      options: ["使います", "使う", "使って", "使い"],
      answerIndex: 1,
      explanation: "Mệnh đề bổ nghĩa dùng thể thường: 使う + かばん.",
    }),
    question("ぼうしを（　）います。", {
      options: ["きて", "かぶって", "はいて", "かけて"],
      answerIndex: 1,
      explanation: "Đội mũ: ぼうしをかぶります.",
    }),
    question("くつを（　）います。", {
      options: ["きて", "はいて", "かけて", "かぶって"],
      answerIndex: 1,
      explanation: "Đi giày, mặc quần: はきます (くつをはきます).",
    }),
    question("めがねを（　）います。", {
      options: ["かけて", "かぶって", "はいて", "きて"],
      answerIndex: 0,
      explanation: "Đeo kính: めがねをかけます.",
    }),
    question("「やちん」はどんな意味ですか。", {
      options: ["Tiền thuê nhà", "Phòng khách", "Giá cả", "Chìa khóa"],
      answerIndex: 0,
      explanation: "家賃 nghĩa là “tiền thuê nhà”.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("これはわたし（_____）作ったケーキです。", {
      answer: "が",
      explanation: "Chủ ngữ trong mệnh đề bổ nghĩa dùng が.",
    }),
    question("昨日買っ（_____）本はおもしろいです。", {
      answer: "た",
      explanation: "Thể thường quá khứ: 買った.",
    }),
    question("あそこで電話をかけ（_____）人は田中さんです。", {
      answer: "ている",
      explanation: "Hành động đang diễn ra: Vている + N.",
    }),
    question("日本語を勉強する（_____）がありません。", {
      answer: "時間",
      acceptedAnswers: ["じかん"],
      explanation: "Vる + 時間がありません: không có thời gian làm ~.",
    }),
    question("赤いコートを着（_____）いる人はだれですか。", {
      answer: "て",
      explanation: "着ています: đang mặc.",
    }),
    question("昨日会った（_____）は田中さんです。", {
      answer: "人",
      acceptedAnswers: ["ひと"],
      explanation: "Mệnh đề bổ nghĩa + 人.",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "これはミラーさんが作ったケーキです",
      tokens: ["は", "これ", "が", "ミラーさん", "作った", "ケーキ", "です"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "昨日買った本はおもしろいです",
      tokens: ["は", "昨日", "買った", "本", "おもしろいです"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "あそこで本を読んでいる人は田中さんです",
      tokens: ["で", "あそこ", "本", "を", "読んでいる", "人", "は", "田中さん", "です"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日本語を勉強する時間がありません",
      tokens: ["を", "日本語", "勉強する", "時間", "が", "ありません"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "赤いコートを着ている人はミラーさんです",
      tokens: ["赤い", "コート", "を", "着ている", "人", "は", "ミラーさん", "です"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしが住んでいる町はきれいです",
      tokens: ["が", "わたし", "住んでいる", "町", "は", "きれいです"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Đây là chiếc bánh anh Miller làm.", {
      answer: "これはミラーさんが作ったケーキです。",
    }),
    question("Người đang đọc sách ở đằng kia là anh Tanaka.", {
      answer: "あそこで本を読んでいる人は田中さんです。",
    }),
    question("Tôi không có thời gian học tiếng Nhật.", {
      answer: "日本語を勉強する時間がありません。",
      acceptedAnswers: ["わたしは日本語を勉強する時間がありません。", "私は日本語を勉強する時間がありません。"],
    }),
    question("Cuốn sách hôm qua tôi mua rất thú vị.", {
      answer: "昨日買った本はおもしろいです。",
      acceptedAnswers: ["わたしが昨日買った本はおもしろいです。", "私が昨日買った本はおもしろいです。"],
    }),
    question("Người đang đội mũ kia là ai?", {
      answer: "あのぼうしをかぶっている人はだれですか。",
      acceptedAnswers: ["あの帽子をかぶっている人はだれですか。", "あの帽子をかぶっている人は誰ですか。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("昨日、だれが来ましたか。", {
      options: ["友達", "先生", "家族"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 昨日、友達が来ました。",
    }),
    question("友達は何を着ていましたか。", {
      options: ["赤いコート", "青いセーター", "白いシャツ"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 青いセーターを着て.",
    }),
    question("友達は何をかぶっていましたか。", {
      options: ["黒いぼうし", "白いぼうし", "めがね"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 黒いぼうしをかぶっていました。",
    }),
    question("友達は何を食べましたか。", {
      options: ["わたしが作ったケーキ", "買ったケーキ", "おすし"],
      answerIndex: 0,
      explanation: "Đoạn văn nói わたしが作ったケーキを食べました。",
    }),
    question("友達は何と言いましたか。", {
      options: ["おいしいです", "まずいです", "ありがとう"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 「おいしいです」と言いました。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "22",
  level: "N5",
  category: "exercises",
  lessonNumber: 22,
  title: "Ngữ pháp bài 22 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;