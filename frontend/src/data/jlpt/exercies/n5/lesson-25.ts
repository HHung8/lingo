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

const readingPassage = `もしお金があったら

もしお金がたくさんあったら、わたしは世界旅行をします。そして、大きい家を買います。

でも、お金がなくても、わたしは幸せです。友達と家族がいますから。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("雨が降っ（　）、行きません。", {
      options: ["たら", "ても", "ので", "ながら"],
      answerIndex: 0,
      explanation: "Vたら: nếu ~ thì ~ (điều kiện).",
    }),
    question("お金があっ（　）、世界旅行をします。", {
      options: ["ても", "たら", "のに", "から"],
      answerIndex: 1,
      explanation: "あります → あったら: nếu có tiền thì ~.",
    }),
    question("駅に着い（　）、電話をください。", {
      options: ["て", "たら", "ても", "ので"],
      answerIndex: 1,
      explanation: "Vたら cũng dùng khi “sau khi/khi ~ xong thì ~”.",
    }),
    question("安かっ（　）、買います。", {
      options: ["て", "たら", "ても", "ので"],
      answerIndex: 1,
      explanation: "Tính từ い: bỏ い + かったら (安い → 安かったら).",
    }),
    question("雨が降っ（　）、行きます。", {
      options: ["たら", "ても", "から", "ので"],
      answerIndex: 1,
      explanation: "Vても: dù ~ cũng ~ (kết quả trái với dự đoán).",
    }),
    question("いくら考え（　）、わかりません。", {
      options: ["たら", "ても", "ので", "から"],
      answerIndex: 1,
      explanation: "いくら + Vても: dù ~ thế nào cũng ~.",
    }),
    question("日曜日（　）、働かなければなりません。", {
      options: ["でも", "だったら", "なら", "で"],
      answerIndex: 0,
      explanation: "Danh từ + でも: dù là ~ cũng ~.",
    }),
    question("「もし」はどんな意味ですか。", {
      options: ["Nếu", "Rất", "Chắc chắn", "Một chút"],
      answerIndex: 0,
      explanation: "もし nghĩa là “nếu”, thường đi với ～たら.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("時間が（_____）、手伝ってください。", {
      answer: "あったら",
      explanation: "あります → あったら.",
    }),
    question("安かっ（_____）、買います。", {
      answer: "たら",
      explanation: "Tính từ い + かったら.",
    }),
    question("雨が降っ（_____）、試合をします。", {
      answer: "ても",
      explanation: "Vても: dù trời mưa cũng ~.",
    }),
    question("暇だっ（_____）、遊びに来てください。", {
      answer: "たら",
      explanation: "Tính từ な: 暇だったら (nếu rảnh).",
    }),
    question("高く（_____）、買います。", {
      answer: "ても",
      explanation: "Tính từ い + くても: dù đắt cũng ~.",
    }),
    question("「飲みます」のたら形は「飲んだ（_____）」です。", {
      answer: "ら",
      explanation: "Thể た + ら.",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "雨が降ったら行きません",
      tokens: ["が", "雨", "降ったら", "行きません"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "お金があったら旅行します",
      tokens: ["が", "お金", "あったら", "旅行します"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "駅に着いたら電話をください",
      tokens: ["に", "駅", "着いたら", "電話", "を", "ください"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "安くても買いません",
      tokens: ["安くても", "買いません"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "雨が降っても行きます",
      tokens: ["が", "雨", "降っても", "行きます"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日曜日でも働きます",
      tokens: ["でも", "日曜日", "働きます"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Nếu trời mưa thì tôi không đi.", {
      answer: "雨が降ったら、行きません。",
      acceptedAnswers: ["雨が降ったら行きません。", "雨が降ったら、わたしは行きません。"],
    }),
    question("Nếu có tiền thì tôi sẽ đi du lịch.", {
      answer: "お金があったら、旅行します。",
      acceptedAnswers: ["お金があったら旅行します。"],
    }),
    question("Khi đến ga, hãy gọi điện cho tôi.", {
      answer: "駅に着いたら、電話をください。",
      acceptedAnswers: ["駅に着いたら電話をください。", "駅に着いたら、電話してください。", "駅に着いたら電話してください。"],
    }),
    question("Dù trời mưa tôi vẫn đi.", {
      answer: "雨が降っても、行きます。",
      acceptedAnswers: ["雨が降っても行きます。"],
    }),
    question("Dù rẻ tôi cũng không mua.", {
      answer: "安くても、買いません。",
      acceptedAnswers: ["安くても買いません。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("お金がたくさんあったら、何をしますか。", {
      options: ["世界旅行をします", "仕事をやめます", "寝ます"],
      answerIndex: 0,
      explanation: "Đoạn văn nói もしお金がたくさんあったら、わたしは世界旅行をします。",
    }),
    question("そして、何を買いますか。", {
      options: ["小さい車", "大きい家", "高い時計"],
      answerIndex: 1,
      explanation: "Đoạn văn nói そして、大きい家を買います。",
    }),
    question("お金がなくても、この人は幸せですか。", {
      options: ["いいえ", "はい", "わかりません"],
      answerIndex: 1,
      explanation: "Đoạn văn nói お金がなくても、わたしは幸せです。",
    }),
    question("どうして幸せですか。", {
      options: ["仕事がありますから", "家が大きいですから", "友達と家族がいますから"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 友達と家族がいますから。",
    }),
    question("「もし」はどんな意味ですか。", {
      options: ["Rất", "Nếu", "Chắc chắn"],
      answerIndex: 1,
      explanation: "もし nghĩa là “nếu”.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "25",
  level: "N5",
  category: "exercises",
  lessonNumber: 25,
  title: "Ngữ pháp bài 25 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;