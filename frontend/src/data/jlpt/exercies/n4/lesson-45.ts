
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
日本では、旅行中に事故や病気になった場合は、すぐに警察や病院に連絡したほうがいいです。
旅行の前に、ホテルの住所や電話番号をメモしておくと安心です。

先週、わたしは友達と旅行に行きました。
旅行の日は朝から雨が降っていました。
天気予報を見たのに、傘を持って行きませんでした。
そのため、駅に着いたとき、服がぬれてしまいました。

友達は新しいカメラを持っていました。
でも、電池を十分に充電したのに、写真を撮ることができませんでした。
カメラが壊れていたからです。

旅行の途中で道がわからなくなった場合は、近くの人に聞くといいです。
わたしたちは地図を持っていたのに、道に迷ってしまいました。
近くにいた人が親切に教えてくれたので、無事にホテルに着きました。

旅行は大変でしたが、とても楽しかったです。
これから旅行に行く場合は、天気や持ち物をよく確認したいと思います。
`;

const sections: ExerciseSection[] = [
  // 1. Multiple choice
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("地震が起きた（　　　）、机の下に入ってください。", {
      options: ["場合は", "のに", "ために", "ながら"],
      answerIndex: 0,
      answer: "場合は",
      explanation:
        "Vた + 場合は: trong trường hợp xảy ra động đất, hãy chui xuống dưới bàn.",
    }),
    question("病気に なった（　　　）、病院へ行ってください。", {
      options: ["場合は", "のに", "ので", "ために"],
      answerIndex: 0,
      answer: "場合は",
      explanation:
        "Vた + 場合は diễn tả tình huống giả định: trong trường hợp bị bệnh.",
    }),
    question("雨の（　　　）、試合は中止です。", {
      options: ["場合は", "のに", "ために", "ように"],
      answerIndex: 0,
      answer: "場合は",
      explanation:
        "Danh từ + の場合は: trong trường hợp trời mưa.",
    }),
    question("暇な（　　　）、この本を読んでください。", {
      options: ["場合は", "のに", "ために", "ので"],
      answerIndex: 0,
      answer: "場合は",
      explanation:
        "Tính từ な + な場合は: trong trường hợp rảnh rỗi.",
    }),
    question("約束した（　　　）、彼は来ませんでした。", {
      options: ["場合は", "のに", "ために", "ので"],
      answerIndex: 1,
      answer: "のに",
      explanation:
        "Vた + のに: mặc dù đã hứa nhưng anh ấy lại không đến.",
    }),
    question("毎日勉強している（　　　）、日本語が上手になりません。", {
      options: ["場合は", "のに", "ために", "ので"],
      answerIndex: 1,
      answer: "のに",
      explanation:
        "V thể thông thường + のに: mặc dù học mỗi ngày nhưng tiếng Nhật vẫn không giỏi lên.",
    }),
    question("この店は高い（　　　）、いつも人がたくさんいます。", {
      options: ["場合は", "のに", "ので", "ために"],
      answerIndex: 1,
      answer: "のに",
      explanation:
        "Tính từ い + のに: mặc dù cửa hàng này đắt nhưng lúc nào cũng đông người.",
    }),
    question("日曜日な（　　　）、会社へ行かなければなりません。", {
      options: ["場合は", "のに", "ので", "ために"],
      answerIndex: 1,
      answer: "のに",
      explanation:
        "Với danh từ hoặc tính từ な, dùng dạng な + のに. Tuy nhiên câu tự nhiên hơn là 日曜日なのに.",
    }),
    question("パスポートをなくした（　　　）、大使館に連絡してください。", {
      options: ["場合は", "のに", "ので", "ために"],
      answerIndex: 0,
      answer: "場合は",
      explanation:
        "Vた + 場合は: trong trường hợp làm mất hộ chiếu.",
    }),
    question("薬を飲んだ（　　　）、熱が下がりません。", {
      options: ["場合は", "のに", "ので", "ために"],
      answerIndex: 1,
      answer: "のに",
      explanation:
        "Vた + のに: mặc dù đã uống thuốc nhưng vẫn không hạ sốt.",
    }),
  ]),

  // 2. Fill in the blanks
  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("事故が起きた＿＿＿＿、警察に電話してください。", {
      answer: "場合は",
      acceptedAnswers: ["場合は"],
      explanation: "Vた + 場合は: trong trường hợp xảy ra tai nạn.",
    }),
    question("雨の＿＿＿＿、試合は中止になります。", {
      answer: "場合は",
      acceptedAnswers: ["場合は"],
      explanation: "Danh từ + の場合は: trong trường hợp trời mưa.",
    }),
    question("暇な＿＿＿＿、遊びに来てください。", {
      answer: "場合は",
      acceptedAnswers: ["場合は"],
      explanation: "Tính từ な + な場合は: trong trường hợp rảnh.",
    }),
    question("約束した＿＿＿＿、彼は来ませんでした。", {
      answer: "のに",
      acceptedAnswers: ["のに"],
      explanation: "Vた + のに: mặc dù đã hứa nhưng lại không đến.",
    }),
    question("一生懸命勉強した＿＿＿＿、試験に合格できませんでした。", {
      answer: "のに",
      acceptedAnswers: ["のに"],
      explanation: "Vた + のに: mặc dù đã học chăm chỉ nhưng không đỗ kỳ thi.",
    }),
    question("このレストランは有名な＿＿＿＿、おいしくありません。", {
      answer: "のに",
      acceptedAnswers: ["のに"],
      explanation: "Tính từ な + な + のに: mặc dù nổi tiếng nhưng không ngon.",
    }),
    question("お金がある＿＿＿＿、何も買いません。", {
      answer: "のに",
      acceptedAnswers: ["のに"],
      explanation: "V thể thông thường + のに: mặc dù có tiền nhưng không mua gì.",
    }),
    question("道がわからない＿＿＿＿、近くの人に聞いてください。", {
      answer: "場合は",
      acceptedAnswers: ["場合は"],
      explanation: "V thể thông thường + 場合は: trong trường hợp không biết đường.",
    }),
  ]),

  // 3. Sentence ordering
  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp: Trong trường hợp bị bệnh, hãy đến bệnh viện.", {
      tokens: ["病気に", "なった場合は", "病院へ", "行ってください"],
      answer: "病気になった場合は病院へ行ってください。",
      acceptedAnswers: ["病気になった場合は病院へ行ってください。"],
      explanation: "Vた + 場合は: trong trường hợp bị bệnh.",
    }),
    question("Sắp xếp: Trong trường hợp trời mưa, trận đấu sẽ bị hủy.", {
      tokens: ["雨の", "場合は", "試合は", "中止です"],
      answer: "雨の場合は試合は中止です。",
      acceptedAnswers: ["雨の場合は試合は中止です。"],
      explanation: "Danh từ + の場合は: trong trường hợp trời mưa.",
    }),
    question("Sắp xếp: Mặc dù đã hứa nhưng anh ấy không đến.", {
      tokens: ["約束した", "のに", "彼は", "来ませんでした"],
      answer: "約束したのに彼は来ませんでした。",
      acceptedAnswers: ["約束したのに彼は来ませんでした。"],
      explanation: "Vた + のに: mặc dù đã hứa nhưng...",
    }),
    question("Sắp xếp: Mặc dù trời lạnh nhưng cô ấy mặc áo ngắn tay.", {
      tokens: ["寒い", "のに", "彼女は", "半袖を", "着ています"],
      answer: "寒いのに彼女は半袖を着ています。",
      acceptedAnswers: ["寒いのに彼女は半袖を着ています。"],
      explanation: "Tính từ い + のに: mặc dù trời lạnh nhưng...",
    }),
    question("Sắp xếp: Trong trường hợp không hiểu, hãy hỏi giáo viên.", {
      tokens: ["わからない", "場合は", "先生に", "聞いてください"],
      answer: "わからない場合は先生に聞いてください。",
      acceptedAnswers: ["わからない場合は先生に聞いてください。"],
      explanation: "V thể thông thường + 場合は: trong trường hợp không hiểu.",
    }),
    question("Sắp xếp: Mặc dù đã uống thuốc nhưng vẫn không khỏi.", {
      tokens: ["薬を", "飲んだ", "のに", "治りません"],
      answer: "薬を飲んだのに治りません。",
      acceptedAnswers: ["薬を飲んだのに治りません。"],
      explanation: "Vた + のに: mặc dù đã uống thuốc nhưng vẫn không khỏi.",
    }),
    question("Sắp xếp: Trong trường hợp có vấn đề, hãy liên lạc với tôi.", {
      tokens: ["問題が", "ある", "場合は", "わたしに", "連絡してください"],
      answer: "問題がある場合はわたしに連絡してください。",
      acceptedAnswers: ["問題がある場合はわたしに連絡してください。"],
      explanation: "V thể thông thường + 場合は: trong trường hợp có vấn đề.",
    }),
  ]),

  // 4. Vietnamese to Japanese translation
  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Trong trường hợp bị bệnh, hãy đến bệnh viện.", {
      answer: "病気になった場合は、病院へ行ってください。",
      acceptedAnswers: [
        "病気になった場合は病院へ行ってください。",
        "病気になった場合は、病院へ行ってください。",
      ],
      explanation: "Vた + 場合は: trong trường hợp bị bệnh.",
    }),
    question("Trong trường hợp trời mưa, trận đấu sẽ bị hủy.", {
      answer: "雨の場合は、試合は中止になります。",
      acceptedAnswers: [
        "雨の場合は試合は中止になります。",
        "雨の場合は、試合は中止になります。",
      ],
      explanation: "Danh từ + の場合は: trong trường hợp trời mưa.",
    }),
    question("Trong trường hợp không hiểu, hãy hỏi giáo viên.", {
      answer: "わからない場合は、先生に聞いてください。",
      acceptedAnswers: [
        "わからない場合は先生に聞いてください。",
        "わからない場合は、先生に聞いてください。",
      ],
      explanation: "V thể thông thường + 場合は: trong trường hợp không hiểu.",
    }),
    question("Mặc dù đã hứa nhưng anh ấy đã không đến.", {
      answer: "約束したのに、彼は来ませんでした。",
      acceptedAnswers: [
        "約束したのに彼は来ませんでした。",
        "約束したのに、彼は来ませんでした。",
      ],
      explanation: "Vた + のに: mặc dù đã hứa nhưng không đến.",
    }),
    question("Mặc dù đã học mỗi ngày nhưng tôi vẫn không giỏi tiếng Nhật.", {
      answer: "毎日勉強しているのに、日本語が上手になりません。",
      acceptedAnswers: [
        "毎日勉強しているのに日本語が上手になりません。",
        "毎日勉強しているのに、日本語が上手になりません。",
      ],
      explanation: "V thể thông thường + のに: mặc dù học mỗi ngày nhưng...",
    }),
    question("Mặc dù có tiền nhưng tôi không mua gì cả.", {
      answer: "お金があるのに、何も買いません。",
      acceptedAnswers: [
        "お金があるのに何も買いません。",
        "お金があるのに、何も買いません。",
      ],
      explanation: "ある + のに: mặc dù có tiền nhưng không mua gì.",
    }),
    question("Mặc dù trời lạnh nhưng cô ấy không mặc áo khoác.", {
      answer: "寒いのに、彼女はコートを着ていません。",
      acceptedAnswers: [
        "寒いのに彼女はコートを着ていません。",
        "寒いのに、彼女はコートを着ていません。",
      ],
      explanation: "Tính từ い + のに: mặc dù trời lạnh nhưng...",
    }),
  ]),

  // 5. Reading comprehension
  section("reading", "Phần 5 · Đọc hiểu", [
    question("筆者はだれと旅行に行きましたか。", {
      options: ["母", "先生", "友達", "兄"],
      answerIndex: 2,
      answer: "友達",
      explanation: "Bài đọc có câu: 友達と旅行に行きました.",
    }),
    question("旅行の日の天気はどうでしたか。", {
      options: [
        "朝から雨が降っていました。",
        "朝から雪が降っていました。",
        "一日中晴れていました。",
        "とても暑かったです。",
      ],
      answerIndex: 0,
      answer: "朝から雨が降っていました。",
      explanation: "Ngày đi du lịch, trời đã mưa từ buổi sáng.",
    }),
    question("どうして筆者の服はぬれてしまいましたか。", {
      options: [
        "傘を持って行かなかったからです。",
        "川で泳いだからです。",
        "雨が降らなかったからです。",
        "友達に水をかけられたからです。",
      ],
      answerIndex: 0,
      answer: "傘を持って行かなかったからです。",
      explanation: "Dù đã xem dự báo thời tiết nhưng 筆者 không mang ô.",
    }),
    question("友達のカメラはどうして写真を撮ることができませんでしたか。", {
      options: [
        "電池がなかったからです。",
        "カメラが壊れていたからです。",
        "写真を撮りたくなかったからです。",
        "カメラを忘れたからです。",
      ],
      answerIndex: 1,
      answer: "カメラが壊れていたからです。",
      explanation: "Máy ảnh không chụp được vì đã bị hỏng.",
    }),
    question("道がわからなくなった場合は、どうしたらいいですか。", {
      options: [
        "ホテルへ帰ります。",
        "友達を待ちます。",
        "近くの人に聞きます。",
        "家に電話します。",
      ],
      answerIndex: 2,
      answer: "近くの人に聞きます。",
      explanation: "Bài đọc khuyên hỏi người ở gần khi không biết đường.",
    }),
    question("筆者たちはどうしてホテルに着くことができましたか。", {
      options: [
        "地図をよく見たからです。",
        "近くの人が道を教えてくれたからです。",
        "タクシーに乗ったからです。",
        "友達が道を知っていたからです。",
      ],
      answerIndex: 1,
      answer: "近くの人が道を教えてくれたからです。",
      explanation: "Một người gần đó đã tốt bụng chỉ đường cho họ.",
    }),
    question("筆者はこれから旅行に行く場合は、何をしたいと思っていますか。", {
      options: [
        "天気や持ち物をよく確認したいです。",
        "一人で旅行したいです。",
        "カメラを買いたいです。",
        "旅行に行きたくないです。",
      ],
      answerIndex: 0,
      answer: "天気や持ち物をよく確認したいです。",
      explanation: "筆者 muốn kiểm tra kỹ thời tiết và đồ đạc trước mỗi chuyến đi.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "45",
  level: "N5",
  category: "exercises",
  lessonNumber: 45,
  title: "Ngữ pháp bài 45 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
