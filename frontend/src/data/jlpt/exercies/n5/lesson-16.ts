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

const readingPassage = `お金の出し方

まず、キャッシュカードを入れます。

次に、暗証番号を押します。

それから、金額を押して、確認ボタンを押します。

最後に、お金とカードを取ります。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("朝ごはんを食べ（　）、会社へ行きます。", {
      options: ["て", "で", "に", "を"],
      answerIndex: 0,
      explanation: "Nối hai hành động liên tiếp: V1て、V2. 食べます → 食べて.",
    }),
    question("シャワーを浴び（　）、寝ます。", {
      options: ["から", "てから", "てが", "ては"],
      answerIndex: 1,
      explanation: "Vてから: sau khi làm V xong thì làm việc tiếp theo.",
    }),
    question("この部屋は広（　）、明るいです。", {
      options: ["くて", "で", "に", "な"],
      answerIndex: 0,
      explanation: "Tính từ い nối câu: bỏ い + くて (広い → 広くて).",
    }),
    question("ミラーさんは親切（　）、いい人です。", {
      options: ["くて", "で", "に", "な"],
      answerIndex: 1,
      explanation: "Tính từ な / danh từ nối câu: thêm で (親切 → 親切で).",
    }),
    question("ミラーさんは頭（　）いいです。", {
      options: ["を", "が", "に", "で"],
      answerIndex: 1,
      explanation: "Mẫu N1はN2が + tính từ: 頭がいいです (thông minh).",
    }),
    question("大阪から京都まで（　）行きますか。", {
      options: ["どう", "どうやって", "どの", "どれ"],
      answerIndex: 1,
      explanation: "どうやって hỏi cách thức/phương tiện đi đến nơi nào đó.",
    }),
    question("「のりかえます」はどんな意味ですか。", {
      options: ["Lên (xe)", "Xuống (xe)", "Chuyển (tàu/xe)", "Đỗ xe"],
      answerIndex: 2,
      explanation: "乗り換えます nghĩa là “chuyển tàu/xe”.",
    }),
    question("「押します」のて形はどれですか。", {
      options: ["押いて", "押して", "押って", "押んで"],
      answerIndex: 1,
      explanation: "Nhóm I: đuôi し → して (押します → 押して).",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("朝起き（_____）、顔を洗います。", {
      answer: "て",
      explanation: "起きます (nhóm II) → 起きて.",
    }),
    question("電車に乗っ（_____）、会社へ行きます。", {
      answer: "て",
      explanation: "乗ります → 乗って.",
    }),
    question("この車は小さ（_____）、安いです。", {
      answer: "くて",
      explanation: "小さい → 小さくて.",
    }),
    question("田中さんは元気（_____）、親切です。", {
      answer: "で",
      explanation: "Tính từ な: 元気 → 元気で.",
    }),
    question("手を洗っ（_____）、ごはんを食べます。", {
      answer: "てから",
      explanation: "Vてから: sau khi làm xong ~.",
    }),
    question("山田さんは背（_____）高いです。", {
      answer: "が",
      explanation: "N1はN2が + tính từ.",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "朝ごはんを食べてから会社へ行きます",
      tokens: ["から", "食べて", "を", "朝ごはん", "会社", "へ", "行きます"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "電車に乗って東京へ行きます",
      tokens: ["乗って", "に", "電車", "東京", "へ", "行きます"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "この部屋は広くて明るいです",
      tokens: ["広くて", "明るいです", "は", "部屋", "この"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ミラーさんは背が高いです",
      tokens: ["が", "背", "高いです", "は", "ミラーさん"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "シャワーを浴びてから寝ます",
      tokens: ["浴びて", "を", "シャワー", "から", "寝ます"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "田中さんは頭がいいです",
      tokens: ["いいです", "が", "頭", "は", "田中さん"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi ăn sáng rồi đi làm.", {
      answer: "朝ごはんを食べて、会社へ行きます。",
      acceptedAnswers: [
        "朝ごはんを食べて会社へ行きます。",
        "朝ごはんを食べてから、会社へ行きます。",
        "朝ごはんを食べてから会社へ行きます。",
      ],
    }),
    question("Sau khi tắm xong tôi đi ngủ.", {
      answer: "シャワーを浴びてから、寝ます。",
      acceptedAnswers: ["シャワーを浴びてから寝ます。"],
    }),
    question("Căn phòng này rộng và sáng.", {
      answer: "この部屋は広くて、明るいです。",
      acceptedAnswers: ["この部屋は広くて明るいです。"],
    }),
    question("Anh Miller cao.", {
      answer: "ミラーさんは背が高いです。",
      acceptedAnswers: ["ミラーさんは背が高いです。"],
    }),
    question("Tôi đi tàu điện rồi xuống ở ga Tokyo.", {
      answer: "電車に乗って、東京駅で降ります。",
      acceptedAnswers: ["電車に乗って東京駅で降ります。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("最初に何をしますか。", {
      options: ["暗証番号を押します", "カードを入れます", "お金を出します"],
      answerIndex: 1,
      explanation: "Đoạn văn nói まず、キャッシュカードを入れます。",
    }),
    question("カードを入れてから、何をしますか。", {
      options: ["暗証番号を押します", "金額を押します", "お金を取ります"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 次に、暗証番号を押します。",
    }),
    question("金額を押してから、何を押しますか。", {
      options: ["カード", "確認ボタン", "暗証番号"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 金額を押して、確認ボタンを押します。",
    }),
    question("最後に何をしますか。", {
      options: ["お金とカードを取ります", "暗証番号を押します", "カードを入れます"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 最後に、お金とカードを取ります。",
    }),
    question("「まず」はどんな意味ですか。", {
      options: ["Đầu tiên", "Cuối cùng", "Tiếp theo"],
      answerIndex: 0,
      explanation: "まず nghĩa là “đầu tiên”, 次に là “tiếp theo”, 最後に là “cuối cùng”.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "16",
  level: "N5",
  category: "exercises",
  lessonNumber: 16,
  title: "Ngữ pháp bài 16 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;