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

const readingPassage = `わたしの生活

わたしは今、大阪に住んでいます。会社も大阪にあります。

わたしは結婚していません。一人でマンションに住んでいます。

マンションでは犬を飼ってはいけません。でも、部屋で音楽を聞いてもいいです。友達と食事してもいいです。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("ここで写真を撮っ（　）いいですか。", {
      options: ["ても", "ては", "ない", "に"],
      answerIndex: 0,
      explanation: "Vてもいいですか: hỏi xin phép “làm ~ có được không?”.",
    }),
    question("図書館で食べ物を食べ（　）はいけません。", {
      options: ["ても", "て", "ない", "に"],
      answerIndex: 1,
      explanation: "Vてはいけません: cấm đoán “không được làm ~”.",
    }),
    question("A：ここでたばこを吸ってもいいですか。B：いいえ、（　）。", {
      options: ["吸ってもいいです", "吸ってください", "吸ってはいけません", "吸っています"],
      answerIndex: 2,
      explanation: "Từ chối xin phép dùng いいえ、Vてはいけません。",
    }),
    question("A：この辞書を借りてもいいですか。B：はい、（　）。", {
      options: ["いけません", "どうぞ", "だめです", "すみません"],
      answerIndex: 1,
      explanation: "Đồng ý cho phép: はい、どうぞ / いいですよ。",
    }),
    question("ミラーさんは大阪に（　）。", {
      options: ["住みます", "住んでいます", "住んでください", "住みました"],
      answerIndex: 1,
      explanation: "Trạng thái kéo dài (đang sống ở đâu) dùng 住んでいます。",
    }),
    question("A：マリアさんの電話番号を知っていますか。B：いいえ、（　）。", {
      options: ["知っています", "知りません", "知っていません", "知りました"],
      answerIndex: 1,
      explanation: "Phủ định của 知っています là 知りません (không phải 知っていません).",
    }),
    question("「結婚しています」はどんな意味ですか。", {
      options: ["Sẽ kết hôn", "Đã kết hôn", "Muốn kết hôn", "Chưa kết hôn"],
      answerIndex: 1,
      explanation: "結婚しています nghĩa là “đã kết hôn” (trạng thái hiện tại).",
    }),
    question("「使います」のて形はどれですか。", {
      options: ["使いて", "使って", "使んで", "使して"],
      answerIndex: 1,
      explanation: "Nhóm I: đuôi い → って (使います → 使って).",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("ここに座っ（_____）もいいですか。", {
      answer: "て",
      explanation: "座ります → 座って.",
    }),
    question("教室で携帯電話を使っ（_____）はいけません。", {
      answer: "て",
      explanation: "使います → 使って + はいけません.",
    }),
    question("田中さんは東京に住ん（_____）。", {
      answer: "でいます",
      explanation: "住みます → 住んで + います.",
    }),
    question("わたしは結婚し（_____）。", {
      answer: "ています",
      explanation: "結婚します → 結婚して + います.",
    }),
    question("A：パスポートを見ても（_____）ですか。B：はい、どうぞ。", {
      answer: "いい",
      explanation: "Vてもいいですか: xin phép.",
    }),
    question("A：マリアさんの住所を（_____）か。B：いいえ、知りません。", {
      answer: "知っています",
      acceptedAnswers: ["しっています"],
      explanation: "Hỏi “có biết không” dùng 知っていますか。",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ここで写真を撮ってもいいですか",
      tokens: ["撮って", "もいいですか", "写真", "を", "ここ", "で"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ここでたばこを吸ってはいけません",
      tokens: ["吸って", "はいけません", "たばこ", "を", "ここ", "で"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "この辞書を使ってもいいです",
      tokens: ["を", "使って", "辞書", "この", "もいいです"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "私は東京に住んでいます",
      tokens: ["住んで", "います", "に", "東京", "は", "私"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "電話番号を知っていますか",
      tokens: ["を", "知って", "電話番号", "いますか"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ミラーさんは結婚しています",
      tokens: ["結婚して", "います", "は", "ミラーさん"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi có thể chụp ảnh ở đây không?", {
      answer: "ここで写真を撮ってもいいですか。",
      acceptedAnswers: ["写真をここで撮ってもいいですか。"],
    }),
    question("Không được hút thuốc ở đây.", {
      answer: "ここでたばこを吸ってはいけません。",
      acceptedAnswers: ["たばこをここで吸ってはいけません。"],
    }),
    question("Tôi sống ở Hà Nội.", {
      answer: "ハノイに住んでいます。",
      acceptedAnswers: ["わたしはハノイに住んでいます。", "私はハノイに住んでいます。"],
    }),
    question("Tôi không biết số điện thoại của Maria.", {
      answer: "マリアさんの電話番号を知りません。",
      acceptedAnswers: ["わたしはマリアさんの電話番号を知りません。", "私はマリアさんの電話番号を知りません。"],
    }),
    question("Tôi đã kết hôn.", {
      answer: "結婚しています。",
      acceptedAnswers: ["わたしは結婚しています。", "私は結婚しています。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("この人はどこに住んでいますか。", {
      options: ["東京", "大阪", "京都"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 今、大阪に住んでいます。",
    }),
    question("この人は結婚していますか。", {
      options: ["はい、しています", "いいえ、していません", "わかりません"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 結婚していません。",
    }),
    question("だれと住んでいますか。", {
      options: ["家族", "友達", "一人で"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 一人でマンションに住んでいます。",
    }),
    question("マンションで何をしてはいけませんか。", {
      options: ["犬を飼うこと", "音楽を聞くこと", "友達と食事すること"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 犬を飼ってはいけません。",
    }),
    question("部屋で何をしてもいいですか。", {
      options: ["犬を飼うこと", "友達と食事すること", "会社へ行くこと"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 友達と食事してもいいです。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "15",
  level: "N5",
  category: "exercises",
  lessonNumber: 15,
  title: "Ngữ pháp bài 15 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;