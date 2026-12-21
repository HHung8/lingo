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

const readingPassage = `ミラーさんの音楽

ミラーさんは音楽が好きです。クラシックもジャズも好きです。

でも、歌が下手ですから、カラオケへ行きません。

日曜日は、時々コンサートへ行きます。

来週の日曜日は約束がありますから、コンサートへ行きません。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("わたしは音楽（　）好きです。", {
      options: ["を", "が", "に", "で"],
      answerIndex: 1,
      explanation: "好きです, 上手です, わかります... đi với trợ từ が chứ không dùng を.",
    }),
    question("ミラーさんはスポーツ（　）上手です。", {
      options: ["が", "を", "は", "に"],
      answerIndex: 0,
      explanation: "上手です đi với が để chỉ đối tượng giỏi (giỏi thể thao).",
    }),
    question("わたしは日本語（　）わかります。", {
      options: ["を", "に", "が", "で"],
      answerIndex: 2,
      explanation: "わかります đi với が (hiểu tiếng Nhật).",
    }),
    question("明日、約束（　）あります。", {
      options: ["を", "に", "で", "が"],
      answerIndex: 3,
      explanation: "あります đi với が để chỉ cái “có” (có hẹn).",
    }),
    question("A：どんなスポーツが好きですか。B：（　）が好きです。", {
      options: ["野球", "おいしい", "きれい", "どこ"],
      answerIndex: 0,
      explanation: "Câu trả lời phải là một môn thể thao, nên chọn 野球 (bóng chày).",
    }),
    question("わたしは漢字が（　）わかりません。", {
      options: ["とても", "全然", "たくさん", "よく"],
      answerIndex: 1,
      explanation: "全然 đi với phủ định, nghĩa là “hoàn toàn không ～”.",
    }),
    question("A：どうして映画を見ませんか。B：時間がありません（　）。", {
      options: ["から", "が", "で", "ね"],
      answerIndex: 0,
      explanation: "～から đứng sau lý do (“vì ～”). どうして hỏi lý do.",
    }),
    question("A：日本語がわかりますか。B：はい、（　）わかります。", {
      options: ["全然", "あまり", "少し", "どう"],
      answerIndex: 2,
      explanation: "少し dùng với câu khẳng định, nghĩa là “một chút”.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("わたしは料理（_____）上手です。", {
      answer: "が",
    }),
    question("A：日本語がわかりますか。B：いいえ、全然わかり（_____）。", {
      answer: "ません",
    }),
    question("A：（_____）行きませんか。B：用事がありますから。", {
      answer: "どうして",
      explanation: "どうして dùng để hỏi lý do.",
    }),
    question("時間がありません（_____）、行きません。", {
      answer: "から",
    }),
    question("わたしはダンス（_____）好きじゃありません。", {
      answer: "が",
      acceptedAnswers: ["は"],
      explanation: "Câu phủ định thường dùng が, nhưng は (nhấn mạnh chủ đề) cũng có thể dùng.",
    }),
    question("わたしは歌（_____）下手です。", {
      answer: "が",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは音楽が好きです",
      tokens: ["が", "音楽", "わたし", "好き", "です", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ミラーさんは料理が上手です",
      tokens: ["が", "料理", "ミラーさん", "上手", "です", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは漢字が全然わかりません",
      tokens: ["が", "漢字", "全然", "わかりません", "わたし", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "明日は約束がありません",
      tokens: ["は", "明日", "約束", "が", "ありません"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "どうして行きませんか",
      tokens: ["行きませんか", "どうして"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "時間がありませんから行きません",
      acceptedAnswers: ["時間がありませんから、行きません"],
      tokens: ["から", "時間", "が", "ありません", "行きません"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi thích âm nhạc.", {
      answer: "わたしは音楽が好きです。",
      acceptedAnswers: ["私は音楽が好きです。", "音楽が好きです。"],
    }),
    question("Anh Miller giỏi nấu ăn.", {
      answer: "ミラーさんは料理が上手です。",
    }),
    question("Tôi hoàn toàn không hiểu chữ Hán.", {
      answer: "漢字が全然わかりません。",
      acceptedAnswers: ["わたしは漢字が全然わかりません。", "私は漢字が全然わかりません。"],
    }),
    question("Vì sao bạn không đi?", {
      answer: "どうして行きませんか。",
      acceptedAnswers: ["どうして行きませんか？", "どうしてあなたは行きませんか。"],
    }),
    question("Vì không có thời gian nên tôi không đi.", {
      answer: "時間がありませんから、行きません。",
      acceptedAnswers: [
        "時間がありませんから行きません。",
        "わたしは時間がありませんから、行きません。",
        "私は時間がありませんから、行きません。",
      ],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("ミラーさんはどんな音楽が好きですか。", {
      options: ["クラシックとジャズ", "歌", "スポーツ"],
      answerIndex: 0,
      explanation: "Đoạn văn nói クラシックもジャズも好きです。",
    }),
    question("ミラーさんは歌が上手ですか。", {
      options: ["はい、上手です。", "いいえ、下手です。", "わかりません。"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 歌が下手ですから。",
    }),
    question("どうしてカラオケへ行きませんか。", {
      options: ["音楽が嫌いですから", "時間がありませんから", "歌が下手ですから"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 歌が下手ですから、カラオケへ行きません。",
    }),
    question("日曜日は時々どこへ行きますか。", {
      options: ["コンサート", "カラオケ", "図書館"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 日曜日は、時々コンサートへ行きます。",
    }),
    question("来週の日曜日は、どうしてコンサートへ行きませんか。", {
      options: ["お金がありませんから", "約束がありますから", "歌が下手ですから"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 約束がありますから、コンサートへ行きません。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "9",
  level: "N5",
  category: "exercises",
  lessonNumber: 9,
  title: "Ngữ pháp bài 9 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;