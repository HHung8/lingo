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

const readingPassage = `ミラーさんの一日

ミラーさんは毎朝6時に起きます。

会社は9時から5時までです。ミラーさんは月曜日から金曜日まで働きます。

毎晩11時に寝ます。土曜日も日曜日も休みます。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("A：今、（　）ですか。B：7時10分です。", {
      options: ["何", "いくら", "何時", "どこ"],
      answerIndex: 2,
      explanation: "何時 dùng để hỏi giờ. Câu trả lời 7時10分 là giờ cụ thể.",
    }),
    question("わたしは毎朝6時（　）起きます。", {
      options: ["を", "で", "に", "が"],
      answerIndex: 2,
      explanation: "Trợ từ に đi sau thời điểm cụ thể (có con số) của hành động.",
    }),
    question("銀行は9時から3時（　）です。", {
      options: ["まで", "に", "から", "で"],
      answerIndex: 0,
      explanation: "N1 から N2 まで nghĩa là “từ N1 đến N2”.",
    }),
    question("きのう、うちで勉強（　）。（đã học）", {
      options: ["します", "しません", "しました", "しませんでした"],
      answerIndex: 2,
      explanation: "Quá khứ khẳng định của します là しました。",
    }),
    question("いつも日曜日は働き（　）。", {
      options: ["ました", "ます", "ません", "ませんでした"],
      answerIndex: 2,
      explanation: "Thói quen hiện tại ở thể phủ định dùng ません (không làm việc vào Chủ nhật).",
    }),
    question("昨日は休みでしたから、働き（　）。（đã không làm việc）", {
      options: ["ません", "ませんでした", "ます", "ました"],
      answerIndex: 1,
      explanation: "Quá khứ phủ định của ます là ませんでした。",
    }),
    question("夜11時に（　）。朝6時に起きます。", {
      options: ["起きます", "寝ます", "働きます", "勉強します"],
      answerIndex: 1,
      explanation: "Đi ngủ lúc 11 giờ đêm, sáng 6 giờ thức dậy, nên dùng 寝ます。",
    }),
    question("日曜日の次の日は何曜日ですか。", {
      options: ["火曜日", "水曜日", "月曜日", "土曜日"],
      answerIndex: 2,
      explanation: "Thứ tự: 日曜日 → 月曜日 → 火曜日 → 水曜日 → 木曜日 → 金曜日 → 土曜日.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("A：今、（_____）ですか。B：3時15分です。", {
      answer: "何時",
      acceptedAnswers: ["なんじ"],
    }),
    question("わたしは毎日6時（_____）起きます。", {
      answer: "に",
      explanation: "に đi sau thời điểm cụ thể.",
    }),
    question("銀行は9時（_____）3時までです。", {
      answer: "から",
      explanation: "から chỉ điểm bắt đầu.",
    }),
    question("きのうは休みでしたから、勉強し（_____）。", {
      answer: "ませんでした",
      explanation: "Quá khứ phủ định của します là しませんでした。",
    }),
    question("会社は9時から5時（_____）です。", {
      answer: "まで",
      explanation: "まで chỉ điểm kết thúc.",
    }),
    question("毎朝7時に（_____）。（thức dậy）", {
      answer: "起きます",
      acceptedAnswers: ["おきます"],
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "今は3時です",
      tokens: ["です", "今", "3時", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは6時に起きます",
      tokens: ["に", "起きます", "わたし", "6時", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "銀行は9時から3時までです",
      tokens: ["から", "まで", "銀行", "3時", "9時", "は", "です"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "きのう勉強しませんでした",
      tokens: ["しませんでした", "きのう", "勉強"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは毎晩11時に寝ます",
      tokens: ["に", "寝ます", "毎晩", "11時", "わたし", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ミラーさんは月曜日から金曜日まで働きます",
      tokens: ["から", "まで", "ミラーさん", "月曜日", "金曜日", "働きます", "は"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Bây giờ là 7 giờ 30 phút.", {
      answer: "今、7時30分です。",
      acceptedAnswers: ["今は7時30分です。", "今7時30分です。", "今、7時半です。", "今は7時半です。", "今7時半です。"],
    }),
    question("Tôi thức dậy lúc 6 giờ mỗi sáng.", {
      answer: "毎朝6時に起きます。",
      acceptedAnswers: ["わたしは毎朝6時に起きます。", "私は毎朝6時に起きます。"],
    }),
    question("Ngân hàng làm việc từ 9 giờ đến 3 giờ.", {
      answer: "銀行は9時から3時までです。",
    }),
    question("Hôm qua tôi đã không học bài.", {
      answer: "きのう勉強しませんでした。",
      acceptedAnswers: [
        "昨日勉強しませんでした。",
        "わたしはきのう勉強しませんでした。",
        "私は昨日勉強しませんでした。",
      ],
    }),
    question("Anh Miller làm việc từ thứ Hai đến thứ Sáu.", {
      answer: "ミラーさんは月曜日から金曜日まで働きます。",
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("ミラーさんは何時に起きますか。", {
      options: ["5時", "6時", "7時"],
      answerIndex: 1,
      explanation: "Đoạn văn nói ミラーさんは毎朝6時に起きます。",
    }),
    question("会社は何時から何時までですか。", {
      options: ["9時から5時まで", "8時から4時まで", "9時から3時まで"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 会社は9時から5時までです。",
    }),
    question("ミラーさんは何曜日から何曜日まで働きますか。", {
      options: ["月曜日から土曜日まで", "月曜日から金曜日まで", "火曜日から金曜日まで"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 月曜日から金曜日まで働きます。",
    }),
    question("ミラーさんは何時に寝ますか。", {
      options: ["11時", "10時", "12時"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 毎晩11時に寝ます。",
    }),
    question("ミラーさんは日曜日に働きますか。", {
      options: ["はい、働きます。", "いいえ、働きません。", "わかりません。"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 土曜日も日曜日も休みます。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "4",
  level: "N5",
  category: "exercises",
  lessonNumber: 4,
  title: "Ngữ pháp bài 4 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;