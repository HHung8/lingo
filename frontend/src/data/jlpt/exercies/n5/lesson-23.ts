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

const readingPassage = `疲れたとき

わたしは疲れたとき、いつも近くの公園を歩きます。きれいな花を見ると、元気になります。

さびしいとき、友達に電話します。暇なとき、友達と映画を見に行きます。

道を渡るときは、車に気をつけます。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("図書館で本を借りる（　）、カードが要ります。", {
      options: ["とき", "ところ", "まえ", "から"],
      answerIndex: 0,
      explanation: "Thể thường + とき: khi ~ (Vるとき: khi làm ~).",
    }),
    question("暇な（　）、映画を見に行きます。", {
      options: ["もの", "とき", "から", "こと"],
      answerIndex: 1,
      explanation: "Tính từ な + な + とき (暇なとき), danh từ + の + とき.",
    }),
    question("このボタンを押す（　）、お釣りが出ます。", {
      options: ["と", "とき", "でも", "ながら"],
      answerIndex: 0,
      explanation: "Vると、~: hễ làm ~ thì (kết quả tự nhiên, tất yếu).",
    }),
    question("右へ回す（　）、ドアが開きます。", {
      options: ["を", "と", "に", "で"],
      answerIndex: 1,
      explanation: "Vると: hễ xoay sang phải thì cửa mở.",
    }),
    question("道を渡る（　）、右と左をよく見てください。", {
      options: ["とき", "ところ", "ほう", "あと"],
      answerIndex: 0,
      explanation: "Vるとき: khi (sắp/đang) làm ~.",
    }),
    question("さびしい（　）、友達に電話します。", {
      options: ["ところ", "とき", "まえ", "ように"],
      answerIndex: 1,
      explanation: "Tính từ い + とき: khi ~ (さびしいとき: khi buồn).",
    }),
    question("「道を渡ります」はどんな意味ですか。", {
      options: ["Qua đường", "Hỏi đường", "Đi bộ", "Rẽ"],
      answerIndex: 0,
      explanation: "道を渡ります nghĩa là “qua đường”.",
    }),
    question("「ひっこします」はどんな意味ですか。", {
      options: ["Chuyển nhà", "Chuyển tàu", "Đổi tiền", "Trả tiền"],
      answerIndex: 0,
      explanation: "引っ越します nghĩa là “chuyển nhà”.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("暇な（_____）、映画を見に行きます。", {
      answer: "とき",
      acceptedAnswers: ["時"],
      explanation: "Tính từ な + な + とき.",
    }),
    question("この道をまっすぐ行く（_____）、右に銀行があります。", {
      answer: "と",
      explanation: "Vると: hễ đi thẳng thì ~.",
    }),
    question("傘がない（_____）、貸してください。", {
      answer: "とき",
      acceptedAnswers: ["時"],
      explanation: "Thể thường + とき.",
    }),
    question("朝ごはんを食べる（_____）、新聞を読みます。", {
      answer: "とき",
      acceptedAnswers: ["時"],
      explanation: "Vるとき: khi làm ~.",
    }),
    question("左へ回す（_____）、ドアが開きます。", {
      answer: "と",
      explanation: "Vると: kết quả tất yếu.",
    }),
    question("道を渡る（_____）、気をつけてください。", {
      answer: "とき",
      acceptedAnswers: ["時"],
      explanation: "Vるとき: khi qua đường.",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "暇なとき映画を見に行きます",
      tokens: ["暇な", "とき", "映画", "を", "見に", "行きます"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "このボタンを押すとお釣りが出ます",
      tokens: ["を", "この", "ボタン", "押す", "と", "お釣り", "が", "出ます"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "道を渡るとき気をつけてください",
      tokens: ["を", "道", "渡る", "とき", "気をつけて", "ください"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "まっすぐ行くと駅があります",
      tokens: ["まっすぐ", "行く", "と", "駅", "が", "あります"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "さびしいとき友達に電話します",
      tokens: ["とき", "さびしい", "友達", "に", "電話します"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "右へ回すとドアが開きます",
      tokens: ["へ", "右", "回す", "と", "ドア", "が", "開きます"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Khi rảnh tôi đi xem phim.", {
      answer: "暇なとき、映画を見に行きます。",
      acceptedAnswers: [
        "暇なとき映画を見に行きます。",
        "ひまなとき、映画を見に行きます。",
        "ひまなとき映画を見に行きます。",
        "暇なときは、映画を見に行きます。",
      ],
    }),
    question("Ấn nút này thì tiền thừa sẽ ra.", {
      answer: "このボタンを押すと、お釣りが出ます。",
      acceptedAnswers: ["このボタンを押すとお釣りが出ます。", "このボタンを押すと、おつりが出ます。"],
    }),
    question("Khi qua đường xin hãy chú ý.", {
      answer: "道を渡るとき、気をつけてください。",
      acceptedAnswers: ["道を渡るとき気をつけてください。", "道を渡るときは、気をつけてください。"],
    }),
    question("Đi thẳng thì bên phải có ngân hàng.", {
      answer: "まっすぐ行くと、右に銀行があります。",
      acceptedAnswers: ["まっすぐ行くと右に銀行があります。"],
    }),
    question("Khi buồn tôi gọi điện cho bạn.", {
      answer: "さびしいとき、友達に電話します。",
      acceptedAnswers: ["さびしいとき友達に電話します。", "さびしいときは、友達に電話します。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("疲れたとき、何をしますか。", {
      options: ["映画を見ます", "公園を歩きます", "寝ます"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 疲れたとき、いつも近くの公園を歩きます。",
    }),
    question("きれいな花を見ると、どうなりますか。", {
      options: ["悲しくなります", "眠くなります", "元気になります"],
      answerIndex: 2,
      explanation: "Đoạn văn nói きれいな花を見ると、元気になります。",
    }),
    question("さびしいとき、何をしますか。", {
      options: ["一人で寝ます", "友達に電話します", "本を読みます"],
      answerIndex: 1,
      explanation: "Đoạn văn nói さびしいとき、友達に電話します。",
    }),
    question("暇なとき、友達と何をしますか。", {
      options: ["映画を見に行きます", "買い物をします", "勉強します"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 暇なとき、友達と映画を見に行きます。",
    }),
    question("道を渡るとき、何に気をつけますか。", {
      options: ["犬", "人", "車"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 道を渡るときは、車に気をつけます。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "23",
  level: "N5",
  category: "exercises",
  lessonNumber: 23,
  title: "Ngữ pháp bài 23 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;