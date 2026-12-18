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

const readingPassage = `わたしの趣味

わたしの趣味は音楽です。ピアノを弾くことができます。ギターはできません。

毎晩、寝るまえに、三十分ピアノを弾きます。日曜日は友達の家で歌を歌います。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("「書きます」の辞書形はどれですか。", {
      options: ["書き", "書く", "書かる", "書ける"],
      answerIndex: 1,
      explanation: "Nhóm I: đuôi い段 → う段 (書きます → 書く).",
    }),
    question("「食べます」の辞書形はどれですか。", {
      options: ["食べ", "食べる", "食べく", "食べす"],
      answerIndex: 1,
      explanation: "Nhóm II: bỏ ます + る (食べます → 食べる).",
    }),
    question("わたしは日本語を話す（　）ができます。", {
      options: ["の", "こと", "もの", "ところ"],
      answerIndex: 1,
      explanation: "Vることができます: có thể làm ~ (Vる là thể từ điển).",
    }),
    question("ミラーさんは漢字（　）できます。", {
      options: ["を", "が", "に", "で"],
      answerIndex: 1,
      explanation: "Danh từ + ができます: biết/có thể làm ~ (漢字ができます).",
    }),
    question("趣味は本を読む（　）です。", {
      options: ["の", "ます", "こと", "ない"],
      answerIndex: 2,
      explanation: "趣味は Vること です: sở thích là làm ~.",
    }),
    question("寝る（　）、歯を磨きます。", {
      options: ["まえ", "まえに", "あとで", "てから"],
      answerIndex: 1,
      explanation: "Vるまえに: trước khi làm ~.",
    }),
    question("食事の（　）、手を洗います。", {
      options: ["まえに", "あとで", "から", "まで"],
      answerIndex: 0,
      explanation: "Nのまえに: trước ~.",
    }),
    question("「しゅみ」はどんな意味ですか。", {
      options: ["Sở thích", "Công việc", "Gia đình", "Quê hương"],
      answerIndex: 0,
      explanation: "趣味 nghĩa là “sở thích”.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("わたしはピアノを弾く（_____）ができます。", {
      answer: "こと",
      explanation: "Vることができます.",
    }),
    question("ミラーさんは日本語（_____）できます。", {
      answer: "が",
      explanation: "Nができます.",
    }),
    question("趣味は絵を描く（_____）です。", {
      answer: "こと",
      explanation: "趣味は Vること です.",
    }),
    question("日本へ来る（_____）に、日本語を勉強しました。", {
      answer: "まえ",
      explanation: "Vるまえに: trước khi ~.",
    }),
    question("会議の（_____）に、資料を読みます。", {
      answer: "まえ",
      explanation: "Nのまえに: trước ~.",
    }),
    question("「話します」の辞書形は「話（_____）」です。", {
      answer: "す",
      explanation: "Nhóm I: し → す (話します → 話す).",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは泳ぐことができます",
      tokens: ["泳ぐ", "こと", "が", "できます", "は", "わたし"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "趣味は音楽を聞くことです",
      tokens: ["は", "音楽", "を", "聞く", "ことです", "趣味"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "寝るまえに本を読みます",
      tokens: ["に", "まえ", "寝る", "本", "を", "読みます"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "食事のまえに手を洗います",
      tokens: ["食事", "の", "まえに", "手", "を", "洗います"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ミラーさんはピアノができます",
      tokens: ["が", "ピアノ", "できます", "は", "ミラーさん"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ここでお金を換えることができます",
      tokens: ["を", "換える", "こと", "が", "できます", "お金", "ここ", "で"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi có thể bơi.", {
      answer: "泳ぐことができます。",
      acceptedAnswers: ["わたしは泳ぐことができます。", "私は泳ぐことができます。"],
    }),
    question("Sở thích của tôi là đọc sách.", {
      answer: "趣味は本を読むことです。",
      acceptedAnswers: ["わたしの趣味は本を読むことです。", "私の趣味は本を読むことです。"],
    }),
    question("Trước khi ngủ tôi đọc sách.", {
      answer: "寝るまえに、本を読みます。",
      acceptedAnswers: ["寝るまえに本を読みます。", "寝る前に、本を読みます。", "寝る前に本を読みます。"],
    }),
    question("Anh Miller có thể nói tiếng Nhật.", {
      answer: "ミラーさんは日本語を話すことができます。",
      acceptedAnswers: ["ミラーさんは日本語ができます。"],
    }),
    question("Trước bữa ăn tôi rửa tay.", {
      answer: "食事のまえに、手を洗います。",
      acceptedAnswers: ["食事のまえに手を洗います。", "食事の前に、手を洗います。", "食事の前に手を洗います。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("この人の趣味は何ですか。", {
      options: ["音楽", "スポーツ", "料理"],
      answerIndex: 0,
      explanation: "Đoạn văn nói わたしの趣味は音楽です。",
    }),
    question("この人ができないものは何ですか。", {
      options: ["ピアノ", "ギター", "歌"],
      answerIndex: 1,
      explanation: "Đoạn văn nói ギターはできません。",
    }),
    question("毎晩いつピアノを弾きますか。", {
      options: ["朝起きるまえに", "寝るまえに", "ごはんを食べるまえに"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 毎晩、寝るまえに、三十分ピアノを弾きます。",
    }),
    question("何分ピアノを弾きますか。", {
      options: ["十分", "三十分", "一時間"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 三十分ピアノを弾きます。",
    }),
    question("日曜日、どこで歌を歌いますか。", {
      options: ["会社", "友達の家", "学校"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 日曜日は友達の家で歌を歌います。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "18",
  level: "N5",
  category: "exercises",
  lessonNumber: 18,
  title: "Ngữ pháp bài 18 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;