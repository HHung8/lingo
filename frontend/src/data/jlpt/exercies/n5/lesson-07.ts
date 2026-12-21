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

const readingPassage = `ミラーさんの誕生日

昨日はミラーさんの誕生日でした。

わたしはミラーさんに花をあげました。山田さんはミラーさんに時計をあげました。

それから、いっしょにケーキを食べました。フォークで食べました。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("はし（　）ごはんを食べます。", {
      options: ["を", "に", "で", "へ"],
      answerIndex: 2,
      explanation: "で chỉ dụng cụ, phương tiện (ăn bằng đũa).",
    }),
    question("友達（　）花をあげました。", {
      options: ["に", "を", "で", "と"],
      answerIndex: 0,
      explanation: "あげます đi với に để chỉ người nhận (tặng cho bạn).",
    }),
    question("わたしは田中さん（　）時計をもらいました。", {
      options: ["で", "を", "へ", "に"],
      answerIndex: 3,
      explanation: "もらいます đi với に (hoặc から) để chỉ người cho.",
    }),
    question("「Thank you」は日本語（　）何ですか。", {
      options: ["に", "で", "を", "は"],
      answerIndex: 1,
      explanation: "Hỏi cách nói bằng ngôn ngữ nào dùng ～語で何ですか。",
    }),
    question("A：もう手紙を書きましたか。B：いいえ、（　）です。", {
      options: ["もう", "まだ", "いつも", "ちょっと"],
      answerIndex: 1,
      explanation: "Trả lời phủ định câu hỏi もう～ましたか là いいえ、まだです。",
    }),
    question("A：もう手紙を書きましたか。B：はい、（　）書きました。", {
      options: ["まだ", "もう", "これから", "ちょっと"],
      answerIndex: 1,
      explanation: "Trả lời khẳng định là はい、もう～ました。",
    }),
    question("わたしは佐藤さんにチョコレートを（　）。", {
      options: ["もらいました", "借りました", "あげました", "習いました"],
      answerIndex: 2,
      explanation: "Người nói đưa cho người khác nên dùng あげます。",
    }),
    question("ミラーさんにボールペンを（　）。（tôi cho Miller mượn）", {
      options: ["借ります", "貸します", "習います", "もらいます"],
      answerIndex: 1,
      explanation: "貸します là “cho mượn”, 借ります là “mượn”.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("日本語（_____）手紙を書きます。", {
      answer: "で",
      explanation: "で chỉ ngôn ngữ, công cụ dùng để làm gì.",
    }),
    question("友達に花（_____）あげました。", {
      answer: "を",
    }),
    question("わたしは先生（_____）本をもらいました。", {
      answer: "に",
      acceptedAnswers: ["から"],
      explanation: "もらいます đi với に hoặc から để chỉ người cho.",
    }),
    question("A：もう晩ごはんを食べましたか。B：いいえ、（_____）です。", {
      answer: "まだ",
    }),
    question("A：もう昼ごはんを食べましたか。B：はい、（_____）食べました。", {
      answer: "もう",
    }),
    question("「Thank you」は日本語（_____）何ですか。", {
      answer: "で",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "はしでごはんを食べます",
      tokens: ["で", "ごはん", "を", "はし", "食べます"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日本語で手紙を書きます",
      tokens: ["で", "手紙", "を", "日本語", "書きます"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "友達に花をあげました",
      tokens: ["に", "花", "を", "友達", "あげました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは田中さんに時計をもらいました",
      tokens: ["に", "時計", "を", "田中さん", "もらいました", "わたし", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "もう手紙を書きましたか",
      tokens: ["書きましたか", "もう", "手紙", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ありがとうは英語で何ですか",
      tokens: ["は", "英語", "で", "何", "ですか", "ありがとう"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi ăn cơm bằng đũa.", {
      answer: "はしでごはんを食べます。",
      acceptedAnswers: ["わたしははしでごはんを食べます。", "私ははしでごはんを食べます。"],
    }),
    question("Tôi viết thư bằng tiếng Nhật.", {
      answer: "日本語で手紙を書きます。",
      acceptedAnswers: ["わたしは日本語で手紙を書きます。", "私は日本語で手紙を書きます。"],
    }),
    question("Tôi đã tặng hoa cho bạn.", {
      answer: "友達に花をあげました。",
      acceptedAnswers: ["わたしは友達に花をあげました。", "私は友達に花をあげました。"],
    }),
    question("Tôi đã nhận được đồng hồ từ cô giáo.", {
      answer: "先生に時計をもらいました。",
      acceptedAnswers: [
        "先生から時計をもらいました。",
        "わたしは先生に時計をもらいました。",
        "わたしは先生から時計をもらいました。",
        "私は先生に時計をもらいました。",
        "私は先生から時計をもらいました。",
      ],
    }),
    question("Bạn đã viết thư chưa?", {
      answer: "もう手紙を書きましたか。",
      acceptedAnswers: ["もう手紙を書きましたか？"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("昨日はだれの誕生日でしたか。", {
      options: ["ミラーさん", "山田さん", "わたし"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 昨日はミラーさんの誕生日でした。",
    }),
    question("わたしはミラーさんに何をあげましたか。", {
      options: ["時計", "ケーキ", "花"],
      answerIndex: 2,
      explanation: "Đoạn văn nói わたしはミラーさんに花をあげました。",
    }),
    question("山田さんはミラーさんに何をあげましたか。", {
      options: ["花", "時計", "本"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 山田さんはミラーさんに時計をあげました。",
    }),
    question("いっしょに何を食べましたか。", {
      options: ["ケーキ", "パン", "ごはん"],
      answerIndex: 0,
      explanation: "Đoạn văn nói いっしょにケーキを食べました。",
    }),
    question("何で食べましたか。", {
      options: ["はしで", "スプーンで", "フォークで"],
      answerIndex: 2,
      explanation: "Đoạn văn nói フォークで食べました。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "7",
  level: "N5",
  category: "exercises",
  lessonNumber: 7,
  title: "Ngữ pháp bài 7 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;