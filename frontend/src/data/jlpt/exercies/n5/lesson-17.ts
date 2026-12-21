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

const readingPassage = `病院で

ミラーさんは昨日から熱があります。今日は会社を休んで、病院へ行きました。

お医者さんは「今晩はおふろに入らないでください。毎日薬を飲まなければなりません。それから、早く寝てください。明日は会社へ行かなくてもいいです」と言いました。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("「書きます」のない形はどれですか。", {
      options: ["書きない", "書かない", "書くない", "書いない"],
      answerIndex: 1,
      explanation: "Nhóm I: đuôi き → か + ない (書きます → 書かない).",
    }),
    question("「買います」のない形はどれですか。", {
      options: ["買わない", "買あない", "買いない", "買うない"],
      answerIndex: 0,
      explanation: "Nhóm I: đuôi い → わ + ない (買います → 買わない), không phải あ.",
    }),
    question("ここで写真を撮ら（　）ください。", {
      options: ["ないで", "なくて", "ないに", "なければ"],
      answerIndex: 0,
      explanation: "Vないでください: xin đừng làm ~.",
    }),
    question("約束を忘れ（　）ください。", {
      options: ["なくて", "ないで", "ません", "なければ"],
      answerIndex: 1,
      explanation: "忘れます (nhóm II) → 忘れない + で + ください.",
    }),
    question("明日までにレポートを出さ（　）なりません。", {
      options: ["なくても", "ないで", "なければ", "なくて"],
      answerIndex: 2,
      explanation: "Vなければなりません: phải làm ~ (nghĩa vụ).",
    }),
    question("明日は日曜日ですから、早く起き（　）いいです。", {
      options: ["なければ", "ないで", "なくても", "ません"],
      answerIndex: 2,
      explanation: "Vなくてもいいです: không cần làm ~ cũng được.",
    }),
    question("A：この薬を飲まなければなりませんか。B：いいえ、（　）。", {
      options: ["飲まなければなりません", "飲まなくてもいいです", "飲んではいけません", "飲んでください"],
      answerIndex: 1,
      explanation: "Phủ định của なければなりませんか: いいえ、Vなくてもいいです。",
    }),
    question("「しんぱいします」はどんな意味ですか。", {
      options: ["Lo lắng", "Quên", "Làm mất", "Trả tiền"],
      answerIndex: 0,
      explanation: "心配します nghĩa là “lo lắng”. 忘れます là “quên”, なくします là “làm mất”.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("ここでたばこを吸わ（_____）ください。", {
      answer: "ないで",
      explanation: "吸います → 吸わない + で.",
    }),
    question("傘を忘れ（_____）ください。", {
      answer: "ないで",
      explanation: "忘れます → 忘れない + で.",
    }),
    question("毎日薬を飲ま（_____）なりません。", {
      answer: "なければ",
      explanation: "Vなければなりません.",
    }),
    question("今日は仕事が休みですから、会社へ行か（_____）いいです。", {
      answer: "なくても",
      explanation: "Vなくてもいいです.",
    }),
    question("明日までに宿題を出さ（_____）。（phải nộp）", {
      answer: "なければなりません",
      acceptedAnswers: ["なければいけません"],
    }),
    question("熱がありますから、おふろに入ら（_____）ください。", {
      answer: "ないで",
      explanation: "入ります → 入らない + で.",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ここで写真を撮らないでください",
      tokens: ["撮らないで", "ください", "を", "写真", "で", "ここ"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "毎日薬を飲まなければなりません",
      tokens: ["飲ま", "なければ", "なりません", "薬", "を", "毎日"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "明日は来なくてもいいです",
      tokens: ["来なくても", "いいです", "は", "明日"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "パスポートをなくさないでください",
      tokens: ["を", "なくさないで", "ください", "パスポート"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日曜日は会社へ行かなくてもいいです",
      tokens: ["は", "行かなくても", "いいです", "日曜日", "会社", "へ"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "宿題を忘れないでください",
      tokens: ["を", "忘れないで", "ください", "宿題"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Xin đừng hút thuốc ở đây.", {
      answer: "ここでたばこを吸わないでください。",
      acceptedAnswers: ["たばこをここで吸わないでください。"],
    }),
    question("Tôi phải uống thuốc mỗi ngày.", {
      answer: "毎日薬を飲まなければなりません。",
      acceptedAnswers: [
        "薬を毎日飲まなければなりません。",
        "毎日薬を飲まなければいけません。",
        "わたしは毎日薬を飲まなければなりません。",
        "私は毎日薬を飲まなければなりません。",
      ],
    }),
    question("Ngày mai bạn không cần đến cũng được.", {
      answer: "明日は来なくてもいいです。",
      acceptedAnswers: ["明日来なくてもいいです。"],
    }),
    question("Xin đừng quên bài tập.", {
      answer: "宿題を忘れないでください。",
    }),
    question("Tôi phải nộp báo cáo trước ngày mai.", {
      answer: "明日までにレポートを出さなければなりません。",
      acceptedAnswers: [
        "明日までにレポートを出さなければいけません。",
        "わたしは明日までにレポートを出さなければなりません。",
        "私は明日までにレポートを出さなければなりません。",
      ],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("ミラーさんはいつから熱がありますか。", {
      options: ["今日から", "昨日から", "先週から"],
      answerIndex: 1,
      explanation: "Đoạn văn nói ミラーさんは昨日から熱があります。",
    }),
    question("今日、ミラーさんはどこへ行きましたか。", {
      options: ["会社", "病院", "うち"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 病院へ行きました。",
    }),
    question("お医者さんは何をしないでくださいと言いましたか。", {
      options: ["おふろに入ること", "薬を飲むこと", "早く寝ること"],
      answerIndex: 0,
      explanation: "Bác sĩ nói 今晩はおふろに入らないでください。",
    }),
    question("毎日何をしなければなりませんか。", {
      options: ["おふろに入ること", "薬を飲むこと", "会社へ行くこと"],
      answerIndex: 1,
      explanation: "Bác sĩ nói 毎日薬を飲まなければなりません。",
    }),
    question("明日、会社へ行かなければなりませんか。", {
      options: ["はい、行かなければなりません", "いいえ、行かなくてもいいです", "わかりません"],
      answerIndex: 1,
      explanation: "Bác sĩ nói 明日は会社へ行かなくてもいいです。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "17",
  level: "N5",
  category: "exercises",
  lessonNumber: 17,
  title: "Ngữ pháp bài 17 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;