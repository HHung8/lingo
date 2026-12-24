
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
先週、わたしは日本語の先生に辞書をいただきました。
先生は「この辞書を使って、もっと日本語を勉強してください」とおっしゃいました。
わたしは先生にお礼を言いました。

昨日、友達の田中さんがわたしの宿題を手伝ってくれました。
難しい漢字の読み方も教えてくれたので、とても助かりました。
わたしは田中さんに昼ご飯をごちそうしました。

それから、学校の事務室へ行きました。
事務の人が学校の書類を見せてくださいました。
わからないところがあったので、説明していただきました。

家へ帰ってから、弟に日本語の本を読んでやりました。
弟はまだ小さいですが、日本語に興味があるようです。

今度、先生に日本語の作文を見ていただこうと思っています。
先生にお礼の手紙もお書きしようと思います。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("先生はわたしに辞書を（　　　）。", {
      options: ["くださいました", "いただきました", "やりました", "あげました"],
      answerIndex: 0,
      answer: "くださいました",
      explanation:
        "くださいます là cách nói tôn kính của くれます. Dùng khi người trên cho mình hoặc người thuộc phía mình.",
    }),
    question("わたしは先生に本を（　　　）。", {
      options: ["くださいました", "いただきました", "やりました", "くれました"],
      answerIndex: 1,
      answer: "いただきました",
      explanation:
        "いただきます là cách nói khiêm nhường của もらいます. Dùng khi nhận từ người trên.",
    }),
    question("先生が作文を直して（　　　）。", {
      options: ["いただきました", "くださいました", "やりました", "あげました"],
      answerIndex: 1,
      answer: "くださいました",
      explanation:
        "～てくださいます: người trên làm việc gì đó cho mình.",
    }),
    question("わたしは先生に作文を直して（　　　）。", {
      options: ["くださいました", "いただきました", "やりました", "くれました"],
      answerIndex: 1,
      answer: "いただきました",
      explanation:
        "～ていただきます: được người trên làm việc gì đó cho mình; cách nói khiêm nhường.",
    }),
    question("わたしは弟に本を読んで（　　　）。", {
      options: ["いただきました", "くださいました", "やりました", "もらいました"],
      answerIndex: 2,
      answer: "やりました",
      explanation:
        "～てやります: làm việc gì đó cho người nhỏ tuổi hơn hoặc động vật.",
    }),
    question("荷物が重そうですね。わたしが（　　　）。", {
      options: ["お持ちします", "お持ちになります", "持っていただきます", "持ってくださいました"],
      answerIndex: 0,
      answer: "お持ちします",
      explanation:
        "お + động từ thể ます bỏ ます + します là mẫu khiêm nhường. お持ちします: tôi xin mang giúp.",
    }),
    question("社長がわたしに資料を（　　　）。", {
      options: ["くださいました", "いただきました", "やりました", "あげました"],
      answerIndex: 0,
      answer: "くださいました",
      explanation:
        "Chủ tịch là người cho, vì vậy dùng くださいます để thể hiện sự tôn kính.",
    }),
    question("わたしは部長に説明して（　　　）。", {
      options: ["くださいました", "いただきました", "やりました", "くれました"],
      answerIndex: 1,
      answer: "いただきました",
      explanation:
        "部長に説明していただきました: tôi đã được trưởng phòng giải thích giúp.",
    }),
    question("先生にお茶を（　　　）。", {
      options: ["お入れします", "お入れになります", "入れていただきます", "入れてくださいました"],
      answerIndex: 0,
      answer: "お入れします",
      explanation:
        "お入れします: tôi xin pha trà cho thầy/cô. Đây là cách nói khiêm nhường về hành động của mình.",
    }),
    question("犬にえさを（　　　）。", {
      options: ["あげました", "いただきました", "くださいました", "もらいました"],
      answerIndex: 0,
      answer: "あげました",
      explanation:
        "あげます có thể dùng khi cho động vật ăn. Với người nhỏ tuổi hơn hoặc động vật, cũng có thể dùng ～てやります.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("先生が本を貸して＿＿＿＿ました。", {
      answer: "ください",
      acceptedAnswers: ["ください"],
      explanation:
        "貸してくださいました: thầy/cô đã cho tôi mượn sách. Dùng ～てくださいました.",
    }),
    question("わたしは先生に日本語を教えて＿＿＿＿ました。", {
      answer: "いただき",
      acceptedAnswers: ["いただき"],
      explanation:
        "教えていただきました: tôi đã được thầy/cô dạy tiếng Nhật.",
    }),
    question("母は弟に新しい服を買って＿＿＿＿ました。", {
      answer: "やり",
      acceptedAnswers: ["やり"],
      explanation:
        "買ってやりました: đã mua quần áo cho em trai. Dùng ～てやります với người nhỏ tuổi hơn.",
    }),
    question("先生が写真を見せて＿＿＿＿ました。", {
      answer: "ください",
      acceptedAnswers: ["ください"],
      explanation:
        "見せてくださいました: thầy/cô đã cho tôi xem ảnh.",
    }),
    question("わたしは先生に手紙を読んで＿＿＿＿ました。", {
      answer: "いただき",
      acceptedAnswers: ["いただき"],
      explanation:
        "読んでいただきました: tôi đã được thầy/cô đọc thư giúp.",
    }),
    question("わたしが荷物をお＿＿＿＿します。", {
      answer: "持ち",
      acceptedAnswers: ["持ち"],
      explanation:
        "お持ちします: tôi xin mang hành lý giúp. Mẫu お + Vます bỏ ます + します.",
    }),
    question("先生にお＿＿＿＿します。", {
      answer: "電話",
      acceptedAnswers: ["電話"],
      explanation:
        "お電話します: tôi sẽ gọi điện cho thầy/cô. Đây là cách nói khiêm nhường.",
    }),
    question("祖母に新しい写真を見せて＿＿＿＿ました。", {
      answer: "あげ",
      acceptedAnswers: ["あげ"],
      explanation:
        "見せてあげました: tôi đã cho bà xem ảnh. Dùng ～てあげます khi làm việc gì đó cho người khác.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp: Thầy giáo đã tặng tôi một quyển từ điển.", {
      tokens: ["先生が", "わたしに", "辞書を", "くださいました。"],
      answer: "先生がわたしに辞書をくださいました。",
      explanation:
        "くださいます: người trên cho mình. Người cho là chủ ngữ が.",
    }),
    question("Sắp xếp: Tôi đã được thầy giáo dạy tiếng Nhật.", {
      tokens: ["わたしは", "先生に", "日本語を", "教えていただきました。"],
      answer: "わたしは先生に日本語を教えていただきました。",
      explanation:
        "～ていただきます: nhận được sự giúp đỡ từ người trên.",
    }),
    question("Sắp xếp: Tôi đã đọc sách cho em trai nghe.", {
      tokens: ["わたしは", "弟に", "本を", "読んでやりました。"],
      answer: "わたしは弟に本を読んでやりました。",
      explanation:
        "～てやります: làm việc gì đó cho người nhỏ tuổi hơn.",
    }),
    question("Sắp xếp: Thầy giáo đã sửa bài văn giúp tôi.", {
      tokens: ["先生が", "わたしの作文を", "直してくださいました。"],
      answer: "先生がわたしの作文を直してくださいました。",
      explanation:
        "～てくださいました: người trên làm việc gì đó cho mình.",
    }),
    question("Sắp xếp: Tôi xin mang hành lý giúp ông.", {
      tokens: ["わたしが", "お荷物を", "お持ちします。"],
      answer: "わたしがお荷物をお持ちします。",
      explanation:
        "お持ちします là cách nói khiêm nhường khi mình mang đồ giúp người khác.",
    }),
    question("Sắp xếp: Tôi đã được trưởng phòng giải thích.", {
      tokens: ["わたしは", "部長に", "説明して", "いただきました。"],
      answer: "わたしは部長に説明していただきました。",
      explanation:
        "部長に説明していただきました: tôi đã nhận được sự giải thích từ trưởng phòng.",
    }),
    question("Sắp xếp: Tôi đã mua đồ chơi cho con chó.", {
      tokens: ["わたしは", "犬に", "おもちゃを", "買ってやりました。"],
      answer: "わたしは犬におもちゃを買ってやりました。",
      explanation:
        "～てやります có thể dùng khi làm việc gì đó cho động vật.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Thầy giáo đã cho tôi một quyển sách.", {
      answer: "先生がわたしに本をくださいました。",
      acceptedAnswers: [
        "先生がわたしに本をくださいました。",
        "先生が私に本をくださいました。",
        "先生が私に本をくださいました",
      ],
      explanation:
        "くださいます: người trên cho mình.",
    }),
    question("Tôi đã được thầy giáo dạy tiếng Nhật.", {
      answer: "わたしは先生に日本語を教えていただきました。",
      acceptedAnswers: [
        "わたしは先生に日本語を教えていただきました。",
        "私は先生に日本語を教えていただきました。",
        "私は先生に日本語を教えていただきました",
      ],
      explanation:
        "～ていただきました: đã được người trên làm gì cho mình.",
    }),
    question("Bạn tôi đã giúp tôi làm bài tập.", {
      answer: "友達が宿題を手伝ってくれました。",
      acceptedAnswers: [
        "友達が宿題を手伝ってくれました。",
        "友達が宿題を手伝ってくれました",
      ],
      explanation:
        "～てくれます: người khác làm việc gì đó cho mình.",
    }),
    question("Tôi đã đọc sách cho em trai nghe.", {
      answer: "わたしは弟に本を読んでやりました。",
      acceptedAnswers: [
        "わたしは弟に本を読んでやりました。",
        "私は弟に本を読んでやりました。",
        "私は弟に本を読んでやりました",
      ],
      explanation:
        "～てやります: làm việc gì đó cho người nhỏ tuổi hơn.",
    }),
    question("Thầy giáo đã sửa bài văn giúp tôi.", {
      answer: "先生がわたしの作文を直してくださいました。",
      acceptedAnswers: [
        "先生がわたしの作文を直してくださいました。",
        "先生が私の作文を直してくださいました。",
        "先生が私の作文を直してくださいました",
      ],
      explanation:
        "～てくださいました: người trên làm việc gì đó cho mình.",
    }),
    question("Tôi xin mang hành lý giúp ông.", {
      answer: "わたしがお荷物をお持ちします。",
      acceptedAnswers: [
        "わたしがお荷物をお持ちします。",
        "私がお荷物をお持ちします。",
        "私がお荷物をお持ちします",
      ],
      explanation:
        "お + động từ thể ます bỏ ます + します: cách nói khiêm nhường.",
    }),
    question("Tôi đã nhận được lời khuyên từ cô giáo.", {
      answer: "先生にアドバイスをいただきました。",
      acceptedAnswers: [
        "先生にアドバイスをいただきました。",
        "先生にアドバイスをいただきました",
      ],
      explanation:
        "いただきます: cách nói khiêm nhường của もらいます khi nhận từ người trên.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("筆者は先生から何をいただきましたか。", {
      options: ["本", "辞書", "手紙", "写真"],
      answerIndex: 1,
      answer: "辞書",
      explanation:
        "Bài đọc viết: 日本語の先生に辞書をいただきました – tác giả nhận được từ điển từ giáo viên.",
    }),
    question("先生は筆者に何と言いましたか。", {
      options: [
        "日本へ旅行してください。",
        "この辞書を使って、もっと日本語を勉強してください。",
        "宿題を忘れないでください。",
        "友達と遊んでください。",
      ],
      answerIndex: 1,
      answer: "この辞書を使って、もっと日本語を勉強してください。",
      explanation:
        "Giáo viên khuyên tác giả sử dụng từ điển để học tiếng Nhật nhiều hơn.",
    }),
    question("田中さんは筆者に何をしてくれましたか。", {
      options: [
        "昼ご飯を作ってくれました。",
        "宿題を手伝ってくれました。",
        "辞書を買ってくれました。",
        "作文を書いてくれました。",
      ],
      answerIndex: 1,
      answer: "宿題を手伝ってくれました。",
      explanation:
        "田中さんが宿題を手伝ってくれました: Tanaka đã giúp tác giả làm bài tập.",
    }),
    question("筆者は田中さんに何をしましたか。", {
      options: [
        "本を貸しました。",
        "日本語を教えました。",
        "昼ご飯をごちそうしました。",
        "手紙を書きました。",
      ],
      answerIndex: 2,
      answer: "昼ご飯をごちそうしました。",
      explanation:
        "Tác giả đã mời Tanaka ăn trưa để cảm ơn.",
    }),
    question("学校の事務の人は筆者に何をしてくださいましたか。", {
      options: [
        "書類を見せてくださいました。",
        "本を貸してくださいました。",
        "宿題を直してくださいました。",
        "駅まで送ってくださいました。",
      ],
      answerIndex: 0,
      answer: "書類を見せてくださいました。",
      explanation:
        "Nhân viên văn phòng đã cho tác giả xem giấy tờ của trường.",
    }),
    question("筆者は弟に何をしてやりましたか。", {
      options: [
        "料理を作ってやりました。",
        "日本語の本を読んでやりました。",
        "学校へ連れて行ってやりました。",
        "服を買ってやりました。",
      ],
      answerIndex: 1,
      answer: "日本語の本を読んでやりました。",
      explanation:
        "Tác giả đã đọc sách tiếng Nhật cho em trai nghe.",
    }),
    question("筆者は今度、先生に何をしていただこうと思っていますか。", {
      options: [
        "日本語の作文を見ていただくこと",
        "辞書を買っていただくこと",
        "旅行に連れて行っていただくこと",
        "昼ご飯をごちそうしていただくこと",
      ],
      answerIndex: 0,
      answer: "日本語の作文を見ていただくこと",
      explanation:
        "Tác giả dự định nhờ giáo viên xem bài văn tiếng Nhật giúp.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "41",
  level: "N5",
  category: "exercises",
  lessonNumber: 41,
  title: "Ngữ pháp bài 41 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
