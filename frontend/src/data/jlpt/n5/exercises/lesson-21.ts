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

const readingPassage = `日本語のスピーチ大会

来月、東京で日本語のスピーチ大会があります。わたしも出ます。

友達は「おもしろいスピーチだと思います。頑張ってください」と言いました。わたしは「ありがとう」と言いました。

わたしは毎日練習しています。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("あしたは雨が降る（　）思います。", {
      options: ["と", "を", "に", "で"],
      answerIndex: 0,
      explanation: "Thể thường + と思います: tôi nghĩ rằng ~.",
    }),
    question("ミラーさんは来ない（　）思います。", {
      options: ["を", "と", "が", "に"],
      answerIndex: 1,
      explanation: "Dùng thể thường phủ định (来ない) + と思います.",
    }),
    question("先生は「頑張ってください」（　）言いました。", {
      options: ["と", "を", "に", "で"],
      answerIndex: 0,
      explanation: "Trích dẫn lời nói: 「…」と言います。",
    }),
    question("A：あの店はいいと思いますか。B：はい、（　）思います。", {
      options: ["そう", "こう", "どう", "ああ"],
      answerIndex: 0,
      explanation: "Đồng ý với ý kiến: そう思います (tôi cũng nghĩ vậy).",
    }),
    question("「ごちそうさま」は英語で何（　）言いますか。", {
      options: ["を", "と", "に", "も"],
      answerIndex: 1,
      explanation: "Hỏi cách nói: 何と言いますか。",
    }),
    question("来週、東京で花火大会（　）あります。", {
      options: ["を", "が", "に", "へ"],
      answerIndex: 1,
      explanation: "Sự kiện diễn ra ở đâu: Địa điểmで + Sự kiện + があります.",
    }),
    question("疲れましたから、お茶（　）飲みましょう。", {
      options: ["でも", "でを", "にも", "とも"],
      answerIndex: 0,
      explanation: "Nでも: ví dụ như ~ (đề nghị nhẹ nhàng, không giới hạn).",
    }),
    question("「たぶん」はどんな意味ですか。", {
      options: ["Có lẽ", "Chắc chắn", "Không bao giờ", "Luôn luôn"],
      answerIndex: 0,
      explanation: "たぶん nghĩa là “có lẽ”, thường đi với と思います.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("あした雨が降る（_____）思います。", {
      answer: "と",
      explanation: "Thể thường + と思います.",
    }),
    question("ミラーさんは「ありがとう」（_____）言いました。", {
      answer: "と",
      explanation: "「…」と言います.",
    }),
    question("来週、京都でお祭り（_____）あります。", {
      answer: "が",
      explanation: "Sự kiện + があります.",
    }),
    question("A：この映画はおもしろいと思いますか。B：いいえ、（_____）思いません。", {
      answer: "そう",
      explanation: "Không đồng ý: そう思いません.",
    }),
    question("疲れましたね。コーヒー（_____）飲みませんか。", {
      answer: "でも",
      explanation: "Nでも: ví dụ như ~.",
    }),
    question("田中さんは来ない（_____）思います。", {
      answer: "と",
      explanation: "Thể thường phủ định + と思います.",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "あしたは雨が降ると思います",
      tokens: ["は", "あした", "雨", "が", "降る", "と", "思います"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ミラーさんは来ないと思います",
      tokens: ["は", "ミラーさん", "来ない", "と", "思います"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "先生は「頑張ってください」と言いました",
      tokens: ["は", "先生", "「頑張ってください」", "と", "言いました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "東京で花火大会があります",
      tokens: ["で", "東京", "花火大会", "が", "あります"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "お茶でも飲みませんか",
      tokens: ["お茶", "でも", "飲みませんか"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日本語は難しいと思います",
      tokens: ["は", "日本語", "難しい", "と", "思います"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi nghĩ ngày mai trời sẽ mưa.", {
      answer: "あしたは雨が降ると思います。",
      acceptedAnswers: [
        "明日は雨が降ると思います。",
        "あした雨が降ると思います。",
        "明日雨が降ると思います。",
      ],
    }),
    question("Tôi nghĩ anh Tanaka sẽ không đến.", {
      answer: "田中さんは来ないと思います。",
      acceptedAnswers: ["わたしは田中さんは来ないと思います。", "私は田中さんは来ないと思います。"],
    }),
    question("Cô giáo đã nói: “Hãy cố gắng lên”.", {
      answer: "先生は「頑張ってください」と言いました。",
      acceptedAnswers: ["先生は「がんばってください」と言いました。"],
    }),
    question("Tuần sau ở Kyoto có lễ hội.", {
      answer: "来週、京都でお祭りがあります。",
      acceptedAnswers: ["来週京都でお祭りがあります。"],
    }),
    question("Chúng ta uống trà hay gì đó nhé?", {
      answer: "お茶でも飲みませんか。",
      acceptedAnswers: ["お茶でも飲みましょう。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("スピーチ大会はいつありますか。", {
      options: ["今月", "来月", "来週"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 来月、東京で日本語のスピーチ大会があります。",
    }),
    question("スピーチ大会はどこでありますか。", {
      options: ["東京", "京都", "大阪"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 東京で日本語のスピーチ大会があります。",
    }),
    question("友達は何と言いましたか。", {
      options: ["頑張ってください", "やめてください", "行かないでください"],
      answerIndex: 0,
      explanation: "Bạn nói 頑張ってください。",
    }),
    question("わたしは何と言いましたか。", {
      options: ["すみません", "ありがとう", "さようなら"],
      answerIndex: 1,
      explanation: "Đoạn văn nói わたしは「ありがとう」と言いました。",
    }),
    question("わたしは毎日何をしていますか。", {
      options: ["練習しています", "旅行しています", "休んでいます"],
      answerIndex: 0,
      explanation: "Đoạn văn nói わたしは毎日練習しています。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "21",
  level: "N5",
  category: "exercises",
  lessonNumber: 21,
  title: "Ngữ pháp bài 21 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;