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

const readingPassage = `わたしの部屋

わたしの部屋に、机とベッドがあります。

机の上にパソコンや本があります。ベッドの隣にテレビがあります。

窓の外に木があります。木の下に猫がいます。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("机の上に本（　）あります。", {
      options: ["を", "が", "は", "で"],
      answerIndex: 1,
      explanation: "Vật tồn tại đi với が: 場所に + N が + あります/います.",
    }),
    question("あそこに男の人が（　）。", {
      options: ["います", "あります", "いません", "ありません"],
      answerIndex: 0,
      explanation: "Người và động vật dùng います, đồ vật và cây cối dùng あります.",
    }),
    question("机の（　）に本があります。（trên）", {
      options: ["下", "中", "上", "外"],
      answerIndex: 2,
      explanation: "上 là “trên”, 下 là “dưới”, 中 là “trong”, 外 là “ngoài”.",
    }),
    question("ミラーさんは今、事務所（　）います。", {
      options: ["を", "で", "に", "が"],
      answerIndex: 2,
      explanation: "Nơi tồn tại của người hoặc vật dùng trợ từ に.",
    }),
    question("A：あそこにだれが（　）か。B：ミラーさんがいます。", {
      options: ["あります", "します", "います", "ありません"],
      answerIndex: 2,
      explanation: "Hỏi người dùng だれがいますか。",
    }),
    question("銀行の（　）に郵便局があります。（bên cạnh）", {
      options: ["上", "隣", "下", "中"],
      answerIndex: 1,
      explanation: "隣 nghĩa là “bên cạnh”.",
    }),
    question("机の上に本や雑誌（　）があります。", {
      options: ["から", "まで", "だけ", "など"],
      answerIndex: 3,
      explanation: "N1 や N2 など liệt kê một số ví dụ trong nhiều thứ (“như là ～ v.v.”).",
    }),
    question("A：猫はどこにいますか。B：木の（　）にいます。（dưới）", {
      options: ["上", "右", "前", "下"],
      answerIndex: 3,
      explanation: "下 nghĩa là “dưới”.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("机の上に本（_____）あります。", {
      answer: "が",
    }),
    question("庭に猫（_____）います。", {
      answer: "が",
    }),
    question("A：ミラーさんは（_____）にいますか。B：事務所にいます。", {
      answer: "どこ",
    }),
    question("机の上に本や雑誌（_____）あります。", {
      answer: "など",
    }),
    question("机の上に本（_____）雑誌があります。", {
      answer: "や",
      explanation: "や liệt kê một số thứ làm ví dụ.",
    }),
    question("机の（_____）に猫がいます。（dưới）", {
      answer: "下",
      acceptedAnswers: ["した"],
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "机の上に本があります",
      tokens: ["に", "本", "机", "が", "上", "の", "あります"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "庭に猫がいます",
      tokens: ["が", "庭", "猫", "います", "に"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ミラーさんは事務所にいます",
      tokens: ["に", "事務所", "ミラーさん", "います", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "駅の前に銀行があります",
      tokens: ["銀行", "に", "前", "が", "駅", "あります", "の"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "冷蔵庫の中に何がありますか",
      tokens: ["に", "何", "冷蔵庫", "が", "ありますか", "中", "の"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "木の下に男の子がいます",
      tokens: ["男の子", "木", "に", "下", "が", "います", "の"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Có sách ở trên bàn.", {
      answer: "机の上に本があります。",
    }),
    question("Có con mèo ở trong vườn.", {
      answer: "庭に猫がいます。",
      acceptedAnswers: ["庭にねこがいます。"],
    }),
    question("Anh Miller đang ở văn phòng.", {
      answer: "ミラーさんは事務所にいます。",
    }),
    question("Trong tủ lạnh có gì?", {
      answer: "冷蔵庫の中に何がありますか。",
      acceptedAnswers: ["冷蔵庫の中に何がありますか？"],
    }),
    question("Trước nhà ga có ngân hàng và bưu điện.", {
      answer: "駅の前に銀行や郵便局があります。",
      acceptedAnswers: [
        "駅の前に銀行と郵便局があります。",
        "駅の前に銀行や郵便局などがあります。",
      ],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("部屋に何がありますか。", {
      options: ["机とベッド", "机とテレビ", "本と猫"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 部屋に、机とベッドがあります。",
    }),
    question("机の上に何がありますか。", {
      options: ["猫", "パソコンや本", "テレビ"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 机の上にパソコンや本があります。",
    }),
    question("テレビはどこにありますか。", {
      options: ["机の上", "窓の外", "ベッドの隣"],
      answerIndex: 2,
      explanation: "Đoạn văn nói ベッドの隣にテレビがあります。",
    }),
    question("窓の外に何がありますか。", {
      options: ["犬", "猫", "木"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 窓の外に木があります。",
    }),
    question("猫はどこにいますか。", {
      options: ["木の下", "木の上", "部屋の中"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 木の下に猫がいます。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "10",
  level: "N5",
  category: "exercises",
  lessonNumber: 10,
  title: "Ngữ pháp bài 10 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;