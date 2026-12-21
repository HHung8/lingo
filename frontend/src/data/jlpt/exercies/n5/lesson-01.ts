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

はじめまして。わたしはグエンです。ベトナム人です。学生です。

わたしの友達はミラーさんです。ミラーさんはアメリカ人です。会社員です。

アンさんもわたしの友達です。アンさんはベトナム人です。学生です。

わたしたちは友達です。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("わたし（　）学生です。", {
      options: ["の", "は", "も", "か"],
      answerIndex: 1,
      explanation: "は là trợ từ chỉ chủ đề của câu.",
    }),
    question("ミラーさんは会社員です（　）。", {
      options: ["は", "の", "か", "も"],
      answerIndex: 2,
      explanation: "か đứng cuối câu để tạo câu hỏi.",
    }),
    question("わたしは先生（　）ありません。", {
      options: ["じゃ", "も", "の", "は"],
      explanation: "じゃありません là dạng phủ định lịch sự.",
    }),
    question("アンさん（　）ベトナム人です。わたしもベトナム人です。", {
      options: ["の", "は", "か", "を"],
      answerIndex: 1,
      explanation: "は giới thiệu chủ đề mới trong câu.",
    }),
    question("わたしはIMC（　）社員です。", {
      options: ["は", "も", "の", "か"],
      answerIndex: 2,
      explanation: "の nối hai danh từ, thể hiện quan hệ thuộc về.",
    }),
    question("あなたは学生です（　）。", {
      options: ["も", "の", "か", "は"],
      answerIndex: 2,
      explanation: "か đặt cuối câu hỏi xác nhận.",
    }),
    question("わたし（　）ベトナム人です。アンさんもベトナム人です。", {
      options: ["も", "は", "の", "か"],
      answerIndex: 1,
      explanation: "は giới thiệu chủ đề trước khi bổ sung thông tin về An.",
    }),
    question("ミラーさんは医者（　）ありません。", {
      options: ["では", "も", "の", "か"],
      explanation: "ではありません là cách phủ định lịch sự, trang trọng hơn.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("わたし（_____）フンです。", { answer: "は" }),
    question("わたしは学生（_____）。", { answer: "です" }),
    question("アンさん（_____）学生です。わたしも学生です。", {
      answer: "も",
      explanation: "も diễn đạt ý “cũng”.",
    }),
    question("わたしは日本人（_____）ありません。", {
      answer: "じゃ",
      acceptedAnswers: ["では"],
      explanation: "Có thể dùng じゃありません hoặc ではありません.",
    }),
    question("ミラーさんは会社員です（_____）。", { answer: "か" }),
    question("わたしはABC会社（_____）社員です。", {
      answer: "の",
      explanation: "の nối tên công ty với danh từ 社員.",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは学生です",
      tokens: ["学生", "わたし", "です", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ミラーさんは会社員です",
      tokens: ["会社員", "ミラーさん", "は", "です"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "アンさんもベトナム人です",
      tokens: ["も", "アンさん", "ベトナム人", "です"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしはIMCの社員です",
      tokens: ["の", "わたし", "IMC", "は", "社員", "です"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "あなたは学生ですか",
      tokens: ["です", "あなた", "学生", "は", "か"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは先生じゃありません",
      tokens: ["じゃありません", "先生", "わたし", "は"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi là người Việt Nam.", {
      answer: "わたしはベトナム人です。",
      acceptedAnswers: ["私はベトナム人です。"],
    }),
    question("Tôi không phải là giáo viên.", {
      answer: "わたしは先生じゃありません。",
      acceptedAnswers: [
        "私は先生じゃありません。",
        "わたしは先生ではありません。",
        "私は先生ではありません。",
      ],
    }),
    question("Bạn có phải là sinh viên không?", {
      answer: "あなたは学生ですか。",
      acceptedAnswers: ["あなたは学生ですか？"],
    }),
    question("An cũng là người Việt Nam.", {
      answer: "アンさんもベトナム人です。",
    }),
    question("Tôi là nhân viên công ty IMC.", {
      answer: "わたしはIMCの社員です。",
      acceptedAnswers: ["私はIMCの社員です。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("グエンさんは何人ですか。", {
      options: ["アメリカ人", "ベトナム人", "日本人"],
      answerIndex: 1,
      explanation: "Đoạn văn nói グエンさんはベトナム人です。",
    }),
    question("グエンさんは学生ですか。", {
      options: ["はい、学生です。", "いいえ、学生じゃありません。", "会社員です。"],
      explanation: "Đoạn văn giới thiệu グエンさん là 学生です。",
    }),
    question("ミラーさんは何人ですか。", {
      options: ["ベトナム人", "日本人", "アメリカ人"],
      answerIndex: 2,
      explanation: "Đoạn văn nói ミラーさんはアメリカ人です。",
    }),
    question("ミラーさんは学生ですか。", {
      options: ["はい、学生です。", "いいえ、会社員です。", "ベトナム人です。"],
      answerIndex: 1,
      explanation: "ミラーさんは会社員です。",
    }),
    question("アンさんも友達ですか。", {
      options: ["はい、友達です。", "いいえ、友達じゃありません。", "わかりません。"],
      explanation: "Đoạn văn nói アンさんもわたしの友達です。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "1",
  level: "N5",
  category: "exercises",
  lessonNumber: 1,
  title: "Ngữ pháp bài 1 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;
