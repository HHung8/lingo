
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

const readingPassage = `なくした財布

きのう、わたしは駅で財布をなくしてしまいました。
財布の中にはお金とカードが入っていました。

駅員さんに聞きましたが、財布はまだ見つかっていません。
とても困っています。

家へ帰ると、母が「どうしたんですか」と聞きました。
わたしは「財布をなくしてしまったんです」と言いました。

母は「交番へ行ったらどうですか」と言いました。
あした、もう一度駅へ行ってみます。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("ドアが（　）。", {
      options: ["開いています", "開けています", "開きます", "開けました"],
      answerIndex: 0,
      explanation: "ドアが開いています: Cửa đang mở (trạng thái kết quả của việc mở cửa).",
    }),
    question("窓が（　）。", {
      options: ["閉めています", "閉まっています", "閉めました", "閉めます"],
      answerIndex: 1,
      explanation: "閉まっています: Cửa sổ đang đóng. 閉まる là tự động từ.",
    }),
    question("財布をなくして（　）。", {
      options: ["います", "しまいました", "あります", "おきました"],
      answerIndex: 1,
      explanation: "～てしまいました diễn tả việc không mong muốn đã xảy ra: lỡ làm mất ví.",
    }),
    question("宿題を全部して（　）。", {
      options: ["しまいました", "います", "みました", "おきました"],
      answerIndex: 0,
      explanation: "～てしまいました cũng diễn tả hành động đã hoàn thành hết.",
    }),
    question("電車が止まって（　）。", {
      options: ["います", "しまいます", "みます", "ください"],
      answerIndex: 0,
      explanation: "止まっています: Tàu đang dừng (trạng thái kết quả).",
    }),
    question("大切な書類を忘れて（　）。", {
      options: ["しまいました", "あります", "います", "みます"],
      answerIndex: 0,
      explanation: "忘れてしまいました: Tôi lỡ quên mất tài liệu quan trọng rồi.",
    }),
    question("窓が開いて（　）から、寒いです。", {
      options: ["います", "しまいます", "ください", "みます"],
      answerIndex: 0,
      explanation: "開いています: Cửa sổ đang mở, diễn tả trạng thái hiện tại.",
    }),
    question("「財布をなくしてしまいました」はどんな意味ですか。", {
      options: [
        "Tôi đã tìm thấy ví",
        "Tôi lỡ làm mất ví rồi",
        "Tôi đang mua ví",
        "Tôi sẽ mua ví",
      ],
      answerIndex: 1,
      explanation: "～てしまいました diễn tả sự tiếc nuối hoặc việc không mong muốn đã xảy ra.",
    }),
    question("「しまいました」の普通形はどれですか。", {
      options: ["しまう", "しまった", "しまって", "しまい"],
      answerIndex: 1,
      explanation: "しまいました là dạng lịch sự quá khứ; dạng thông thường là しまった.",
    }),
    question("「食べてしまいました」の意味はどれですか。", {
      options: [
        "Đang ăn",
        "Ăn thử",
        "Đã ăn hết / lỡ ăn mất",
        "Sắp ăn",
      ],
      answerIndex: 2,
      explanation: "Vてしまいました có thể diễn tả hành động đã hoàn thành hoặc điều đáng tiếc.",
    }),
  ]),

  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("ドアが開い（_____）。", {
      answer: "ています",
      explanation: "開いています: Cửa đang mở.",
    }),
    question("窓が閉まっ（_____）。", {
      answer: "ています",
      explanation: "閉まっています: Cửa sổ đang đóng.",
    }),
    question("財布をなくし（_____）。", {
      answer: "てしまいました",
      explanation: "なくしてしまいました: Lỡ làm mất ví rồi.",
    }),
    question("宿題を全部し（_____）。", {
      answer: "てしまいました",
      explanation: "してしまいました: Đã làm xong toàn bộ bài tập.",
    }),
    question("電車が止まっ（_____）。", {
      answer: "ています",
      explanation: "止まっています: Tàu đang dừng.",
    }),
    question("パスポートを忘れ（_____）。", {
      answer: "てしまいました",
      explanation: "忘れてしまいました: Lỡ quên hộ chiếu rồi.",
    }),
    question("「飲んでしまいました」の辞書形は「飲んで（_____）」です。", {
      answer: "しまう",
      explanation: "～てしまいました chuyển về thể từ điển là ～てしまう.",
    }),
    question("「書いてしまいました」の普通形 quá khứ là「書いて（_____）」です。", {
      answer: "しまった",
      explanation: "書いてしまいました → 書いてしまった.",
    }),
  ]),

  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ドアが開いています",
      tokens: ["開いています", "ドア", "が"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "窓が閉まっています",
      tokens: ["閉まっています", "窓", "が"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "財布をなくしてしまいました",
      tokens: ["しまいました", "財布", "なくして", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "宿題を全部してしまいました",
      tokens: ["全部", "して", "宿題", "しまいました", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "電車が止まっています",
      tokens: ["止まっています", "電車", "が"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "大切な書類を忘れてしまいました",
      tokens: ["忘れて", "大切な", "書類", "しまいました", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "鍵をなくしてしまいました",
      tokens: ["なくして", "鍵", "しまいました", "を"],
    }),
  ]),

  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Cửa đang mở.", {
      answer: "ドアが開いています。",
      acceptedAnswers: ["ドアが開いています"],
    }),
    question("Cửa sổ đang đóng.", {
      answer: "窓が閉まっています。",
      acceptedAnswers: ["窓が閉まっています"],
    }),
    question("Tôi lỡ làm mất ví rồi.", {
      answer: "財布をなくしてしまいました。",
      acceptedAnswers: [
        "財布をなくしてしまいました",
        "財布をなくしてしまったんです。",
      ],
    }),
    question("Tôi đã làm xong hết bài tập rồi.", {
      answer: "宿題を全部してしまいました。",
      acceptedAnswers: [
        "宿題を全部してしまいました",
        "宿題を全部やってしまいました。",
      ],
    }),
    question("Tàu đang dừng.", {
      answer: "電車が止まっています。",
      acceptedAnswers: ["電車が止まっています"],
    }),
    question("Tôi lỡ quên hộ chiếu rồi.", {
      answer: "パスポートを忘れてしまいました。",
      acceptedAnswers: ["パスポートを忘れてしまいました"],
    }),
    question("Tôi lỡ làm mất chìa khóa rồi.", {
      answer: "鍵をなくしてしまいました。",
      acceptedAnswers: ["鍵をなくしてしまいました"],
    }),
  ]),

  section("reading", "Dạng 5 · Đọc hiểu", [
    question("この人はどこで財布をなくしましたか。", {
      options: ["家で", "駅で", "学校で", "会社で"],
      answerIndex: 1,
      explanation: "Đoạn văn nói: きのう、わたしは駅で財布をなくしてしまいました。",
    }),
    question("財布の中には何が入っていましたか。", {
      options: [
        "お金とカード",
        "本とノート",
        "写真と手紙",
        "鍵と携帯電話",
      ],
      answerIndex: 0,
      explanation: "財布の中にはお金とカードが入っていました。",
    }),
    question("財布はもう見つかりましたか。", {
      options: ["はい", "いいえ", "わかりません"],
      answerIndex: 1,
      explanation: "財布はまだ見つかっていません: Ví vẫn chưa được tìm thấy.",
    }),
    question("家へ帰ると、誰が話しかけましたか。", {
      options: ["父", "友達", "母", "先生"],
      answerIndex: 2,
      explanation: "Đoạn văn nói: 母が「どうしたんですか」と聞きました。",
    }),
    question("母は何を勧めましたか。", {
      options: [
        "交番へ行くこと",
        "学校へ行くこと",
        "友達に電話すること",
        "家で待つこと",
      ],
      answerIndex: 0,
      explanation: "母は「交番へ行ったらどうですか」と言いました。",
    }),
    question("この人はあした何をしますか。", {
      options: [
        "家で休みます",
        "もう一度駅へ行きます",
        "新しい財布を買います",
        "友達に会います",
      ],
      answerIndex: 1,
      explanation: "Đoạn văn kết thúc: あした、もう一度駅へ行ってみます。",
    }),
    question("「なくしてしまいました」はどんな気持ちを表しますか。", {
      options: [
        "Vui vẻ",
        "Tiếc nuối hoặc sự cố ngoài ý muốn",
        "Mong muốn",
        "Sự cho phép",
      ],
      answerIndex: 1,
      explanation: "～てしまいました có thể diễn tả sự tiếc nuối khi xảy ra một việc không mong muốn.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "29",
  level: "N5",
  category: "exercises",
  lessonNumber: 29,
  title: "Ngữ pháp bài 29 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;
