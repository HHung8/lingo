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

const readingPassage = `わたしの家族

わたしの家族は4人です。父と母と弟がいます。弟は学生です。

わたしは1週間に2回、日本語を勉強します。1回2時間ぐらいです。

昨日、スーパーでりんごを5つ買いました。みかんも3つ買いました。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("りんごを3つ買いました。「3つ」の読み方はどれですか。", {
      options: ["さんつ", "みっつ", "みつつ", "さんこ"],
      answerIndex: 1,
      explanation: "Đếm vật nói chung: ひとつ, ふたつ, みっつ, よっつ, いつつ...",
    }),
    question("「2人」の読み方はどれですか。", {
      options: ["にひと", "にり", "ふたり", "ふたにん"],
      answerIndex: 2,
      explanation: "1人 = ひとり, 2人 = ふたり, từ 3 người trở đi đọc theo ～にん (さんにん).",
    }),
    question("りんご（　）3つ買いました。", {
      options: ["が", "に", "で", "を"],
      answerIndex: 3,
      explanation: "Số lượng từ đứng ngay sau trợ từ và trước động từ: りんごを3つ買いました。",
    }),
    question("国に兄が（　）います。（2 người）", {
      options: ["2人", "2つ", "2台", "2枚"],
      answerIndex: 0,
      explanation: "Đếm người dùng ～人 (ふたり).",
    }),
    question("切手を3（　）買いました。", {
      options: ["人", "台", "枚", "個"],
      answerIndex: 2,
      explanation: "枚 là đơn vị đếm vật mỏng, dẹt như tem, giấy, bưu thiếp.",
    }),
    question("A：（　）日本語を勉強しましたか。B：1年ぐらいです。", {
      options: ["どのくらい", "どうして", "いくら", "いつ"],
      answerIndex: 0,
      explanation: "どのくらい dùng để hỏi khoảng thời gian hoặc số lượng.",
    }),
    question("1週間（　）3回日本語を勉強します。", {
      options: ["を", "に", "で", "が"],
      answerIndex: 1,
      explanation: "Khoảng thời gian + に + số lần diễn đạt tần suất (1 tuần 3 lần).",
    }),
    question("はがきを2枚（　）買いました。（chỉ 2 tờ）", {
      options: ["ぐらい", "から", "だけ", "まで"],
      answerIndex: 2,
      explanation: "だけ nghĩa là “chỉ”, ぐらい nghĩa là “khoảng”.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("みかん（_____）5つ買いました。", {
      answer: "を",
    }),
    question("切手を3（_____）買いました。", {
      answer: "枚",
      acceptedAnswers: ["まい"],
    }),
    question("兄が（_____）います。（1 người, viết bằng hiragana）", {
      answer: "ひとり",
      acceptedAnswers: ["1人", "一人"],
    }),
    question("A：どのくらい日本語を勉強しましたか。B：1年（_____）です。", {
      answer: "ぐらい",
      acceptedAnswers: ["くらい"],
    }),
    question("1週間（_____）3回、日本語を勉強します。", {
      answer: "に",
    }),
    question("りんごを1つ（_____）買いました。（chỉ）", {
      answer: "だけ",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "りんごを3つ買いました",
      tokens: ["を", "3つ", "りんご", "買いました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "切手を5枚買いました",
      tokens: ["を", "5枚", "切手", "買いました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "兄が2人います",
      tokens: ["が", "2人", "兄", "います"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "1週間に3回勉強します",
      tokens: ["に", "3回", "1週間", "勉強します"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日本語を1年ぐらい勉強しました",
      tokens: ["を", "1年", "日本語", "ぐらい", "勉強しました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "どのくらい日本語を勉強しましたか",
      acceptedAnswers: ["日本語をどのくらい勉強しましたか"],
      tokens: ["を", "日本語", "どのくらい", "勉強しましたか"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi đã mua 3 quả táo.", {
      answer: "りんごを3つ買いました。",
      acceptedAnswers: ["わたしはりんごを3つ買いました。", "私はりんごを3つ買いました。"],
    }),
    question("Tôi đã mua 5 con tem.", {
      answer: "切手を5枚買いました。",
      acceptedAnswers: ["わたしは切手を5枚買いました。", "私は切手を5枚買いました。"],
    }),
    question("Tôi có 2 anh trai.", {
      answer: "兄が2人います。",
      acceptedAnswers: ["兄は2人います。", "わたしは兄が2人います。", "私は兄が2人います。"],
    }),
    question("Một tuần tôi học tiếng Nhật 3 lần.", {
      answer: "1週間に3回日本語を勉強します。",
      acceptedAnswers: [
        "1週間に3回、日本語を勉強します。",
        "日本語を1週間に3回勉強します。",
        "わたしは1週間に3回日本語を勉強します。",
      ],
    }),
    question("Bạn đã học tiếng Nhật khoảng bao lâu?", {
      answer: "どのくらい日本語を勉強しましたか。",
      acceptedAnswers: [
        "日本語をどのくらい勉強しましたか。",
        "どのくらい日本語を勉強しましたか？",
        "日本語をどのくらい勉強しましたか？",
      ],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("わたしの家族は何人ですか。", {
      options: ["3人", "4人", "5人"],
      answerIndex: 1,
      explanation: "Đoạn văn nói わたしの家族は4人です。",
    }),
    question("弟は何ですか。", {
      options: ["会社員", "学生", "先生"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 弟は学生です。",
    }),
    question("1週間に何回、日本語を勉強しますか。", {
      options: ["2回", "1回", "3回"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 1週間に2回、日本語を勉強します。",
    }),
    question("1回、どのくらい勉強しますか。", {
      options: ["3時間ぐらい", "1時間ぐらい", "2時間ぐらい"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 1回2時間ぐらいです。",
    }),
    question("昨日、りんごをいくつ買いましたか。", {
      options: ["3つ", "5つ", "4つ"],
      answerIndex: 1,
      explanation: "Đoạn văn nói りんごを5つ買いました。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "11",
  level: "N5",
  category: "exercises",
  lessonNumber: 11,
  title: "Ngữ pháp bài 11 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;