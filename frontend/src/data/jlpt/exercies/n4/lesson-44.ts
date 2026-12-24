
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
わたしは最近、新しいパソコンを買いました。
前のパソコンは古くて、動きが遅すぎました。
それに、画面が小さくて、字が読みにくかったです。

新しいパソコンは軽くて、持ち運びやすいです。
キーボードも使いやすくて、長い文章も書きやすいです。
でも、画面が明るすぎるので、少し暗くしました。

パソコンを買うとき、店員に相談しました。
店員は「このパソコンは操作が簡単で、初心者にも使いやすいですよ」と言いました。
わたしは値段が高すぎないものにしました。

今は毎日このパソコンで日本語を勉強しています。
これから、もっと便利に使えるように、いろいろな機能を覚えたいです。
`;

const sections: ExerciseSection[] = [
  // 1. Multiple choice
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("このコーヒーは（　　　）すぎます。", {
      options: ["熱い", "熱く", "熱", "熱くて"],
      answerIndex: 1,
      answer: "熱く",
      explanation:
        "Tính từ い bỏ い + すぎます: 熱い → 熱すぎます. Trong câu cần điền 熱く? Không, dạng đúng là 熱すぎます.",
    }),
    question("この問題は難し（　　　）ます。", {
      options: ["すぎ", "くすぎ", "にすぎ", "すぎて"],
      answerIndex: 0,
      answer: "すぎ",
      explanation:
        "Tính từ い bỏ い + すぎます: 難しい → 難しすぎます.",
    }),
    question("昨日、食べ（　　　）ました。", {
      options: ["すぎ", "すぎる", "すぎて", "すぎた"],
      answerIndex: 0,
      answer: "すぎ",
      explanation:
        "Động từ bỏ ます + すぎます: 食べます → 食べすぎます. Quá ăn nhiều.",
    }),
    question("このペンは書き（　　　）です。", {
      options: ["やすい", "にくい", "すぎる", "たい"],
      answerIndex: 0,
      answer: "やすい",
      explanation:
        "Động từ bỏ ます + やすい: dễ làm gì. 書きやすい = dễ viết.",
    }),
    question("この漢字は複雑で、覚え（　　　）です。", {
      options: ["やすい", "にくい", "すぎる", "たい"],
      answerIndex: 1,
      answer: "にくい",
      explanation:
        "Động từ bỏ ます + にくい: khó làm gì. 覚えにくい = khó nhớ.",
    }),
    question("部屋が寒いので、暖か（　　　）しました。", {
      options: ["く", "に", "で", "な"],
      answerIndex: 0,
      answer: "く",
      explanation:
        "Tính từ い bỏ い + くします: làm cho trở nên... 暖かい → 暖かくします.",
    }),
    question("部屋をきれい（　　　）しました。", {
      options: ["く", "に", "で", "な"],
      answerIndex: 1,
      answer: "に",
      explanation:
        "Tính từ な + にします: làm cho trở nên... きれいにします.",
    }),
    question("飲み物は何（　　　）しますか。", {
      options: ["を", "が", "に", "で"],
      answerIndex: 2,
      answer: "に",
      explanation:
        "N にします: quyết định chọn một thứ. 何にしますか = Bạn chọn món gì?",
    }),
    question("この説明は簡単（　　　）すぎます。", {
      options: ["な", "に", "で", "だ"],
      answerIndex: 0,
      answer: "な",
      explanation:
        "Tính từ な + すぎます: 簡単すぎます. Không dùng な trong dạng này. Câu đúng là この説明は簡単すぎます.",
    }),
    question("このかばんは重（　　　）て、持ちにくいです。", {
      options: ["すぎ", "くすぎ", "にすぎ", "すぎる"],
      answerIndex: 0,
      answer: "すぎ",
      explanation:
        "重い → 重すぎて: quá nặng nên khó mang.",
    }),
  ]),

  // 2. Fill in the blanks
  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("昨日はお酒を飲み＿＿＿＿ました。", {
      answer: "すぎ",
      acceptedAnswers: ["すぎ"],
      explanation: "飲みます + すぎます → 飲みすぎました.",
    }),
    question("この部屋は広＿＿＿＿ます。", {
      answer: "すぎ",
      acceptedAnswers: ["すぎ"],
      explanation: "広い → 広すぎます: quá rộng.",
    }),
    question("この本は字が大きくて、読み＿＿＿＿です。", {
      answer: "やすい",
      acceptedAnswers: ["やすい"],
      explanation: "読みます + やすい → 読みやすい: dễ đọc.",
    }),
    question("この説明は難しくて、分かり＿＿＿＿です。", {
      answer: "にくい",
      acceptedAnswers: ["にくい"],
      explanation: "分かります + にくい → 分かりにくい: khó hiểu.",
    }),
    question("部屋を明る＿＿＿＿してください。", {
      answer: "く",
      acceptedAnswers: ["く"],
      explanation: "明るい → 明るくする: làm cho sáng hơn.",
    }),
    question("音を小さ＿＿＿＿してください。", {
      answer: "く",
      acceptedAnswers: ["く"],
      explanation: "小さい → 小さくする: làm âm thanh nhỏ đi.",
    }),
    question("部屋を静か＿＿＿＿してください。", {
      answer: "に",
      acceptedAnswers: ["に"],
      explanation: "静かな → 静かにする: làm cho yên tĩnh.",
    }),
    question("わたしはこの青いシャツ＿＿＿＿します。", {
      answer: "に",
      acceptedAnswers: ["に"],
      explanation: "N にします: chọn một món đồ. Chọn chiếc áo màu xanh này.",
    }),
  ]),

  // 3. Sentence ordering
  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp: Tôi đã ăn quá nhiều.", {
      tokens: ["わたしは", "食べ", "すぎました"],
      answer: "わたしは食べすぎました。",
      acceptedAnswers: ["わたしは食べすぎました。"],
      explanation: "食べます bỏ ます + すぎました.",
    }),
    question("Sắp xếp: Cà phê này quá nóng.", {
      tokens: ["このコーヒーは", "熱", "すぎます"],
      answer: "このコーヒーは熱すぎます。",
      acceptedAnswers: ["このコーヒーは熱すぎます。"],
      explanation: "熱い → 熱すぎます.",
    }),
    question("Sắp xếp: Chiếc bút này dễ viết.", {
      tokens: ["このペンは", "書き", "やすいです"],
      answer: "このペンは書きやすいです。",
      acceptedAnswers: ["このペンは書きやすいです。"],
      explanation: "書きます + やすいです → 書きやすいです.",
    }),
    question("Sắp xếp: Chữ Hán này khó nhớ.", {
      tokens: ["この漢字は", "覚え", "にくいです"],
      answer: "この漢字は覚えにくいです。",
      acceptedAnswers: ["この漢字は覚えにくいです。"],
      explanation: "覚えます + にくいです → 覚えにくいです.",
    }),
    question("Sắp xếp: Hãy làm căn phòng sạch sẽ.", {
      tokens: ["部屋を", "きれいに", "してください"],
      answer: "部屋をきれいにしてください。",
      acceptedAnswers: ["部屋をきれいにしてください。"],
      explanation: "Tính từ な + にする: làm cho trở nên...",
    }),
    question("Sắp xếp: Hãy làm âm thanh nhỏ đi.", {
      tokens: ["音を", "小さく", "してください"],
      answer: "音を小さくしてください。",
      acceptedAnswers: ["音を小さくしてください。"],
      explanation: "小さい → 小さくする.",
    }),
    question("Sắp xếp: Tôi chọn món cà ri.", {
      tokens: ["わたしは", "カレー", "に", "します"],
      answer: "わたしはカレーにします。",
      acceptedAnswers: ["わたしはカレーにします。"],
      explanation: "N にします: quyết định chọn món nào.",
    }),
  ]),

  // 4. Vietnamese to Japanese translation
  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Hôm qua tôi đã ăn quá nhiều.", {
      answer: "昨日、食べすぎました。",
      acceptedAnswers: ["昨日食べすぎました。", "昨日、食べすぎました。"],
      explanation: "食べます + すぎます → 食べすぎました.",
    }),
    question("Cái túi này quá nặng.", {
      answer: "このかばんは重すぎます。",
      acceptedAnswers: ["このかばんは重すぎます。"],
      explanation: "重い → 重すぎます.",
    }),
    question("Chiếc bút này dễ viết.", {
      answer: "このペンは書きやすいです。",
      acceptedAnswers: ["このペンは書きやすいです。"],
      explanation: "書きます + やすい → 書きやすい.",
    }),
    question("Chữ Hán này khó đọc.", {
      answer: "この漢字は読みにくいです。",
      acceptedAnswers: ["この漢字は読みにくいです。"],
      explanation: "読みます + にくい → 読みにくい.",
    }),
    question("Hãy làm căn phòng sáng hơn.", {
      answer: "部屋を明るくしてください。",
      acceptedAnswers: ["部屋を明るくしてください。"],
      explanation: "明るい → 明るくする.",
    }),
    question("Hãy làm cho căn phòng yên tĩnh.", {
      answer: "部屋を静かにしてください。",
      acceptedAnswers: ["部屋を静かにしてください。"],
      explanation: "静かな → 静かにする.",
    }),
    question("Tôi chọn trà nóng.", {
      answer: "わたしは熱いお茶にします。",
      acceptedAnswers: [
        "わたしは熱いお茶にします。",
        "熱いお茶にします。",
      ],
      explanation: "N にします: quyết định chọn một thứ.",
    }),
  ]),

  // 5. Reading comprehension
  section("reading", "Phần 5 · Đọc hiểu", [
    question("筆者は最近、何を買いましたか。", {
      options: ["新しいパソコン", "新しい車", "新しい携帯電話", "新しいテレビ"],
      answerIndex: 0,
      answer: "新しいパソコン",
      explanation: "Bài đọc mở đầu bằng câu 筆者 đã mua một chiếc máy tính mới.",
    }),
    question("前のパソコンはどうでしたか。", {
      options: [
        "動きが速すぎました。",
        "動きが遅すぎました。",
        "とても軽かったです。",
        "画面が大きかったです。",
      ],
      answerIndex: 1,
      answer: "動きが遅すぎました。",
      explanation: "Máy tính cũ chạy quá chậm.",
    }),
    question("新しいパソコンはどんなパソコンですか。", {
      options: [
        "重くて、持ち運びにくいです。",
        "軽くて、持ち運びやすいです。",
        "画面が小さくて、読みにくいです。",
        "操作が難しいです。",
      ],
      answerIndex: 1,
      answer: "軽くて、持ち運びやすいです。",
      explanation: "Máy tính mới nhẹ và dễ mang theo.",
    }),
    question("筆者はどうして画面を少し暗くしましたか。", {
      options: [
        "画面が暗すぎたからです。",
        "画面が明るすぎたからです。",
        "画面が小さすぎたからです。",
        "画面が汚かったからです。",
      ],
      answerIndex: 1,
      answer: "画面が明るすぎたからです。",
      explanation: "Màn hình quá sáng nên 筆者 đã giảm độ sáng.",
    }),
    question("店員は新しいパソコンについて何と言いましたか。", {
      options: [
        "初心者にも使いやすいです。",
        "値段が安すぎます。",
        "操作が難しいです。",
        "持ち運びにくいです。",
      ],
      answerIndex: 0,
      answer: "初心者にも使いやすいです。",
      explanation: "Nhân viên nói máy tính này dễ sử dụng kể cả với người mới bắt đầu.",
    }),
    question("筆者はどんなパソコンにしましたか。", {
      options: [
        "値段が高すぎるもの",
        "値段が高すぎないもの",
        "画面が小さいもの",
        "重すぎるもの",
      ],
      answerIndex: 1,
      answer: "値段が高すぎないもの",
      explanation: "筆者 chọn chiếc máy tính có giá không quá cao.",
    }),
    question("筆者は今、何をしていますか。", {
      options: [
        "毎日このパソコンで日本語を勉強しています。",
        "毎日新しいパソコンを売っています。",
        "毎日パソコンを修理しています。",
        "毎日店員と話しています。",
      ],
      answerIndex: 0,
      answer: "毎日このパソコンで日本語を勉強しています。",
      explanation: "Hiện tại 筆者 đang dùng máy tính mới để học tiếng Nhật mỗi ngày.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "44",
  level: "N5",
  category: "exercises",
  lessonNumber: 44,
  title: "Ngữ pháp bài 44 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
