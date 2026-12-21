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

const readingPassage = `わたしの物

これはわたしの本です。日本語の本です。

それはミラーさんの辞書です。英語の辞書です。

あれはアンさんのかばんです。わたしのかばんじゃありません。

あの時計もアンさんのです。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("（　）はわたしの辞書です。（vật ở gần người nói）", {
      options: ["この", "これ", "そう", "の"],
      answerIndex: 1,
      explanation: "これ là danh từ chỉ vật ở gần người nói, đứng một mình làm chủ đề câu.",
    }),
    question("（　）本はわたしのです。（vật ở gần người nói）", {
      options: ["これ", "それ", "あれ", "この"],
      answerIndex: 3,
      explanation: "この phải đi kèm danh từ (この本). これ/それ/あれ không đi trực tiếp với danh từ.",
    }),
    question("A：それは雑誌ですか。　B：はい、（　）です。", {
      options: ["そう", "これ", "それ", "この"],
      answerIndex: 0,
      explanation: "Trả lời câu hỏi có/không phải thì dùng はい、そうです。",
    }),
    question("これは本ですか、雑誌（　）。", {
      options: ["です", "ですか", "ではありません", "の"],
      answerIndex: 1,
      explanation: "Câu hỏi lựa chọn có dạng ～ですか、～ですか。Mỗi vế đều kết thúc bằng か.",
    }),
    question("これは日本語（　）辞書です。", {
      options: ["は", "の", "も", "か"],
      answerIndex: 1,
      explanation: "の nối hai danh từ, ở đây danh từ trước bổ nghĩa cho danh từ sau (từ điển tiếng Nhật).",
    }),
    question("A：それは何ですか。　B：（　）は時計です。", {
      options: ["それ", "あれ", "この", "これ"],
      answerIndex: 3,
      explanation: "A hỏi それ (vật gần người nghe), nên B trả lời bằng これ (vật gần mình).",
    }),
    question("A：これは辞書ですか。　B：いいえ、（　）じゃありません。", {
      options: ["これ", "この", "あれ", "そう"],
      answerIndex: 3,
      explanation: "Phủ định khi trả lời là いいえ、そうじゃありません。",
    }),
    question("A：これはミラーさんのかばんですか。　B：いいえ、ミラーさん（　）じゃありません。", {
      options: ["か", "も", "は", "の"],
      answerIndex: 3,
      explanation: "ミラーさんの là cách nói rút gọn, lược danh từ かばん vì đã rõ nghĩa.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("A：それは雑誌ですか。B：はい、（_____）です。", {
      answer: "そう",
      explanation: "はい、そうです là mẫu trả lời khẳng định.",
    }),
    question("（_____）かばんはわたしのです。（vật ở gần người nói）", {
      answer: "この",
      explanation: "この + danh từ chỉ vật ở gần người nói.",
    }),
    question("A：これはペンですか。B：はい、そう（_____）。", {
      answer: "です",
    }),
    question("A：これは（_____）ですか。B：それは手帳です。", {
      answer: "何",
      acceptedAnswers: ["なん"],
      explanation: "何 (なん) là từ để hỏi “cái gì”.",
    }),
    question("A：（_____）は何ですか。B：それは時計です。（A chỉ vật ở gần mình）", {
      answer: "これ",
      explanation: "B trả lời それ thì A đã hỏi これ.",
    }),
    question("これは英語（_____）本です。", {
      answer: "の",
      explanation: "の nối hai danh từ, cho biết loại sách.",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "これは本です",
      tokens: ["本", "これ", "です", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "それはわたしの辞書です",
      tokens: ["の", "それ", "辞書", "わたし", "です", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "あれは雑誌じゃありません",
      tokens: ["じゃありません", "あれ", "雑誌", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "このかばんはミラーさんのです",
      tokens: ["の", "この", "かばん", "ミラーさん", "は", "です"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "それは何の本ですか",
      tokens: ["ですか", "それ", "何", "本", "は", "の"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "これは日本語の辞書です",
      tokens: ["日本語", "これ", "の", "辞書", "です", "は"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Đây là quyển sách.", {
      answer: "これは本です。",
    }),
    question("Kia là đồng hồ của tôi.", {
      answer: "あれはわたしの時計です。",
      acceptedAnswers: ["あれは私の時計です。"],
    }),
    question("Đó có phải là tạp chí không?", {
      answer: "それは雑誌ですか。",
      acceptedAnswers: ["それは雑誌ですか？"],
    }),
    question("Đây không phải là từ điển.", {
      answer: "これは辞書じゃありません。",
      acceptedAnswers: ["これは辞書ではありません。"],
    }),
    question("Cái cặp này là của anh Miller.", {
      answer: "このかばんはミラーさんのです。",
      acceptedAnswers: ["この鞄はミラーさんのです。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("これは何の本ですか。", {
      options: ["英語の本", "日本語の本", "雑誌"],
      answerIndex: 1,
      explanation: "Đoạn văn nói これはわたしの本です。日本語の本です。",
    }),
    question("ミラーさんの辞書は何の辞書ですか。", {
      options: ["日本語の辞書", "英語の辞書", "ベトナム語の辞書"],
      answerIndex: 1,
      explanation: "Đoạn văn nói それはミラーさんの辞書です。英語の辞書です。",
    }),
    question("あれはだれのかばんですか。", {
      options: ["わたしの", "ミラーさんの", "アンさんの"],
      answerIndex: 2,
      explanation: "Đoạn văn nói あれはアンさんのかばんです。",
    }),
    question("あれはわたしのかばんですか。", {
      options: ["はい、そうです。", "いいえ、そうじゃありません。", "わかりません。"],
      answerIndex: 1,
      explanation: "Đoạn văn nói わたしのかばんじゃありません。",
    }),
    question("あの時計はアンさんのですか。", {
      options: ["はい、アンさんのです。", "いいえ、わたしのです。", "いいえ、ミラーさんのです。"],
      answerIndex: 0,
      explanation: "Đoạn văn nói あの時計もアンさんのです。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "2",
  level: "N5",
  category: "exercises",
  lessonNumber: 2,
  title: "Ngữ pháp bài 2 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;