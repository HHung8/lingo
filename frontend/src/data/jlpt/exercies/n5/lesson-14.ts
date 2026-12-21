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

const readingPassage = `日曜日

今日は日曜日です。ミラーさんは今、部屋で手紙を書いています。

奥さんは台所で料理を作っています。

部屋は暑いです。ミラーさんは窓を開けました。

奥さんは「すみません、ちょっと手伝ってください」と言いました。ミラーさんは「はい。すぐ行きます」と言いました。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("ここに名前を書い（　）ください。", {
      options: ["て", "で", "ます", "た"],
      answerIndex: 0,
      explanation: "書きます → 書いて (nhóm I, đuôi き → いて). Vてください: xin hãy làm gì.",
    }),
    question("この本を読ん（　）ください。", {
      options: ["て", "で", "に", "を"],
      answerIndex: 1,
      explanation: "読みます → 読んで (đuôi み → んで).",
    }),
    question("暑いですから、窓を（　）ください。", {
      options: ["開けて", "閉めて", "消して", "待って"],
      answerIndex: 0,
      explanation: "暑いですから nên mở cửa sổ: 窓を開けてください。",
    }),
    question("ミラーさんは今ごはんを食べ（　）。", {
      options: ["ます", "ています", "ました", "てください"],
      answerIndex: 1,
      explanation: "Vています diễn tả hành động đang diễn ra: 食べています (đang ăn).",
    }),
    question("A：ミラーさんは今何をしていますか。B：（　）。", {
      options: ["手紙を書いています", "手紙を書きました", "手紙を書きます", "手紙を書いてください"],
      answerIndex: 0,
      explanation: "Hỏi đang làm gì bây giờ thì trả lời bằng Vています.",
    }),
    question("A：荷物を持ちましょうか。B：（　）、お願いします。", {
      options: ["はい", "いいえ", "いいですか", "どうぞ"],
      answerIndex: 0,
      explanation: "Vましょうか là lời đề nghị giúp đỡ. Chấp nhận: はい、お願いします。",
    }),
    question("「ゆっくり話してください」はどんな意味ですか。", {
      options: ["Hãy nói nhanh", "Hãy nói chậm", "Hãy nói to", "Hãy nói nhỏ"],
      answerIndex: 1,
      explanation: "ゆっくり nghĩa là “chậm rãi”.",
    }),
    question("「書きます」のて形はどれですか。", {
      options: ["書きて", "書いて", "書って", "書んで"],
      answerIndex: 1,
      explanation: "Nhóm I: đuôi き → いて (書きます → 書いて).",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("少し待っ（_____）ください。", {
      answer: "て",
      explanation: "待ちます → 待って (đuôi ち → って).",
    }),
    question("田中さんは今電話をかけ（_____）。", {
      answer: "ています",
      explanation: "Vています: đang làm gì.",
    }),
    question("住所を教え（_____）ください。", {
      answer: "て",
      explanation: "教えます (nhóm II) → 教えて.",
    }),
    question("窓を閉め（_____）か。（Để tôi đóng cửa sổ nhé?）", {
      answer: "ましょう",
      explanation: "Vましょうか: đề nghị làm gì giúp người khác.",
    }),
    question("雨が降っ（_____）。（Trời đang mưa）", {
      answer: "ています",
      explanation: "降ります → 降って + います.",
    }),
    question("先生、この漢字を読ん（_____）ください。", {
      answer: "で",
      explanation: "読みます → 読んで (đuôi み → んで).",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ここに名前を書いてください",
      tokens: ["書いて", "に", "ください", "名前", "を", "ここ"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "もう少しゆっくり話してください",
      tokens: ["話して", "ください", "もう少し", "ゆっくり"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "荷物を持ちましょうか",
      tokens: ["荷物", "持ちましょうか", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ミラーさんは今本を読んでいます",
      tokens: ["読んで", "います", "本", "を", "ミラーさん", "は", "今"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "窓を開けてください",
      tokens: ["を", "開けて", "窓", "ください"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "雨が降っています",
      tokens: ["が", "雨", "降って", "います"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Xin hãy đợi một chút.", {
      answer: "少し待ってください。",
      acceptedAnswers: ["ちょっと待ってください。", "すこし待ってください。"],
    }),
    question("Xin hãy viết tên vào đây.", {
      answer: "ここに名前を書いてください。",
      acceptedAnswers: ["名前をここに書いてください。"],
    }),
    question("Bây giờ tôi đang học tiếng Nhật.", {
      answer: "今日本語を勉強しています。",
      acceptedAnswers: ["わたしは今日本語を勉強しています。", "私は今日本語を勉強しています。"],
    }),
    question("Để tôi mở cửa sổ nhé?", {
      answer: "窓を開けましょうか。",
      acceptedAnswers: ["わたしが窓を開けましょうか。", "私が窓を開けましょうか。"],
    }),
    question("Xin hãy nói chậm hơn một chút.", {
      answer: "もう少しゆっくり話してください。",
      acceptedAnswers: ["ゆっくり話してください。", "もうすこしゆっくり話してください。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("ミラーさんは今何をしていますか。", {
      options: ["料理を作っています", "手紙を書いています", "テレビを見ています"],
      answerIndex: 1,
      explanation: "Đoạn văn nói ミラーさんは今、部屋で手紙を書いています。",
    }),
    question("奥さんはどこにいますか。", {
      options: ["台所", "部屋", "庭"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 奥さんは台所で料理を作っています。",
    }),
    question("ミラーさんはどうして窓を開けましたか。", {
      options: ["寒いですから", "暑いですから", "うるさいですから"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 部屋は暑いです。ミラーさんは窓を開けました。",
    }),
    question("奥さんは何と言いましたか。", {
      options: ["手伝ってください", "待ってください", "窓を閉めてください"],
      answerIndex: 0,
      explanation: "Đoạn văn nói ちょっと手伝ってください。",
    }),
    question("ミラーさんは何と言いましたか。", {
      options: ["あとで行きます", "すぐ行きます", "行きません"],
      answerIndex: 1,
      explanation: "Đoạn văn nói はい。すぐ行きます。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "14",
  level: "N5",
  category: "exercises",
  lessonNumber: 14,
  title: "Ngữ pháp bài 14 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;