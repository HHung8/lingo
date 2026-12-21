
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
  return {
    kind,
    title,
    questions,
    passage,
  };
}

const readingPassage = `
田中さんは最近、よく頭が痛くなります。
昨日も会社で頭が痛くなったので、早く家へ帰りました。
友達の山田さんは「毎日よく寝たほうがいいですよ。
それから、仕事をしすぎないほうがいいです」と言いました。

今週の日曜日、田中さんは山へ行くつもりです。
天気予報によると、日曜日は晴れるでしょう。
でも、山の天気は変わりやすいので、雨が降るかもしれません。
田中さんは傘と上着を持って行くことにしました。

田中さんは「日曜日はいい天気だといいですね」と言っています。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("1. 頭が痛いときは、早く＿＿＿ほうがいいです。", {
      options: ["寝た", "寝る", "寝て", "寝ない"],
      answerIndex: 0,
      answer: "寝た",
      explanation:
        "Vたほうがいいです: Nên làm gì. Khi đau đầu, nên đi ngủ sớm.",
    }),
    question("2. 体に悪いですから、たばこを＿＿＿ほうがいいです。", {
      options: ["吸った", "吸う", "吸わない", "吸って"],
      answerIndex: 2,
      answer: "吸わない",
      explanation:
        "Vないほうがいいです: Không nên làm gì. Không nên hút thuốc vì có hại cho sức khỏe.",
    }),
    question("3. 明日は日曜日ですから、銀行は休み＿＿＿。", {
      options: ["でしょう", "かもしれませんか", "ですでしょう", "でした"],
      answerIndex: 0,
      answer: "でしょう",
      explanation:
        "でしょう dùng để dự đoán hoặc phỏng đoán: Có lẽ ngày mai ngân hàng nghỉ.",
    }),
    question("4. あの人は日本人ですから、日本語がわかる＿＿＿。", {
      options: ["かもしれません", "でしょうか", "でしょう", "でした"],
      answerIndex: 2,
      answer: "でしょう",
      explanation:
        "でしょう diễn tả phỏng đoán có căn cứ: Người đó là người Nhật nên có lẽ hiểu tiếng Nhật.",
    }),
    question("5. 雨が降る＿＿＿から、傘を持って行きます。", {
      options: ["でしょう", "かもしれません", "ほうがいい", "つもりです"],
      answerIndex: 1,
      answer: "かもしれません",
      explanation:
        "かもしれません: Có thể, có lẽ. Dùng khi người nói không chắc chắn.",
    }),
    question("6. 熱がありますから、病院へ行った＿＿＿。", {
      options: ["でしょう", "かもしれません", "ほうがいいです", "つもりです"],
      answerIndex: 2,
      answer: "ほうがいいです",
      explanation:
        "Vたほうがいいです: Nên làm gì. Khi bị sốt, nên đi bệnh viện.",
    }),
    question("7. 夜遅くコーヒーを飲まない＿＿＿。", {
      options: ["でしょう", "ほうがいいです", "かもしれません", "つもりです"],
      answerIndex: 1,
      answer: "ほうがいいです",
      explanation:
        "Vないほうがいいです: Không nên làm gì. Không nên uống cà phê muộn vào buổi tối.",
    }),
    question("8. 天気予報では、明日は寒くなる＿＿＿。", {
      options: ["ほうがいいです", "かもしれませんでした", "でしょう", "つもりです"],
      answerIndex: 2,
      answer: "でしょう",
      explanation:
        "でしょう dùng để dự đoán thời tiết: Theo dự báo, ngày mai có lẽ trời sẽ lạnh.",
    }),
    question("9. 彼はまだ来ていません。道が込んでいる＿＿＿。", {
      options: ["ほうがいいです", "かもしれません", "でしょうか", "つもりです"],
      answerIndex: 1,
      answer: "かもしれません",
      explanation:
        "かもしれません diễn tả khả năng có thể xảy ra: Có thể đường đang đông.",
    }),
    question("10. 疲れているなら、今日は早く帰った＿＿＿よ。", {
      options: ["でしょう", "かもしれません", "ほうがいいです", "つもりです"],
      answerIndex: 2,
      answer: "ほうがいいです",
      explanation:
        "Vたほうがいいです dùng để đưa ra lời khuyên: Nếu mệt thì hôm nay nên về sớm.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("1. 風邪をひいたときは、薬を飲んだ＿＿＿です。", {
      answer: "ほうがいい",
      acceptedAnswers: ["ほうがいい"],
      explanation: "Vたほうがいいです: Nên uống thuốc khi bị cảm.",
    }),
    question("2. 健康のために、夜遅くまで起きない＿＿＿です。", {
      answer: "ほうがいい",
      acceptedAnswers: ["ほうがいい"],
      explanation: "Vないほうがいいです: Không nên thức khuya vì sức khỏe.",
    }),
    question("3. 明日は雨が降る＿＿＿。", {
      answer: "でしょう",
      acceptedAnswers: ["でしょう"],
      explanation: "でしょう: Có lẽ ngày mai trời sẽ mưa.",
    }),
    question("4. あの店は高い＿＿＿。", {
      answer: "かもしれません",
      acceptedAnswers: ["かもしれません"],
      explanation: "かもしれません: Có thể cửa hàng đó đắt.",
    }),
    question("5. 頭が痛いなら、少し休んだ＿＿＿ですよ。", {
      answer: "ほうがいい",
      acceptedAnswers: ["ほうがいい"],
      explanation: "Vたほうがいい: Nên nghỉ ngơi một chút.",
    }),
    question("6. この道は夜、暗い＿＿＿から、一人で歩かないでください。", {
      answer: "かもしれません",
      acceptedAnswers: ["かもしれません"],
      explanation: "かもしれません: Có thể con đường này tối vào ban đêm.",
    }),
    question("7. 田中さんは今日、会社に来ない＿＿＿。", {
      answer: "でしょう",
      acceptedAnswers: ["でしょう"],
      explanation: "でしょう: Có lẽ hôm nay anh Tanaka không đến công ty.",
    }),
    question("8. 試験の前に、よく勉強した＿＿＿です。", {
      answer: "ほうがいい",
      acceptedAnswers: ["ほうがいい"],
      explanation: "Vたほうがいい: Trước kỳ thi, nên học kỹ.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("1. Sắp xếp thành câu: Bạn nên đi ngủ sớm.", {
      tokens: ["早く", "寝た", "ほうが", "いいです", "よ"],
      answer: "早く寝たほうがいいですよ。",
      explanation: "早く + Vた + ほうがいいです: Nên làm gì sớm.",
    }),
    question("2. Sắp xếp thành câu: Bạn không nên ăn quá nhiều.", {
      tokens: ["あまり", "食べない", "ほうが", "いいです", "よ"],
      answer: "あまり食べないほうがいいですよ。",
      explanation: "Vないほうがいいです: Không nên làm gì.",
    }),
    question("3. Sắp xếp thành câu: Ngày mai có lẽ trời đẹp.", {
      tokens: ["明日は", "いい", "天気", "でしょう"],
      answer: "明日はいい天気でしょう。",
      explanation: "Danh từ + でしょう: Có lẽ là...",
    }),
    question("4. Sắp xếp thành câu: Có thể ngày mai tôi sẽ bận.", {
      tokens: ["明日は", "忙しい", "かもしれません", "私は"],
      answer: "私は明日は忙しいかもしれません。",
      explanation: "Tính từ đuôi い + かもしれません: Có thể...",
    }),
    question("5. Sắp xếp thành câu: Có lẽ anh ấy không đến.", {
      tokens: ["彼は", "来ない", "でしょう"],
      answer: "彼は来ないでしょう。",
      explanation: "Động từ thể phủ định + でしょう: Có lẽ không...",
    }),
    question("6. Sắp xếp thành câu: Có thể tàu sẽ đến muộn.", {
      tokens: ["電車は", "遅れる", "かもしれません"],
      answer: "電車は遅れるかもしれません。",
      explanation: "Động từ thể từ điển + かもしれません: Có thể sẽ...",
    }),
    question("7. Sắp xếp thành câu: Bạn không nên uống nhiều rượu.", {
      tokens: ["お酒を", "たくさん", "飲まない", "ほうが", "いいです"],
      answer: "お酒をたくさん飲まないほうがいいです。",
      explanation: "Vないほうがいいです: Không nên làm gì.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("1. Bạn nên uống nhiều nước.", {
      answer: "水をたくさん飲んだほうがいいです。",
      acceptedAnswers: [
        "水をたくさん飲んだほうがいいです。",
        "水をたくさん飲んだほうがいいですよ。",
      ],
      explanation: "水をたくさん飲む → 飲んだほうがいいです.",
    }),
    question("2. Bạn không nên thức khuya.", {
      answer: "夜遅くまで起きないほうがいいです。",
      acceptedAnswers: [
        "夜遅くまで起きないほうがいいです。",
        "夜遅くまで起きないほうがいいですよ。",
      ],
      explanation: "起きる → 起きないほうがいいです.",
    }),
    question("3. Ngày mai có lẽ trời sẽ mưa.", {
      answer: "明日は雨が降るでしょう。",
      acceptedAnswers: [
        "明日は雨が降るでしょう。",
        "明日は雨が降るかもしれません。",
      ],
      explanation: "雨が降るでしょう: Ngày mai có lẽ trời sẽ mưa.",
    }),
    question("4. Có thể ngày hôm nay cô ấy không đến.", {
      answer: "今日は彼女は来ないかもしれません。",
      acceptedAnswers: [
        "今日は彼女は来ないかもしれません。",
        "彼女は今日は来ないかもしれません。",
      ],
      explanation: "来ない + かもしれません: Có thể không đến.",
    }),
    question("5. Nếu bị cảm, bạn nên đi bệnh viện.", {
      answer: "風邪をひいたら、病院へ行ったほうがいいです。",
      acceptedAnswers: [
        "風邪をひいたら、病院へ行ったほうがいいです。",
        "風邪をひいたら病院へ行ったほうがいいです。",
      ],
      explanation: "風邪をひいたら: Nếu bị cảm; 行ったほうがいい: Nên đi.",
    }),
    question("6. Có lẽ cuối tuần này tôi sẽ bận.", {
      answer: "今週末は忙しいでしょう。",
      acceptedAnswers: [
        "今週末は忙しいでしょう。",
        "今週末は忙しいかもしれません。",
      ],
      explanation: "忙しいでしょう: Cuối tuần này có lẽ sẽ bận.",
    }),
    question("7. Bạn không nên đi ra ngoài khi trời mưa.", {
      answer: "雨が降っているとき、出かけないほうがいいです。",
      acceptedAnswers: [
        "雨が降っているとき、出かけないほうがいいです。",
        "雨が降っているときは、出かけないほうがいいです。",
      ],
      explanation: "出かけないほうがいいです: Không nên đi ra ngoài.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("1. 田中さんは最近、どうなりますか。", {
      options: [
        "よく頭が痛くなります",
        "よくおなかが痛くなります",
        "よく熱が出ます",
        "よくせきが出ます",
      ],
      answerIndex: 0,
      answer: "よく頭が痛くなります",
      explanation: "Bài đọc nói gần đây anh Tanaka thường bị đau đầu.",
    }),
    question("2. 昨日、田中さんはどうしましたか。", {
      options: [
        "病院へ行きました",
        "早く家へ帰りました",
        "友達と遊びました",
        "会社を休みました",
      ],
      answerIndex: 1,
      answer: "早く家へ帰りました",
      explanation: "Hôm qua bị đau đầu ở công ty nên anh ấy đã về nhà sớm.",
    }),
    question("3. 山田さんは田中さんに何と言いましたか。", {
      options: [
        "毎日運動したほうがいいです",
        "毎日よく寝たほうがいいです",
        "仕事をもっとしたほうがいいです",
        "薬を飲まないほうがいいです",
      ],
      answerIndex: 1,
      answer: "毎日よく寝たほうがいいです",
      explanation: "Bạn Yamada khuyên anh Tanaka nên ngủ đủ mỗi ngày.",
    }),
    question("4. 田中さんは今週の日曜日、何をするつもりですか。", {
      options: [
        "海へ行きます",
        "買い物をします",
        "山へ行きます",
        "友達に会います",
      ],
      answerIndex: 2,
      answer: "山へ行きます",
      explanation: "Anh Tanaka dự định đi lên núi vào chủ nhật tuần này.",
    }),
    question("5. 天気予報によると、日曜日の天気はどうですか。", {
      options: [
        "雨でしょう",
        "雪でしょう",
        "晴れるでしょう",
        "台風でしょう",
      ],
      answerIndex: 2,
      answer: "晴れるでしょう",
      explanation: "Theo dự báo thời tiết, chủ nhật có lẽ trời nắng.",
    }),
    question("6. 田中さんは、どうして傘を持って行きますか。", {
      options: [
        "雨が降るかもしれないから",
        "友達に借りたから",
        "日差しが強いから",
        "山に雪があるから",
      ],
      answerIndex: 0,
      answer: "雨が降るかもしれないから",
      explanation: "Anh ấy mang ô vì thời tiết trên núi thay đổi nhanh và có thể mưa.",
    }),
    question("7. 田中さんは山へ行くとき、何を持って行きますか。", {
      options: [
        "傘と上着",
        "本とノート",
        "薬と水",
        "食べ物とカメラ",
      ],
      answerIndex: 0,
      answer: "傘と上着",
      explanation: "Anh Tanaka quyết định mang theo ô và áo khoác.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "32",
  level: "N5",
  category: "exercises",
  lessonNumber: 32,
  title: "Ngữ pháp bài 32 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
