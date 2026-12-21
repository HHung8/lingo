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

const readingPassage = `日曜日

日曜日の朝、わたしは公園へ行きました。公園で写真を撮りました。

昼は、友達と喫茶店でコーヒーを飲みました。それから、いっしょに映画を見ました。

夜は、うちでごはんを食べました。それから、手紙を書きました。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("ごはん（　）食べます。", {
      options: ["へ", "に", "を", "で"],
      answerIndex: 2,
      explanation: "を đánh dấu tân ngữ trực tiếp của ngoại động từ (ăn cơm).",
    }),
    question("図書館（　）本を読みます。", {
      options: ["を", "で", "へ", "が"],
      answerIndex: 1,
      explanation: "で chỉ nơi diễn ra hành động (đọc sách ở thư viện).",
    }),
    question("A：何（　）飲みますか。B：コーヒーを飲みます。", {
      options: ["を", "で", "も", "は"],
      answerIndex: 0,
      explanation: "何を + động từ dùng để hỏi “làm gì / ăn gì / uống gì”.",
    }),
    question("いっしょにお茶を飲み（　）。（lời mời）", {
      options: ["ません", "ました", "ませんか", "ましょう"],
      answerIndex: 2,
      explanation: "Vませんか dùng để mời ai đó cùng làm gì.",
    }),
    question("A：いっしょに昼ごはんを食べませんか。B：ええ、食べ（　）。", {
      options: ["ません", "ませんでした", "ました", "ましょう"],
      answerIndex: 3,
      explanation: "Đồng ý lời mời bằng ええ、Vましょう (“vâng, cùng ăn nhé”).",
    }),
    question("A：きのう、何をしましたか。B：デパートで靴を（　）。", {
      options: ["買います", "買いました", "買いません", "買いましょう"],
      answerIndex: 1,
      explanation: "きのう là quá khứ nên dùng 買いました。",
    }),
    question("公園で写真を（　）。", {
      options: ["書きます", "読みます", "聞きます", "撮ります"],
      answerIndex: 3,
      explanation: "写真を撮ります nghĩa là “chụp ảnh”.",
    }),
    question("A：いっしょにお昼ごはんを食べませんか。B：（　）。（đồng ý）", {
      options: [
        "ええ、食べましょう。",
        "ええ、食べません。",
        "はい、食べませんでした。",
        "いいえ、食べましょう。",
      ],
      answerIndex: 0,
      explanation: "Câu đồng ý lời mời là ええ、食べましょう。",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("毎朝、パン（_____）食べます。", {
      answer: "を",
    }),
    question("喫茶店（_____）コーヒーを飲みます。", {
      answer: "で",
      explanation: "で chỉ nơi diễn ra hành động.",
    }),
    question("A：いっしょに公園へ行き（_____）。B：ええ、行きましょう。", {
      answer: "ませんか",
    }),
    question("A：いっしょに食べませんか。B：ええ、食べ（_____）。", {
      answer: "ましょう",
    }),
    question("A：きのう、何をしましたか。B：デパートで靴を買い（_____）。", {
      answer: "ました",
    }),
    question("A：（_____）をしますか。B：手紙を書きます。", {
      answer: "何",
      acceptedAnswers: ["なに"],
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ごはんを食べます",
      tokens: ["を", "食べます", "ごはん"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "図書館で本を読みます",
      tokens: ["で", "本", "を", "図書館", "読みます"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "いっしょにお茶を飲みませんか",
      tokens: ["飲みませんか", "お茶", "いっしょに", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "公園で写真を撮りましょう",
      tokens: ["撮りましょう", "写真", "公園", "で", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "何を食べますか",
      tokens: ["食べますか", "何", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "デパートで靴を買いました",
      tokens: ["買いました", "デパート", "靴", "で", "を"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi ăn cơm.", {
      answer: "ごはんを食べます。",
      acceptedAnswers: ["わたしはごはんを食べます。", "私はごはんを食べます。"],
    }),
    question("Tôi đọc sách ở thư viện.", {
      answer: "図書館で本を読みます。",
      acceptedAnswers: ["わたしは図書館で本を読みます。", "私は図書館で本を読みます。"],
    }),
    question("Chúng ta cùng uống trà nhé?", {
      answer: "いっしょにお茶を飲みませんか。",
      acceptedAnswers: ["いっしょにお茶を飲みませんか？"],
    }),
    question("Chúng ta cùng chụp ảnh ở công viên đi.", {
      answer: "公園で写真を撮りましょう。",
      acceptedAnswers: ["いっしょに公園で写真を撮りましょう。", "いっしょに公園で写真を撮りましょうか。"],
    }),
    question("Hôm qua tôi đã mua giày ở cửa hàng bách hóa.", {
      answer: "きのうデパートで靴を買いました。",
      acceptedAnswers: [
        "きのうデパートでくつを買いました。",
        "昨日デパートで靴を買いました。",
        "昨日デパートでくつを買いました。",
        "わたしはきのうデパートで靴を買いました。",
        "私は昨日デパートで靴を買いました。",
      ],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("公園で何をしましたか。", {
      options: ["写真を撮りました", "本を読みました", "手紙を書きました"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 公園で写真を撮りました。",
    }),
    question("だれと喫茶店でコーヒーを飲みましたか。", {
      options: ["家族", "友達", "一人"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 友達と喫茶店でコーヒーを飲みました。",
    }),
    question("喫茶店のあと、何をしましたか。", {
      options: ["買い物をしました", "映画を見ました", "うちへ帰りました"],
      answerIndex: 1,
      explanation: "Đoạn văn nói それから、いっしょに映画を見ました。",
    }),
    question("夜、うちで何を食べましたか。", {
      options: ["パン", "ごはん", "魚"],
      answerIndex: 1,
      explanation: "Đoạn văn nói うちでごはんを食べました。",
    }),
    question("夜ごはんのあと、何をしましたか。", {
      options: ["手紙を書きました", "映画を見ました", "写真を撮りました"],
      answerIndex: 0,
      explanation: "Đoạn văn nói それから、手紙を書きました。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "6",
  level: "N5",
  category: "exercises",
  lessonNumber: 6,
  title: "Ngữ pháp bài 6 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;