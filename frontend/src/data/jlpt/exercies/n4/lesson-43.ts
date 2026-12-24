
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
きのう、友達と公園へ行きました。公園にはたくさん人がいました。
空を見ると、黒い雲が出ていました。雨が降りそうだったので、急いで帰りました。

帰る途中で、おいしそうなパンを見つけました。
そのパン屋は有名で、店の前に人がたくさん並んでいました。
わたしもパンを買いたかったですが、時間がなかったので、買いませんでした。

家に帰ってから、母に電話しました。
母は「牛乳がないから、買ってきて」と言いました。
わたしは近くのスーパーへ牛乳を買いに行ってきました。

スーパーには新しいケーキもありました。
とてもおいしそうだったので、母のために一つ買いました。
家に帰ると、母はうれしそうでした。
いっしょにケーキを食べました。とてもおいしかったです。
`;

const sections: ExerciseSection[] = [
  // 1. Multiple choice
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("空が暗くなりました。雨が（　　　）です。", {
      options: ["降りそう", "降るそう", "降ったそう", "降ってそう"],
      answerIndex: 0,
      answer: "降りそう",
      explanation:
        "Động từ bỏ ます + そうです diễn tả dự đoán dựa trên vẻ bên ngoài: có vẻ sắp mưa.",
    }),
    question("このケーキは（　　　）です。", {
      options: ["おいしいそう", "おいしそう", "おいしくそう", "おいしいなそう"],
      answerIndex: 1,
      answer: "おいしそう",
      explanation:
        "Tính từ い bỏ い + そうです: おいしい → おいしそう (trông có vẻ ngon).",
    }),
    question("田中さんはいつも元気です。今日も（　　　）です。", {
      options: ["元気そう", "元気なそう", "元気くそう", "元気だそう"],
      answerIndex: 0,
      answer: "元気そう",
      explanation:
        "Tính từ な + そうです: 元気な → 元気そう (trông có vẻ khỏe mạnh).",
    }),
    question("この料理はあまり（　　　）です。", {
      options: [
        "おいしそうではありません",
        "おいしくなさそう",
        "おいしいなさそう",
        "おいしいそうではありません",
      ],
      answerIndex: 1,
      answer: "おいしくなさそう",
      explanation:
        "Tính từ い phủ định với そう: bỏ い, thêm くなさそう. おいしい → おいしくなさそう.",
    }),
    question("あの人は忙し（　　　）です。", {
      options: ["そう", "よう", "らしい", "みたい"],
      answerIndex: 0,
      answer: "そう",
      explanation:
        "忙しい → 忙しそうです: trông có vẻ bận rộn.",
    }),
    question("このかばんは（　　　）です。", {
      options: ["重そう", "重いそう", "重くそう", "重いなそう"],
      answerIndex: 0,
      answer: "重そう",
      explanation:
        "重い bỏ い + そうです → 重そうです (trông có vẻ nặng).",
    }),
    question("ちょっとコンビニへ行って（　　　）。", {
      options: ["きます", "います", "あります", "しまいます"],
      answerIndex: 0,
      answer: "きます",
      explanation:
        "Vてきます: đi làm việc gì đó rồi quay trở lại. 行ってきます = tôi đi rồi về.",
    }),
    question("母に頼まれたので、パンを買って（　　　）。", {
      options: ["きました", "いました", "ありました", "おきました"],
      answerIndex: 0,
      answer: "きました",
      explanation:
        "買ってきました: đã đi mua bánh mì rồi mang về.",
    }),
    question("あの子は（　　　）そうです。", {
      options: ["眠い", "眠く", "眠さ", "眠くて"],
      answerIndex: 0,
      answer: "眠い",
      explanation:
        "眠い → 眠そうです: trông có vẻ buồn ngủ. Tính từ い bỏ い khi kết hợp với そう.",
    }),
    question("この店は（　　　）そうです。", {
      options: ["静か", "静かな", "静かに", "静かだ"],
      answerIndex: 0,
      answer: "静か",
      explanation:
        "Tính từ な kết hợp trực tiếp với そうです: 静かそうです (trông có vẻ yên tĩnh).",
    }),
  ]),

  // 2. Fill in the blanks
  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("雲が黒いですね。雨が降り＿＿＿＿です。", {
      answer: "そう",
      acceptedAnswers: ["そう"],
      explanation: "降ります bỏ ます + そうです → 降りそうです.",
    }),
    question("この料理はおいし＿＿＿＿です。", {
      answer: "そう",
      acceptedAnswers: ["そう"],
      explanation: "おいしい bỏ い + そうです → おいしそうです.",
    }),
    question("田中さんは元気＿＿＿＿です。", {
      answer: "そう",
      acceptedAnswers: ["そう"],
      explanation: "元気 (tính từ な) + そうです → 元気そうです.",
    }),
    question("この問題は難しく＿＿＿＿です。", {
      answer: "なさそう",
      acceptedAnswers: ["なさそう"],
      explanation:
        "難しい → 難しくなさそうです: trông có vẻ không khó.",
    }),
    question("あの人は暇＿＿＿＿です。", {
      answer: "そう",
      acceptedAnswers: ["そう"],
      explanation: "暇そうです: trông có vẻ rảnh.",
    }),
    question("ちょっと銀行へ行って＿＿＿＿。", {
      answer: "きます",
      acceptedAnswers: ["きます"],
      explanation: "行ってきます: đi ngân hàng rồi quay lại.",
    }),
    question("スーパーで牛乳を買って＿＿＿＿。", {
      answer: "きました",
      acceptedAnswers: ["きました"],
      explanation: "買ってきました: đã đi mua sữa rồi mang về.",
    }),
    question("このかばんは重＿＿＿＿です。", {
      answer: "そう",
      acceptedAnswers: ["そう"],
      explanation: "重い bỏ い + そうです → 重そうです.",
    }),
  ]),

  // 3. Sentence ordering
  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp: Có vẻ trời sắp mưa.", {
      tokens: ["雨が", "降り", "そうです"],
      answer: "雨が降りそうです。",
      acceptedAnswers: ["雨が降りそうです。"],
      explanation: "降ります bỏ ます + そうです → 降りそうです.",
    }),
    question("Sắp xếp: Chiếc bánh này trông có vẻ ngon.", {
      tokens: ["このケーキは", "おいし", "そうです"],
      answer: "このケーキはおいしそうです。",
      acceptedAnswers: ["このケーキはおいしそうです。"],
      explanation: "おいしい → おいしそうです.",
    }),
    question("Sắp xếp: Cô ấy trông có vẻ khỏe mạnh.", {
      tokens: ["彼女は", "元気", "そうです"],
      answer: "彼女は元気そうです。",
      acceptedAnswers: ["彼女は元気そうです。"],
      explanation: "元気 (tính từ な) + そうです.",
    }),
    question("Sắp xếp: Cậu bé trông có vẻ buồn ngủ.", {
      tokens: ["男の子は", "眠", "そうです"],
      answer: "男の子は眠そうです。",
      acceptedAnswers: ["男の子は眠そうです。"],
      explanation: "眠い → 眠そうです.",
    }),
    question("Sắp xếp: Tôi đi mua báo rồi quay lại.", {
      tokens: ["新聞を", "買って", "きます"],
      answer: "新聞を買ってきます。",
      acceptedAnswers: ["新聞を買ってきます。"],
      explanation: "買ってきます: đi mua báo rồi mang về.",
    }),
    question("Sắp xếp: Tôi đã đi siêu thị mua rau rồi về.", {
      tokens: ["スーパーへ", "野菜を", "買いに", "行ってきました"],
      answer: "スーパーへ野菜を買いに行ってきました。",
      acceptedAnswers: ["スーパーへ野菜を買いに行ってきました。"],
      explanation: "Vます stem + に行ってきました: đã đi đâu để làm gì rồi quay về.",
    }),
    question("Sắp xếp: Căn phòng này trông có vẻ sạch sẽ.", {
      tokens: ["この部屋は", "きれい", "そうです"],
      answer: "この部屋はきれいそうです。",
      acceptedAnswers: ["この部屋はきれいそうです。"],
      explanation: "きれい là tính từ な, kết hợp trực tiếp với そうです.",
    }),
  ]),

  // 4. Vietnamese to Japanese translation
  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Có vẻ trời sắp mưa.", {
      answer: "雨が降りそうです。",
      acceptedAnswers: ["雨が降りそうです。", "雨が降りそうです"],
      explanation: "降ります bỏ ます + そうです.",
    }),
    question("Chiếc bánh này trông có vẻ ngon.", {
      answer: "このケーキはおいしそうです。",
      acceptedAnswers: ["このケーキはおいしそうです。"],
      explanation: "おいしい → おいしそうです.",
    }),
    question("Cô ấy trông có vẻ bận rộn.", {
      answer: "彼女は忙しそうです。",
      acceptedAnswers: ["彼女は忙しそうです。"],
      explanation: "忙しい → 忙しそうです.",
    }),
    question("Căn phòng này trông có vẻ sạch sẽ.", {
      answer: "この部屋はきれいそうです。",
      acceptedAnswers: ["この部屋はきれいそうです。"],
      explanation: "きれい + そうです → きれいそうです.",
    }),
    question("Món ăn này trông có vẻ không ngon.", {
      answer: "この料理はおいしくなさそうです。",
      acceptedAnswers: ["この料理はおいしくなさそうです。"],
      explanation: "おいしい → おいしくなさそうです.",
    }),
    question("Tôi đi mua một ít nước rồi quay lại.", {
      answer: "水を買ってきます。",
      acceptedAnswers: ["水を買ってきます。"],
      explanation: "買ってきます: đi mua nước rồi mang về.",
    }),
    question("Tôi đã đi bưu điện gửi thư rồi quay lại.", {
      answer: "郵便局へ手紙を出しに行ってきました。",
      acceptedAnswers: [
        "郵便局へ手紙を出しに行ってきました。",
        "郵便局に手紙を出しに行ってきました。",
      ],
      explanation:
        "Vます stem + に行ってきました: đi đâu để làm gì rồi quay về.",
    }),
  ]),

  // 5. Reading comprehension
  section("reading", "Phần 5 · Đọc hiểu", [
    question("筆者はだれと公園へ行きましたか。", {
      options: ["母", "友達", "先生", "兄"],
      answerIndex: 1,
      answer: "友達",
      explanation: "Bài đọc có câu: 友達と公園へ行きました.",
    }),
    question("どうして筆者は急いで帰りましたか。", {
      options: [
        "雨が降りそうだったからです。",
        "友達が帰ったからです。",
        "おなかがすいたからです。",
        "仕事があったからです。",
      ],
      answerIndex: 0,
      answer: "雨が降りそうだったからです。",
      explanation: "筆者 thấy mây đen và nghĩ trời sắp mưa nên vội về.",
    }),
    question("筆者は帰る途中で何を見つけましたか。", {
      options: ["おいしそうなパン", "きれいな花", "新しい本", "大きいかばん"],
      answerIndex: 0,
      answer: "おいしそうなパン",
      explanation: "Trên đường về, 筆者 nhìn thấy bánh mì trông có vẻ ngon.",
    }),
    question("どうして筆者はパンを買いませんでしたか。", {
      options: [
        "お金がなかったからです。",
        "時間がなかったからです。",
        "店が閉まっていたからです。",
        "パンが高かったからです。",
      ],
      answerIndex: 1,
      answer: "時間がなかったからです。",
      explanation: "筆者 không mua bánh mì vì không có thời gian.",
    }),
    question("母は筆者に何を買ってきてと言いましたか。", {
      options: ["パン", "ケーキ", "牛乳", "野菜"],
      answerIndex: 2,
      answer: "牛乳",
      explanation: "Mẹ nhờ 筆者 đi mua sữa vì trong nhà đã hết sữa.",
    }),
    question("筆者はだれのためにケーキを買いましたか。", {
      options: ["友達", "先生", "母", "自分"],
      answerIndex: 2,
      answer: "母",
      explanation: "筆者 mua bánh kem cho mẹ.",
    }),
    question("家に帰ったとき、母はどうでしたか。", {
      options: ["悲しそうでした。", "怒っていそうでした。", "うれしそうでした。", "眠そうでした。"],
      answerIndex: 2,
      answer: "うれしそうでした。",
      explanation: "Bài đọc nói: 母はうれしそうでした (mẹ trông có vẻ vui).",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "43",
  level: "N5",
  category: "exercises",
  lessonNumber: 43,
  title: "Ngữ pháp bài 43 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
