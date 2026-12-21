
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

const readingPassage = `わたしの町

わたしの町には新しい図書館ができました。
図書館から山が見えます。
天気がいい日は、遠くの海も見えます。

図書館では日本語の本を読むことができます。
でも、英語の本は少ししかありません。

わたしは日本語が話せますが、英語はあまり話せません。
毎日図書館で勉強しています。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("わたしは日本語が（　）。", {
      options: ["話します", "話せます", "話しました", "話して"],
      answerIndex: 1,
      explanation: "話します (nhóm 1) → 話せます: có thể nói.",
    }),
    question("ここで写真を（　）ことができます。", {
      options: ["撮る", "撮り", "撮って", "撮った"],
      answerIndex: 0,
      explanation: "Thể khả năng có thể dùng mẫu Vることができます. 撮ることができます: có thể chụp ảnh.",
    }),
    question("この部屋から富士山が（　）。", {
      options: ["見ます", "見えます", "見せます", "見ました"],
      answerIndex: 1,
      explanation: "見えます: có thể nhìn thấy một cách tự nhiên.",
    }),
    question("隣の部屋から音楽が（　）。", {
      options: ["聞きます", "聞かせます", "聞こえます", "聞きました"],
      answerIndex: 2,
      explanation: "聞こえます: có thể nghe thấy âm thanh một cách tự nhiên.",
    }),
    question("駅の前に大きいスーパーが（　）。", {
      options: ["できました", "できません", "します", "あります"],
      answerIndex: 0,
      explanation: "できます: được xây dựng, được hoàn thành. できました: đã được xây dựng.",
    }),
    question("わたしはひらがな（　）書けます。", {
      options: ["を", "に", "が", "で"],
      answerIndex: 2,
      explanation: "Trong câu thể khả năng, đối tượng thường đi với trợ từ が.",
    }),
    question("財布の中に100円（　）ありません。", {
      options: ["だけ", "しか", "まで", "でも"],
      answerIndex: 1,
      explanation: "しか～ません: chỉ có... (luôn đi với dạng phủ định).",
    }),
    question("わたしは肉（　）食べられますが、魚は食べられません。", {
      options: ["が", "を", "は", "で"],
      answerIndex: 2,
      explanation: "は dùng để nhấn mạnh sự đối chiếu: thịt thì ăn được, nhưng cá thì không.",
    }),
    question("「飲みます」の可能形はどれですか。", {
      options: ["飲めます", "飲まれます", "飲みます", "飲ませます"],
      answerIndex: 0,
      explanation: "Động từ nhóm 1: chuyển âm cuối hàng い sang hàng え rồi thêm ます. 飲みます → 飲めます.",
    }),
    question("「食べます」の可能形はどれですか。", {
      options: ["食べます", "食べられます", "食べれます", "食べさせます"],
      answerIndex: 1,
      explanation: "Động từ nhóm 2: bỏ ます, thêm られます. 食べます → 食べられます.",
    }),
  ]),

  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("わたしは日本語が（_____）。", {
      answer: "話せます",
      explanation: "話します → 話せます (có thể nói tiếng Nhật).",
    }),
    question("毎日泳ぎますから、1000メートル（_____）ことができます。", {
      answer: "泳ぐ",
      explanation: "Vることができます: có thể làm gì. 泳ぎます → 泳ぐ.",
    }),
    question("窓から海が（_____）。", {
      answer: "見えます",
      explanation: "見えます: có thể nhìn thấy.",
    }),
    question("隣の部屋から赤ちゃんの声が（_____）。", {
      answer: "聞こえます",
      explanation: "聞こえます: có thể nghe thấy.",
    }),
    question("駅の近くに新しいホテルが（_____）。", {
      answer: "できました",
      explanation: "できます → できました: đã được xây dựng/hoàn thành.",
    }),
    question("わたしは100円（_____）持っていません。", {
      answer: "しか",
      explanation: "しか～ません: chỉ có 100 yên (hoặc không có gì ngoài 100 yên).",
    }),
    question("「します」の可能形は「（_____）」です。", {
      answer: "できます",
      explanation: "します là động từ bất quy tắc, thể khả năng là できます.",
    }),
    question("「来ます」の可能形は「（_____）」です。", {
      answer: "来られます",
      explanation: "来ます → 来られます (có thể đến).",
    }),
  ]),

  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしは日本語が話せます",
      tokens: ["話せます", "日本語", "わたし", "が", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ここで写真を撮ることができます",
      tokens: ["撮る", "ここで", "できます", "写真", "こと", "が", "を"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "窓から海が見えます",
      tokens: ["見えます", "窓", "海", "が", "から"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "隣の部屋から音楽が聞こえます",
      tokens: ["音楽", "聞こえます", "隣", "部屋", "が", "の", "から"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "新しい駅ができました",
      tokens: ["できました", "新しい", "駅", "が"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "100円しかありません",
      tokens: ["ありません", "100円", "しか"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "わたしはひらがなは書けますが、漢字は書けません",
      tokens: ["書けません", "わたし", "ひらがな", "漢字", "は", "は", "が", "書けます", "は"],
    }),
  ]),

  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi có thể nói tiếng Nhật.", {
      answer: "わたしは日本語が話せます。",
      acceptedAnswers: [
        "わたしは日本語が話せます",
        "日本語が話せます。",
      ],
    }),
    question("Tôi có thể chụp ảnh ở đây.", {
      answer: "ここで写真を撮ることができます。",
      acceptedAnswers: [
        "ここで写真を撮ることができます",
      ],
    }),
    question("Từ cửa sổ có thể nhìn thấy biển.", {
      answer: "窓から海が見えます。",
      acceptedAnswers: [
        "窓から海が見えます",
      ],
    }),
    question("Từ phòng bên cạnh có thể nghe thấy tiếng nhạc.", {
      answer: "隣の部屋から音楽が聞こえます。",
      acceptedAnswers: [
        "隣の部屋から音楽が聞こえます",
      ],
    }),
    question("Một nhà hàng mới đã được xây dựng gần ga.", {
      answer: "駅の近くに新しいレストランができました。",
      acceptedAnswers: [
        "駅の近くに新しいレストランができました",
      ],
    }),
    question("Tôi chỉ có 500 yên.", {
      answer: "500円しかありません。",
      acceptedAnswers: [
        "500円しかありません",
        "500円しか持っていません。",
      ],
    }),
    question("Tôi có thể viết Hiragana nhưng không thể viết Kanji.", {
      answer: "ひらがなは書けますが、漢字は書けません。",
      acceptedAnswers: [
        "ひらがなは書けますが漢字は書けません。",
        "ひらがなは書けますが、漢字は書けません",
      ],
    }),
  ]),

  section("reading", "Dạng 5 · Đọc hiểu", [
    question("この町には何ができましたか。", {
      options: [
        "新しい学校",
        "新しい図書館",
        "新しい病院",
        "新しい駅",
      ],
      answerIndex: 1,
      explanation: "Đoạn văn nói: 新しい図書館ができました (Một thư viện mới đã được xây dựng).",
    }),
    question("図書館から何が見えますか。", {
      options: [
        "山と海",
        "学校と公園",
        "駅と病院",
        "車と電車",
      ],
      answerIndex: 0,
      explanation: "Đoạn văn nói có thể nhìn thấy núi và biển từ thư viện.",
    }),
    question("図書館で何をすることができますか。", {
      options: [
        "映画を見ること",
        "泳ぐこと",
        "日本語の本を読むこと",
        "料理をすること",
      ],
      answerIndex: 2,
      explanation: "図書館では日本語の本を読むことができます。",
    }),
    question("英語の本はどのくらいありますか。", {
      options: [
        "たくさんあります",
        "少ししかありません",
        "全然ありません",
        "100冊あります",
      ],
      answerIndex: 1,
      explanation: "英語の本は少ししかありません (Chỉ có một ít sách tiếng Anh).",
    }),
    question("この人は何語が話せますか。", {
      options: [
        "英語だけ",
        "中国語",
        "日本語",
        "英語と中国語",
      ],
      answerIndex: 2,
      explanation: "わたしは日本語が話せますが、英語はあまり話せません。",
    }),
    question("この人は毎日どこで勉強していますか。", {
      options: [
        "学校",
        "図書館",
        "会社",
        "家",
      ],
      answerIndex: 1,
      explanation: "Đoạn văn kết thúc bằng câu 毎日図書館で勉強しています。",
    }),
    question("「しか～ない」はどんな意味ですか。", {
      options: [
        "Rất nhiều",
        "Chỉ có",
        "Không bao giờ",
        "Có thể",
      ],
      answerIndex: 1,
      explanation: "しか～ない diễn tả số lượng hoặc phạm vi bị giới hạn: chỉ có...",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "27",
  level: "N5",
  category: "exercises",
  lessonNumber: 27,
  title: "Ngữ pháp bài 27 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;
