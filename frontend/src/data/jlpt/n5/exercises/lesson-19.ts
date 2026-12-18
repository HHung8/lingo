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

const readingPassage = `わたしの休みの日

わたしは日本へ来て、二年になります。去年は友達と富士山に登りました。とても疲れましたが、きれいでした。

休みの日は、掃除したり洗濯したりします。そして、友達と買い物に行ったり、映画を見たりします。

最近、日本語が上手になりました。でも、まだ歌舞伎を見たことがありません。来月、見に行きたいです。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("「書きます」のた形はどれですか。", {
      options: ["書きた", "書いた", "書った", "書んだ"],
      answerIndex: 1,
      explanation: "Thể た chia giống thể て: き → いた (書きます → 書いた).",
    }),
    question("「飲みます」のた形はどれですか。", {
      options: ["飲いた", "飲った", "飲んだ", "飲みた"],
      answerIndex: 2,
      explanation: "み → んだ (飲みます → 飲んだ).",
    }),
    question("北海道へ行っ（　）ことがあります。", {
      options: ["て", "た", "ない", "に"],
      answerIndex: 1,
      explanation: "Vたことがあります: đã từng làm ~ (dùng thể た).",
    }),
    question("富士山に登った（　）がありますか。", {
      options: ["こと", "もの", "とき", "ところ"],
      answerIndex: 0,
      explanation: "Vたことがありますか: hỏi kinh nghiệm “đã từng ~ chưa?”.",
    }),
    question("A：馬に乗ったことがありますか。B：いいえ、（　）。", {
      options: ["ありました", "一度もありません", "乗りません", "乗ってください"],
      answerIndex: 1,
      explanation: "Chưa từng làm lần nào: 一度もありません.",
    }),
    question("休みの日は、掃除したり、洗濯し（　）します。", {
      options: ["たり", "て", "ながら", "に"],
      answerIndex: 0,
      explanation: "Vたり、Vたりします: liệt kê hành động tiêu biểu.",
    }),
    question("日本語が上手（　）なりました。", {
      options: ["く", "に", "で", "な"],
      answerIndex: 1,
      explanation: "Tính từ な / danh từ + になります: trở nên ~.",
    }),
    question("寒（　）なりました。", {
      options: ["く", "に", "で", "な"],
      answerIndex: 0,
      explanation: "Tính từ い: bỏ い + くなります (寒い → 寒くなります).",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("相撲を見（_____）ことがあります。", {
      answer: "た",
      explanation: "見ます (nhóm II) → 見た.",
    }),
    question("日曜日は、テニスをし（_____）、映画を見たりします。", {
      answer: "たり",
      explanation: "Vたり、Vたりします.",
    }),
    question("毎日練習しましたから、日本語が上手（_____）なりました。", {
      answer: "に",
      explanation: "上手 (tính từ な) → 上手になります.",
    }),
    question("冬になって、寒（_____）なりました。", {
      answer: "く",
      explanation: "寒い → 寒くなります.",
    }),
    question("一度も歌舞伎を見（_____）ことがありません。", {
      answer: "た",
      explanation: "Vたことがありません: chưa từng làm ~.",
    }),
    question("「遊びます」のた形は「遊ん（_____）」です。", {
      answer: "だ",
      explanation: "び → んだ (遊びます → 遊んだ).",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "北海道へ行ったことがあります",
      tokens: ["行った", "こと", "が", "あります", "へ", "北海道"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日曜日は掃除したり洗濯したりします",
      tokens: ["は", "日曜日", "掃除したり", "洗濯したり", "します"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日本語が上手になりました",
      tokens: ["が", "日本語", "上手", "に", "なりました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "天気が暑くなりました",
      tokens: ["が", "天気", "暑く", "なりました"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "富士山に登ったことがありますか",
      tokens: ["に", "富士山", "登った", "ことが", "ありますか"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "夜は音楽を聞いたり本を読んだりします",
      tokens: ["は", "夜", "音楽", "を", "聞いたり", "本", "を", "読んだり", "します"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi đã từng đi Hokkaido.", {
      answer: "北海道へ行ったことがあります。",
      acceptedAnswers: [
        "北海道に行ったことがあります。",
        "わたしは北海道へ行ったことがあります。",
        "私は北海道へ行ったことがあります。",
      ],
    }),
    question("Tôi chưa từng xem Kabuki lần nào.", {
      answer: "一度も歌舞伎を見たことがありません。",
      acceptedAnswers: ["歌舞伎を一度も見たことがありません。"],
    }),
    question("Ngày chủ nhật tôi lúc thì dọn dẹp, lúc thì giặt giũ.", {
      answer: "日曜日は掃除したり洗濯したりします。",
      acceptedAnswers: ["日曜日は、掃除したり、洗濯したりします。"],
    }),
    question("Tiếng Nhật của tôi đã giỏi lên.", {
      answer: "日本語が上手になりました。",
      acceptedAnswers: ["わたしは日本語が上手になりました。", "私は日本語が上手になりました。"],
    }),
    question("Trời đã trở nên lạnh.", {
      answer: "寒くなりました。",
      acceptedAnswers: ["天気が寒くなりました。", "とても寒くなりました。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("去年、どこに登りましたか。", {
      options: ["京都", "富士山", "北海道"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 去年は友達と富士山に登りました。",
    }),
    question("休みの日、何をしますか。", {
      options: ["掃除したり洗濯したりします", "会社へ行きます", "勉強だけします"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 休みの日は、掃除したり洗濯したりします。",
    }),
    question("日本語はどうなりましたか。", {
      options: ["下手になりました", "上手になりました", "難しくなりました"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 日本語が上手になりました。",
    }),
    question("歌舞伎を見たことがありますか。", {
      options: ["はい、あります", "いいえ、ありません", "わかりません"],
      answerIndex: 1,
      explanation: "Đoạn văn nói まだ歌舞伎を見たことがありません。",
    }),
    question("来月、何をしたいですか。", {
      options: ["歌舞伎を見たいです", "富士山に登りたいです", "国へ帰りたいです"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 来月、見に行きたいです (見 = 歌舞伎).",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "19",
  level: "N5",
  category: "exercises",
  lessonNumber: 19,
  title: "Ngữ pháp bài 19 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;