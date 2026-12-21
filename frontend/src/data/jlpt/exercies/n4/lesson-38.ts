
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
わたしの趣味は写真を撮ることです。
特に、きれいな景色を撮るのが好きです。
写真を撮るのは楽しいですが、上手に撮るのは難しいです。

先週、友達と山へ行きました。
山の上から海が見えるのを見て、とても感動しました。
友達はわたしが写真を撮るのを待ってくれました。

帰るとき、カメラを山に忘れたことに気がつきました。
カメラを持って帰るのを忘れてしまったのです。
すぐに山へ戻りましたが、カメラはありませんでした。

わたしはそのことを友達に話しました。
友達は「写真を撮るのは楽しいけど、忘れ物をしないように気をつけてね」
と言いました。

これからは、出かける前に持ち物を確認することにします。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("わたしは料理を作る（　　　）が好きです。", {
      options: ["の", "を", "に", "で"],
      answerIndex: 0,
      answer: "の",
      explanation:
        "Động từ thể từ điển + のが好きです: thích làm việc gì. の danh từ hóa động từ.",
    }),
    question("日本語を勉強する（　　　）はおもしろいです。", {
      options: ["のが", "のは", "のを", "ので"],
      answerIndex: 1,
      answer: "のは",
      explanation:
        "Động từ thể từ điển + のは + tính từ: việc làm gì đó thì như thế nào.",
    }),
    question("わたしは歌を歌う（　　　）が上手です。", {
      options: ["のは", "のを", "のが", "ので"],
      answerIndex: 2,
      answer: "のが",
      explanation:
        "～のが上手です: giỏi làm việc gì.",
    }),
    question("宿題をする（　　　）を忘れました。", {
      options: ["の", "ことが", "ので", "のは"],
      answerIndex: 0,
      answer: "の",
      explanation:
        "～のを忘れました: quên làm việc gì. の là danh từ hóa động từ và đi với を.",
    }),
    question("田中さんが結婚した（　　　）を知っていますか。", {
      options: ["の", "ので", "のが", "のは"],
      answerIndex: 0,
      answer: "の",
      explanation:
        "～のを知っています: biết việc gì đó. の làm danh từ hóa mệnh đề đứng trước.",
    }),
    question("わたしは子どもが遊んでいる（　　　）を見ました。", {
      options: ["のが", "のは", "のを", "ので"],
      answerIndex: 2,
      answer: "のを",
      explanation:
        "～のを見ます: nhìn thấy việc gì đó đang diễn ra.",
    }),
    question("一人で旅行する（　　　）は少し心配です。", {
      options: ["のが", "のは", "のを", "ので"],
      answerIndex: 1,
      answer: "のは",
      explanation:
        "～のは + tính từ: việc đi du lịch một mình thì hơi đáng lo.",
    }),
    question("わたしは泳ぐ（　　　）ができません。", {
      options: ["のは", "のを", "のが", "の"],
      answerIndex: 2,
      answer: "のが",
      explanation:
        "泳ぐのができません không phải cách dùng chuẩn trong trường hợp này; tuy nhiên, mẫu ～のができます thường được dùng để danh từ hóa hoạt động. Cách tự nhiên hơn là 泳ぐことができません.",
    }),
    question("駅で友達に会う（　　　）を約束しました。", {
      options: ["の", "のが", "のは", "ので"],
      answerIndex: 0,
      answer: "の",
      explanation:
        "～のを約束しました: hứa thực hiện việc gì. Trong cách diễn đạt thông dụng, 約束する thường đi với こと hoặc mệnh đề; のを約束する không phải lựa chọn tự nhiên nhất.",
    }),
    question("わたしが一番好きな（　　　）は旅行です。", {
      options: ["のが", "のを", "のは", "ので"],
      answerIndex: 2,
      answer: "のは",
      explanation:
        "～のは～です: dùng để nhấn mạnh hoặc xác định điều được nói đến.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("わたしは本を読む＿＿＿＿が好きです。", {
      answer: "の",
      acceptedAnswers: ["の"],
      explanation: "読むのが好きです: thích đọc sách.",
    }),
    question("外国語を勉強する＿＿＿＿は楽しいです。", {
      answer: "の",
      acceptedAnswers: ["の"],
      explanation: "外国語を勉強するのは楽しいです: việc học ngoại ngữ thì thú vị.",
    }),
    question("母はわたしが料理を作る＿＿＿＿を見ています。", {
      answer: "の",
      acceptedAnswers: ["の"],
      explanation: "料理を作るのを見ています: đang nhìn tôi nấu ăn.",
    }),
    question("約束を忘れた＿＿＿＿を知っていますか。", {
      answer: "の",
      acceptedAnswers: ["の"],
      explanation: "約束を忘れたのを知っていますか: bạn có biết việc đã quên lời hứa không?",
    }),
    question("毎朝早く起きる＿＿＿＿は大変です。", {
      answer: "の",
      acceptedAnswers: ["の"],
      explanation: "早く起きるのは大変です: việc dậy sớm mỗi sáng thì vất vả.",
    }),
    question("わたしは友達が来る＿＿＿＿を待っています。", {
      answer: "の",
      acceptedAnswers: ["の"],
      explanation: "友達が来るのを待っています: đang đợi bạn đến.",
    }),
    question("窓を閉める＿＿＿＿を忘れました。", {
      answer: "の",
      acceptedAnswers: ["の"],
      explanation: "窓を閉めるのを忘れました: đã quên đóng cửa sổ.",
    }),
    question("料理を作る＿＿＿＿が上手になりました。", {
      answer: "の",
      acceptedAnswers: ["の"],
      explanation: "料理を作るのが上手になりました: đã trở nên nấu ăn giỏi hơn.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp: Tôi thích nghe nhạc.", {
      tokens: ["わたしは", "音楽を", "聞くのが", "好きです。"],
      answer: "わたしは音楽を聞くのが好きです。",
      explanation: "聞くのが好きです: thích nghe.",
    }),
    question("Sắp xếp: Việc học tiếng Nhật rất thú vị.", {
      tokens: ["日本語を", "勉強するのは", "とても", "おもしろいです。"],
      answer: "日本語を勉強するのはとてもおもしろいです。",
      explanation: "～のは + tính từ: việc làm gì đó thì như thế nào.",
    }),
    question("Sắp xếp: Tôi quên mang theo ô.", {
      tokens: ["傘を", "持って行くのを", "忘れました。"],
      answer: "傘を持って行くのを忘れました。",
      explanation: "～のを忘れました: quên làm việc gì.",
    }),
    question("Sắp xếp: Tôi biết việc anh ấy đã nghỉ việc.", {
      tokens: ["彼が", "会社を辞めたのを", "知っています。"],
      answer: "彼が会社を辞めたのを知っています。",
      explanation: "～のを知っています: biết một sự việc nào đó.",
    }),
    question("Sắp xếp: Tôi đang đợi bạn đến.", {
      tokens: ["友達が", "来るのを", "待っています。"],
      answer: "友達が来るのを待っています。",
      explanation: "～のを待っています: đang đợi việc gì xảy ra.",
    }),
    question("Sắp xếp: Việc đi bộ mỗi ngày rất tốt cho sức khỏe.", {
      tokens: ["毎日", "歩くのは", "体に", "いいです。"],
      answer: "毎日歩くのは体にいいです。",
      explanation: "歩くのは体にいいです: việc đi bộ thì tốt cho cơ thể.",
    }),
    question("Sắp xếp: Tôi nhìn thấy một đứa trẻ đang chạy.", {
      tokens: ["子どもが", "走っているのを", "見ました。"],
      answer: "子どもが走っているのを見ました。",
      explanation: "～のを見ました: đã nhìn thấy một sự việc đang diễn ra.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Tôi thích đọc sách.", {
      answer: "わたしは本を読むのが好きです。",
      acceptedAnswers: [
        "わたしは本を読むのが好きです。",
        "私は本を読むのが好きです。",
        "私は本を読むのが好きです",
      ],
      explanation: "読むのが好きです: thích đọc.",
    }),
    question("Việc học tiếng Nhật rất thú vị.", {
      answer: "日本語を勉強するのはとてもおもしろいです。",
      acceptedAnswers: [
        "日本語を勉強するのはとてもおもしろいです。",
        "日本語を勉強するのはとても面白いです。",
        "日本語を勉強するのはとてもおもしろいです",
      ],
      explanation: "勉強するのはおもしろいです: việc học thì thú vị.",
    }),
    question("Tôi đã quên khóa cửa.", {
      answer: "ドアに鍵をかけるのを忘れました。",
      acceptedAnswers: [
        "ドアに鍵をかけるのを忘れました。",
        "ドアにかぎをかけるのを忘れました。",
        "ドアに鍵をかけるのを忘れました",
      ],
      explanation: "～のを忘れました: quên làm việc gì.",
    }),
    question("Tôi biết việc Tanaka đã kết hôn.", {
      answer: "田中さんが結婚したのを知っています。",
      acceptedAnswers: [
        "田中さんが結婚したのを知っています。",
        "田中さんが結婚したのを知っています",
      ],
      explanation: "結婚したのを知っています: biết việc đã kết hôn.",
    }),
    question("Tôi đang đợi bạn đến.", {
      answer: "友達が来るのを待っています。",
      acceptedAnswers: [
        "友達が来るのを待っています。",
        "友達が来るのを待っています",
      ],
      explanation: "来るのを待っています: đang đợi bạn đến.",
    }),
    question("Tôi giỏi nấu ăn.", {
      answer: "わたしは料理を作るのが上手です。",
      acceptedAnswers: [
        "わたしは料理を作るのが上手です。",
        "私は料理を作るのが上手です。",
        "私は料理を作るのが上手です",
      ],
      explanation: "～のが上手です: giỏi làm việc gì.",
    }),
    question("Việc đi bộ mỗi ngày rất tốt cho sức khỏe.", {
      answer: "毎日歩くのは体にいいです。",
      acceptedAnswers: [
        "毎日歩くのは体にいいです。",
        "毎日歩くのは体に良いです。",
        "毎日歩くのは体にいいです",
      ],
      explanation: "歩くのは体にいいです: việc đi bộ thì tốt cho sức khỏe.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("筆者の趣味は何ですか。", {
      options: [
        "料理を作ること",
        "写真を撮ること",
        "山に登ること",
        "本を読むこと",
      ],
      answerIndex: 1,
      answer: "写真を撮ること",
      explanation: "Bài đọc viết: わたしの趣味は写真を撮ることです – sở thích của tác giả là chụp ảnh.",
    }),
    question("筆者はどんな写真を撮るのが好きですか。", {
      options: [
        "人の写真",
        "動物の写真",
        "きれいな景色の写真",
        "食べ物の写真",
      ],
      answerIndex: 2,
      answer: "きれいな景色の写真",
      explanation: "Tác giả thích chụp ảnh phong cảnh đẹp.",
    }),
    question("先週、筆者は誰と山へ行きましたか。", {
      options: ["家族", "先生", "友達", "一人"],
      answerIndex: 2,
      answer: "友達",
      explanation: "Bài đọc có câu: 先週、友達と山へ行きました – tuần trước tác giả đi núi cùng bạn.",
    }),
    question("筆者は何を忘れましたか。", {
      options: ["財布", "カメラ", "傘", "かばん"],
      answerIndex: 1,
      answer: "カメラ",
      explanation: "Tác giả đã quên máy ảnh ở trên núi.",
    }),
    question("筆者はカメラを忘れたことにいつ気がつきましたか。", {
      options: [
        "山へ行く前",
        "山の上にいるとき",
        "帰るとき",
        "次の日",
      ],
      answerIndex: 2,
      answer: "帰るとき",
      explanation: "Bài đọc viết: 帰るとき、カメラを山に忘れたことに気がつきました.",
    }),
    question("筆者はカメラを探すために、どうしましたか。", {
      options: [
        "友達に電話しました。",
        "すぐに山へ戻りました。",
        "新しいカメラを買いました。",
        "警察へ行きました。",
      ],
      answerIndex: 1,
      answer: "すぐに山へ戻りました。",
      explanation: "Tác giả lập tức quay lại núi để tìm máy ảnh.",
    }),
    question("筆者はこれから、出かける前に何をすることにしましたか。", {
      options: [
        "写真を撮ること",
        "友達に電話すること",
        "持ち物を確認すること",
        "山へ行くこと",
      ],
      answerIndex: 2,
      answer: "持ち物を確認すること",
      explanation: "Tác giả quyết định kiểm tra đồ đạc trước khi ra ngoài.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "38",
  level: "N5",
  category: "exercises",
  lessonNumber: 38,
  title: "Ngữ pháp bài 38 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
