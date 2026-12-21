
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

const readingPassage = `どうしたんですか

A：どうしたんですか。
B：頭が痛いんです。
A：そうですか。病院へ行ったらどうですか。
B：どこの病院へ行ったらいいですか。
A：駅の近くにいい病院がありますよ。
B：すみませんが、場所を教えていただけませんか。
A：いいですよ。地図を書きましょう。
B：ありがとうございます。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("どうした（　）か。", {
      options: ["です", "なん", "んです", "ので"],
      answerIndex: 2,
      explanation: "どうしたんですか: Có chuyện gì vậy? Đây là cách hỏi về tình trạng của người khác.",
    }),
    question("頭が痛い（　）。", {
      options: ["んです", "んでした", "のでです", "からです"],
      answerIndex: 0,
      explanation: "Tính từ い + んです: 痛いんです (Vì tôi bị đau đầu).",
    }),
    question("どうして遅れた（　）か。", {
      options: ["です", "んです", "ので", "から"],
      answerIndex: 1,
      explanation: "Vì sao bạn đến muộn vậy? ～んですか dùng để hỏi lý do.",
    }),
    question("ちょっとお願いがある（　）。", {
      options: ["んですが", "んですから", "んでも", "んだったら"],
      answerIndex: 0,
      explanation: "～んですが dùng để dẫn vào một lời nhờ vả hoặc câu hỏi.",
    }),
    question("もう一度説明し（　）か。", {
      options: ["ていただけません", "てもいいです", "たらいいです", "てください"],
      answerIndex: 0,
      explanation: "Vていただけませんか: Bạn có thể vui lòng làm giúp tôi được không?",
    }),
    question("どこで切符を買っ（　）か。", {
      options: ["てもいいです", "たらいいです", "てください", "んです"],
      answerIndex: 1,
      explanation: "Vたらいいですか: Tôi nên làm gì / làm ở đâu thì tốt?",
    }),
    question("疲れたら、少し休ん（　）。", {
      options: ["たらどうですか", "んですか", "ていただけませんか", "ので"],
      answerIndex: 0,
      explanation: "Vたらどうですか: Bạn thử làm ... xem sao.",
    }),
    question("「んです」はどんな意味ですか。", {
      options: [
        "Giải thích hoặc nhấn mạnh tình trạng, lý do",
        "Chỉ hành động đang diễn ra",
        "Diễn tả quá khứ",
        "Diễn tả sự cho phép",
      ],
      answerIndex: 0,
      explanation: "～んです dùng để giải thích, nhấn mạnh hoặc hỏi về nguyên nhân, tình trạng.",
    }),
  ]),

  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("どうし（_____）か。", {
      answer: "たんです",
      explanation: "どうしたんですか: Có chuyện gì vậy?",
    }),
    question("おなかが痛い（_____）。", {
      answer: "んです",
      explanation: "Tính từ い + んです.",
    }),
    question("ちょっと聞きたいことがある（_____）。", {
      answer: "んですが",
      explanation: "～んですが dùng để mở đầu câu hỏi hoặc lời nhờ vả.",
    }),
    question("写真を撮っ（_____）か。", {
      answer: "ていただけません",
      explanation: "Vていただけませんか: Có thể vui lòng chụp ảnh giúp tôi không?",
    }),
    question("どこで降り（_____）か。", {
      answer: "たらいいです",
      explanation: "Vたらいいですか: Tôi nên xuống ở đâu?",
    }),
    question("頭が痛いなら、薬を飲ん（_____）か。", {
      answer: "だらどうです",
      explanation: "Vたらどうですか: Bạn uống thuốc thử xem sao.",
    }),
    question("日本語がわからない（_____）、もう一度説明してください。", {
      answer: "んですが",
      explanation: "～んですが dùng để nêu tình huống trước khi đưa ra lời nhờ.",
    }),
    question("「食べます」のたら形は「食べ（_____）」です。", {
      answer: "たら",
      explanation: "Động từ nhóm 2: bỏ ます, thêm たら. 食べます → 食べたら.",
    }),
  ]),

  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "どうしたんですか",
      tokens: ["んですか", "どうした"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "頭が痛いんです",
      tokens: ["痛いんです", "頭", "が"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ちょっとお願いがあるんですが",
      tokens: ["あるんですが", "ちょっと", "お願い", "が"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "もう一度説明していただけませんか",
      tokens: ["もう一度", "いただけませんか", "説明して"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "どこで買ったらいいですか",
      tokens: ["いいですか", "どこで", "買ったら"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "少し休んだらどうですか",
      tokens: ["どうですか", "少し", "休んだら"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "駅まで送っていただけませんか",
      tokens: ["駅まで", "送って", "いただけませんか"],
    }),
  ]),

  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Bạn bị làm sao vậy?", {
      answer: "どうしたんですか。",
      acceptedAnswers: ["どうしたんですか"],
    }),
    question("Vì tôi bị đau đầu.", {
      answer: "頭が痛いんです。",
      acceptedAnswers: ["頭が痛いんです"],
    }),
    question("Tôi có một việc muốn nhờ bạn.", {
      answer: "ちょっとお願いがあるんですが。",
      acceptedAnswers: ["お願いがあるんですが。", "ちょっとお願いがあるんですが"],
    }),
    question("Bạn có thể vui lòng giải thích lại một lần nữa được không?", {
      answer: "もう一度説明していただけませんか。",
      acceptedAnswers: [
        "もう一度説明していただけませんか",
        "もう一度説明してもらえませんか。",
      ],
    }),
    question("Tôi nên mua vé ở đâu?", {
      answer: "どこで切符を買ったらいいですか。",
      acceptedAnswers: ["どこで切符を買ったらいいですか"],
    }),
    question("Nếu mệt thì bạn nghỉ một chút thử xem.", {
      answer: "疲れたら、少し休んだらどうですか。",
      acceptedAnswers: ["疲れたら少し休んだらどうですか。"],
    }),
    question("Bạn có thể vui lòng chỉ đường cho tôi được không?", {
      answer: "道を教えていただけませんか。",
      acceptedAnswers: ["道を教えていただけませんか"],
    }),
  ]),

  section("reading", "Dạng 5 · Đọc hiểu", [
    question("Bさんはどうしたんですか。", {
      options: [
        "おなかが痛いんです",
        "頭が痛いんです",
        "足が痛いんです",
        "熱があるんです",
      ],
      answerIndex: 1,
      explanation: "B nói: 頭が痛いんです (Tôi bị đau đầu).",
    }),
    question("Aさんは何を勧めましたか。", {
      options: [
        "家へ帰ること",
        "薬を買うこと",
        "病院へ行くこと",
        "仕事をすること",
      ],
      answerIndex: 2,
      explanation: "A nói: 病院へ行ったらどうですか (Bạn thử đến bệnh viện xem sao).",
    }),
    question("Bさんはどこの病院について聞きましたか。", {
      options: [
        "駅の近くの病院",
        "学校の近くの病院",
        "家の近くの病院",
        "会社の近くの病院",
      ],
      answerIndex: 0,
      explanation: "A nói rằng có một bệnh viện tốt ở gần nhà ga.",
    }),
    question("BさんはAさんに何をお願いしましたか。", {
      options: [
        "電話をしてもらうこと",
        "薬を買ってもらうこと",
        "地図を書いてもらうこと",
        "病院へ連れて行ってもらうこと",
      ],
      answerIndex: 2,
      explanation: "B hỏi địa điểm và A đồng ý viết bản đồ: 地図を書きましょう。",
    }),
    question("「どうしたんですか」はどんな意味ですか。", {
      options: [
        "Bạn đang làm gì?",
        "Bạn bị làm sao vậy?",
        "Bạn đi đâu vậy?",
        "Bạn có khỏe không?",
      ],
      answerIndex: 1,
      explanation: "どうしたんですか dùng để hỏi về tình trạng hoặc chuyện xảy ra với người khác.",
    }),
    question("AさんはBさんのお願いにどう答えましたか。", {
      options: [
        "いいですよ",
        "だめです",
        "わかりません",
        "忙しいです",
      ],
      answerIndex: 0,
      explanation: "A đồng ý giúp B bằng câu いいですよ。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "26",
  level: "N5",
  category: "exercises",
  lessonNumber: 26,
  title: "Ngữ pháp bài 26 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;
