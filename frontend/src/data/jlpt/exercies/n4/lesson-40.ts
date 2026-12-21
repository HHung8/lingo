
import type {
  ExerciseQuestion,
  ExerciseSection,
  JlptContentLesson,
} from "../../../../types";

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

const readingPassage = `
わたしは来月、日本へ旅行する予定です。
初めて日本へ行くので、わからないことがたくさんあります。
日本の電車は便利だと聞きましたが、切符の買い方がよくわかりません。
駅で駅員に聞いてみようと思っています。

日本へ行ったら、京都へ行ってみたいです。
京都には有名なお寺やきれいな庭がたくさんあるそうです。
どのくらい時間がかかるか、まだ調べていません。

また、日本料理もいろいろ食べてみたいです。
友達に何がおいしいか聞いてみました。
友達は「すしやラーメンがおいしいよ」と教えてくれました。

旅行の前に、ホテルの予約ができているかどうか確認します。
飛行機の時間ももう一度調べておこうと思います。
日本でいろいろな経験をしてみたいです。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("田中さんが来る（　　　）、知っていますか。", {
      options: ["かどうか", "から", "ので", "のに"],
      answerIndex: 0,
      answer: "かどうか",
      explanation:
        "～かどうか: có… hay không. Dùng để diễn đạt câu hỏi gián tiếp dạng có/không.",
    }),
    question("どこで切符を買う（　　　）、教えてください。", {
      options: ["か", "ので", "のに", "ても"],
      answerIndex: 0,
      answer: "か",
      explanation:
        "Từ để hỏi + ～か: dùng để tạo câu hỏi gián tiếp. どこで買うか: mua ở đâu.",
    }),
    question("この料理を食べて（　　　）と思います。", {
      options: ["みよう", "しまおう", "おこう", "いよう"],
      answerIndex: 0,
      answer: "みよう",
      explanation:
        "～てみます: thử làm việc gì đó. Thể ý chí của みます là みよう.",
    }),
    question("この服が似合う（　　　）、着てみます。", {
      options: ["かどうか", "ので", "のに", "ながら"],
      answerIndex: 0,
      answer: "かどうか",
      explanation:
        "似合うかどうか: có hợp hay không. Sau đó dùng 着てみます để nói thử mặc.",
    }),
    question("何時に会議が始まる（　　　）、わかりません。", {
      options: ["か", "かどうか", "ので", "のに"],
      answerIndex: 0,
      answer: "か",
      explanation:
        "何時に～か: không biết cuộc họp bắt đầu lúc mấy giờ. Từ để hỏi + か.",
    }),
    question("この機械が使える（　　　）、調べてみます。", {
      options: ["かどうか", "から", "のに", "ながら"],
      answerIndex: 0,
      answer: "かどうか",
      explanation:
        "使えるかどうか: có thể sử dụng được hay không.",
    }),
    question("日本の着物を着て（　　　）たいです。", {
      options: ["み", "しまい", "おき", "あり"],
      answerIndex: 0,
      answer: "み",
      explanation:
        "～てみたいです: muốn thử làm việc gì đó. 着てみたいです: muốn thử mặc.",
    }),
    question("どちらの電車に乗ればいい（　　　）、駅員に聞きます。", {
      options: ["か", "ので", "のに", "ても"],
      answerIndex: 0,
      answer: "か",
      explanation:
        "どちらの電車に乗ればいいか: nên đi chuyến tàu nào. Từ để hỏi + か.",
    }),
    question("この店の料理がおいしい（　　　）、食べてみます。", {
      options: ["かどうか", "のに", "から", "ながら"],
      answerIndex: 0,
      answer: "かどうか",
      explanation:
        "おいしいかどうか: có ngon hay không.",
    }),
    question("日本へ行ったら、富士山に登って（　　　）たいです。", {
      options: ["み", "しまい", "おき", "あり"],
      answerIndex: 0,
      answer: "み",
      explanation:
        "登ってみたいです: muốn thử leo núi Phú Sĩ.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("彼が来る＿＿＿＿どうか、わかりません。", {
      answer: "か",
      acceptedAnswers: ["か"],
      explanation:
        "～かどうか: có đến hay không.",
    }),
    question("どこに住んでいる＿＿＿＿、知っていますか。", {
      answer: "か",
      acceptedAnswers: ["か"],
      explanation:
        "どこに住んでいるか: biết người đó sống ở đâu không.",
    }),
    question("この料理を食べて＿＿＿＿ます。", {
      answer: "み",
      acceptedAnswers: ["み"],
      explanation:
        "食べてみます: thử ăn.",
    }),
    question("この靴が大きい＿＿＿＿どうか、履いてみます。", {
      answer: "か",
      acceptedAnswers: ["か"],
      explanation:
        "大きいかどうか: có rộng/lớn hay không.",
    }),
    question("何時に駅へ行けばいい＿＿＿＿、教えてください。", {
      answer: "か",
      acceptedAnswers: ["か"],
      explanation:
        "何時に行けばいいか: nên đến ga lúc mấy giờ.",
    }),
    question("日本の温泉に入って＿＿＿＿たいです。", {
      answer: "み",
      acceptedAnswers: ["み"],
      explanation:
        "入ってみたいです: muốn thử tắm suối nước nóng.",
    }),
    question("このパソコンが使える＿＿＿＿どうか、確認します。", {
      answer: "か",
      acceptedAnswers: ["か"],
      explanation:
        "使えるかどうか: có thể sử dụng được hay không.",
    }),
    question("誰がこの絵を描いた＿＿＿＿、知っていますか。", {
      answer: "か",
      acceptedAnswers: ["か"],
      explanation:
        "誰が描いたか: biết ai đã vẽ bức tranh này không.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp: Tôi không biết anh ấy có đến hay không.", {
      tokens: ["彼が", "来るかどうか", "わかりません。"],
      answer: "彼が来るかどうかわかりません。",
      explanation:
        "～かどうか: có… hay không.",
    }),
    question("Sắp xếp: Tôi muốn thử ăn món ăn Nhật Bản.", {
      tokens: ["日本料理を", "食べてみたいです。"],
      answer: "日本料理を食べてみたいです。",
      explanation:
        "Vてみたいです: muốn thử làm việc gì đó.",
    }),
    question("Sắp xếp: Bạn có biết nhà hàng ở đâu không?", {
      tokens: ["レストランが", "どこにあるか", "知っていますか。"],
      answer: "レストランがどこにあるか知っていますか。",
      explanation:
        "どこにあるか: ở đâu. Từ để hỏi + か.",
    }),
    question("Sắp xếp: Tôi sẽ thử hỏi giáo viên.", {
      tokens: ["先生に", "聞いてみます。"],
      answer: "先生に聞いてみます。",
      explanation:
        "聞いてみます: thử hỏi.",
    }),
    question("Sắp xếp: Tôi muốn biết chuyến tàu khởi hành lúc mấy giờ.", {
      tokens: ["電車が", "何時に出発するか", "知りたいです。"],
      answer: "電車が何時に出発するか知りたいです。",
      explanation:
        "何時に出発するか: khởi hành lúc mấy giờ.",
    }),
    question("Sắp xếp: Tôi sẽ kiểm tra xem cửa hàng có mở cửa hay không.", {
      tokens: ["店が", "開いているかどうか", "調べます。"],
      answer: "店が開いているかどうか調べます。",
      explanation:
        "開いているかどうか: có đang mở cửa hay không.",
    }),
    question("Sắp xếp: Tôi muốn thử mặc bộ kimono này.", {
      tokens: ["この着物を", "着てみたいです。"],
      answer: "この着物を着てみたいです。",
      explanation:
        "着てみたいです: muốn thử mặc.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Tôi không biết ngày mai trời có mưa hay không.", {
      answer: "明日雨が降るかどうかわかりません。",
      acceptedAnswers: [
        "明日雨が降るかどうかわかりません。",
        "明日雨が降るかどうかわかりません",
      ],
      explanation:
        "降るかどうか: có mưa hay không.",
    }),
    question("Bạn có biết nhà vệ sinh ở đâu không?", {
      answer: "トイレがどこにあるか知っていますか。",
      acceptedAnswers: [
        "トイレがどこにあるか知っていますか。",
        "トイレがどこにあるか知っていますか",
      ],
      explanation:
        "どこにあるか: ở đâu. Từ để hỏi + か.",
    }),
    question("Tôi muốn thử ăn sushi.", {
      answer: "すしを食べてみたいです。",
      acceptedAnswers: [
        "すしを食べてみたいです。",
        "寿司を食べてみたいです。",
        "すしを食べてみたいです",
      ],
      explanation:
        "食べてみたいです: muốn thử ăn.",
    }),
    question("Tôi sẽ thử hỏi nhân viên nhà ga.", {
      answer: "駅員に聞いてみます。",
      acceptedAnswers: [
        "駅員に聞いてみます。",
        "駅員に聞いてみます",
      ],
      explanation:
        "聞いてみます: thử hỏi.",
    }),
    question("Tôi muốn biết cuộc họp bắt đầu lúc mấy giờ.", {
      answer: "会議が何時に始まるか知りたいです。",
      acceptedAnswers: [
        "会議が何時に始まるか知りたいです。",
        "会議が何時に始まるか知りたいです",
      ],
      explanation:
        "何時に始まるか: bắt đầu lúc mấy giờ.",
    }),
    question("Tôi sẽ kiểm tra xem khách sạn đã được đặt trước hay chưa.", {
      answer: "ホテルを予約したかどうか確認します。",
      acceptedAnswers: [
        "ホテルを予約したかどうか確認します。",
        "ホテルを予約したかどうか確認します",
      ],
      explanation:
        "予約したかどうか: đã đặt trước hay chưa.",
    }),
    question("Tôi muốn thử mặc bộ quần áo này.", {
      answer: "この服を着てみたいです。",
      acceptedAnswers: [
        "この服を着てみたいです。",
        "この服を着てみたいです",
      ],
      explanation:
        "着てみたいです: muốn thử mặc.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("筆者はいつ日本へ旅行する予定ですか。", {
      options: [
        "来週",
        "来月",
        "今年の終わり",
        "来年",
      ],
      answerIndex: 1,
      answer: "来月",
      explanation:
        "Bài đọc viết: 来月、日本へ旅行する予定です – tháng sau tác giả dự định đi du lịch Nhật Bản.",
    }),
    question("筆者はどうして少し心配していますか。", {
      options: [
        "日本へ行ったことがないから",
        "日本語を話したくないから",
        "友達がいないから",
        "旅行のお金がないから",
      ],
      answerIndex: 0,
      answer: "日本へ行ったことがないから",
      explanation:
        "初めて日本へ行くので: vì đây là lần đầu tiên đến Nhật nên tác giả có nhiều điều chưa biết.",
    }),
    question("筆者は切符の買い方について、どうするつもりですか。", {
      options: [
        "友達に電話します。",
        "駅員に聞いてみます。",
        "切符を買いません。",
        "ホテルで聞きます。",
      ],
      answerIndex: 1,
      answer: "駅員に聞いてみます。",
      explanation:
        "Tác giả dự định thử hỏi nhân viên nhà ga về cách mua vé.",
    }),
    question("筆者は日本へ行ったら、どこへ行ってみたいですか。", {
      options: [
        "大阪",
        "東京",
        "京都",
        "北海道",
      ],
      answerIndex: 2,
      answer: "京都",
      explanation:
        "Bài đọc viết: 京都へ行ってみたいです – tác giả muốn thử đến Kyoto.",
    }),
    question("筆者は日本料理について、誰に聞いてみましたか。", {
      options: [
        "先生",
        "駅員",
        "友達",
        "家族",
      ],
      answerIndex: 2,
      answer: "友達",
      explanation:
        "Tác giả đã hỏi bạn bè xem món ăn nào ngon.",
    }),
    question("友達は何がおいしいと言いましたか。", {
      options: [
        "てんぷらやうどん",
        "すしやラーメン",
        "カレーやパン",
        "そばやおにぎり",
      ],
      answerIndex: 1,
      answer: "すしやラーメン",
      explanation:
        "Bạn của tác giả nói sushi và ramen rất ngon.",
    }),
    question("筆者は旅行の前に何を確認するつもりですか。", {
      options: [
        "ホテルの予約ができているかどうか",
        "友達が来るかどうか",
        "京都の天気だけ",
        "日本語の試験の日",
      ],
      answerIndex: 0,
      answer: "ホテルの予約ができているかどうか",
      explanation:
        "Tác giả dự định kiểm tra xem khách sạn đã được đặt trước hay chưa.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "40",
  level: "N5",
  category: "exercises",
  lessonNumber: 40,
  title: "Ngữ pháp bài 40 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
