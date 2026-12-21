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

const readingPassage = `夏休み

来月、夏休みです。わたしは京都へ行きたいです。

京都へ友達に会いに行きます。京都で、お寺を見たいです。そして、おいしいおすしを食べたいです。

おみやげに、きれいな傘がほしいです。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("わたしは新しい車（　）ほしいです。", {
      options: ["を", "が", "に", "で"],
      answerIndex: 1,
      explanation: "ほしいです đi với が để chỉ vật mình muốn có.",
    }),
    question("わたしは日本へ行き（　）です。", {
      options: ["ます", "ない", "たい", "に"],
      answerIndex: 2,
      explanation: "Vます bỏ ます + たいです diễn tả mong muốn làm gì (行きたいです).",
    }),
    question("日本語を勉強（　）日本へ来ました。", {
      options: ["を", "で", "に", "と"],
      answerIndex: 2,
      explanation: "Vます bỏ ます hoặc danh từ chỉ hành động + に行きます/来ます: đi/đến để làm gì.",
    }),
    question("A：ミラーさんは何（　）ほしいですか。B：新しいかばんがほしいです。", {
      options: ["を", "が", "に", "へ"],
      answerIndex: 1,
      explanation: "Hỏi vật muốn có dùng 何がほしいですか。",
    }),
    question("どこか（　）行きたいです。", {
      options: ["を", "で", "へ", "が"],
      answerIndex: 2,
      explanation: "どこか nghĩa là “đâu đó”, đi với へ + 行きます.",
    }),
    question("「おなかがすきました」はどんな意味ですか。", {
      options: ["Khát nước", "Mệt", "Đói bụng", "Vui"],
      answerIndex: 2,
      explanation: "おなかがすきました nghĩa là “tôi đói bụng”, còn のどがかわきました là “tôi khát nước”.",
    }),
    question("のどがかわきましたから、冷たいお茶が（　）です。", {
      options: ["ほしく", "ほしい", "ほしくて", "ほしかった"],
      answerIndex: 1,
      explanation: "Muốn có vật gì dùng ～がほしいです。",
    }),
    question("わたしは車が（　）。（không muốn）", {
      options: ["ほしいです", "ほしくないです", "ほしかったです", "ほしくありませんでした"],
      answerIndex: 1,
      explanation: "Phủ định của ほしい: ほしくないです (hoặc ほしくありません).",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("わたしは新しい車（_____）ほしいです。", {
      answer: "が",
    }),
    question("わたしは日本へ行き（_____）です。", {
      answer: "たい",
    }),
    question("日本語を勉強（_____）日本へ来ました。", {
      answer: "に",
    }),
    question("デパートへ買い物（_____）行きます。", {
      answer: "に",
    }),
    question("どこ（_____）行きたいです。", {
      answer: "か",
      explanation: "どこか nghĩa là “đâu đó”.",
    }),
    question("今、何も食べ（_____）。（không muốn ăn）", {
      answer: "たくないです",
      acceptedAnswers: ["たくありません"],
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "新しい車がほしいです",
      tokens: ["が", "車", "ほしいです", "新しい"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日本へ行きたいです",
      tokens: ["行きたいです", "日本", "へ"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "図書館へ本を読みに行きます",
      tokens: ["に", "行きます", "図書館", "本", "を", "読み", "へ"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "デパートへ買い物に行きます",
      tokens: ["に", "買い物", "行きます", "デパート", "へ"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "どこかへ行きたいです",
      tokens: ["たいです", "へ", "どこか", "行き"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "何か食べたいです",
      tokens: ["食べたいです", "何か"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi muốn một chiếc ô tô mới.", {
      answer: "新しい車がほしいです。",
      acceptedAnswers: ["わたしは新しい車がほしいです。", "私は新しい車がほしいです。"],
    }),
    question("Tôi muốn đi Nhật.", {
      answer: "日本へ行きたいです。",
      acceptedAnswers: ["日本に行きたいです。", "わたしは日本へ行きたいです。", "私は日本へ行きたいです。"],
    }),
    question("Tôi đi đến trường để học tiếng Nhật.", {
      answer: "日本語を勉強しに学校へ行きます。",
      acceptedAnswers: ["日本語を勉強しに学校に行きます。", "学校へ日本語を勉強しに行きます。"],
    }),
    question("Tôi đi siêu thị để mua sắm.", {
      answer: "スーパーへ買い物に行きます。",
      acceptedAnswers: ["スーパーに買い物に行きます。"],
    }),
    question("Tôi muốn đi đâu đó.", {
      answer: "どこかへ行きたいです。",
      acceptedAnswers: ["どこかに行きたいです。", "わたしはどこかへ行きたいです。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("来月は何ですか。", {
      options: ["夏休み", "冬休み", "お祭り"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 来月、夏休みです。",
    }),
    question("どこへ行きたいですか。", {
      options: ["東京", "京都", "大阪"],
      answerIndex: 1,
      explanation: "Đoạn văn nói わたしは京都へ行きたいです。",
    }),
    question("京都へ何をしに行きますか。", {
      options: ["買い物に行きます", "勉強しに行きます", "友達に会いに行きます"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 京都へ友達に会いに行きます。",
    }),
    question("京都で何を食べたいですか。", {
      options: ["カレー", "おすし", "パン"],
      answerIndex: 1,
      explanation: "Đoạn văn nói おいしいおすしを食べたいです。",
    }),
    question("おみやげに何がほしいですか。", {
      options: ["かばん", "時計", "傘"],
      answerIndex: 2,
      explanation: "Đoạn văn nói おみやげに、きれいな傘がほしいです。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "13",
  level: "N5",
  category: "exercises",
  lessonNumber: 13,
  title: "Ngữ pháp bài 13 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;