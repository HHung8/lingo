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

const readingPassage = `日曜日の約束

ミラー：ねえ、田中さん、日曜日ひま？

田中：うん、ひまだよ。どうして？

ミラー：いっしょに映画を見に行かない？

田中：いいね。何の映画？

ミラー：日本のアニメだよ。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("「行きます」の普通形（thể thường）はどれですか。", {
      options: ["行きる", "行く", "行った", "行かない"],
      answerIndex: 1,
      explanation: "Thể thường khẳng định hiện tại = thể từ điển (行きます → 行く).",
    }),
    question("「食べませんでした」の普通形はどれですか。", {
      options: ["食べない", "食べなかった", "食べた", "食べます"],
      answerIndex: 1,
      explanation: "Phủ định quá khứ thể thường: Vなかった (食べなかった).",
    }),
    question("「おいしいです」の普通形はどれですか。", {
      options: ["おいしいだ", "おいしい", "おいしくだ", "おいしです"],
      answerIndex: 1,
      explanation: "Tính từ い: bỏ です, giữ nguyên (おいしいです → おいしい).",
    }),
    question("「きれいです」の普通形はどれですか。", {
      options: ["きれい", "きれいだ", "きれいです", "きれいな"],
      answerIndex: 1,
      explanation: "Tính từ な / danh từ: です → だ (きれいです → きれいだ).",
    }),
    question("A：コーヒーを飲む？B：（　）、飲む。", {
      options: ["ううん", "うん", "いいえ", "はい"],
      answerIndex: 1,
      explanation: "Trả lời đồng ý trong văn nói thân mật: うん (thay cho はい).",
    }),
    question("A：あした来る？B：ううん、（　）。", {
      options: ["来る", "来ない", "来た", "来ます"],
      answerIndex: 1,
      explanation: "Phủ định thân mật: ううん、来ない。",
    }),
    question("「いいえ」のくだけた言い方（cách nói thân mật）はどれですか。", {
      options: ["うん", "ううん", "そう", "ええ"],
      answerIndex: 1,
      explanation: "ううん là cách nói thân mật của いいえ, còn うん là của はい.",
    }),
    question("A：あした、ひま？B：うん、ひま（　）よ。", {
      options: ["だ", "です", "ます", "い"],
      answerIndex: 0,
      explanation: "Tính từ な thể thường khẳng định: ひま → ひまだ.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("「食べます」の普通形は「食べ（_____）」です。", {
      answer: "る",
      explanation: "Nhóm II: bỏ ます + る.",
    }),
    question("「飲みません」の普通形は「飲ま（_____）」です。", {
      answer: "ない",
      explanation: "Phủ định thể thường: Vない.",
    }),
    question("「行きました」の普通形は「行っ（_____）」です。", {
      answer: "た",
      explanation: "Quá khứ thể thường: Vた (行く → 行った).",
    }),
    question("A：昨日、パーティーに行った？B：ううん、行か（_____）。", {
      answer: "なかった",
      explanation: "Phủ định quá khứ: Vなかった.",
    }),
    question("「静かです」の普通形は「静か（_____）」です。", {
      answer: "だ",
      explanation: "Tính từ な: です → だ.",
    }),
    question("A：いっしょに行く？B：（_____）、行く。", {
      answer: "うん",
      acceptedAnswers: ["ええ"],
      explanation: "Đồng ý thân mật: うん.",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "昨日映画を見た",
      tokens: ["を", "昨日", "映画", "見た"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "今日は忙しくない",
      tokens: ["は", "今日", "忙しく", "ない"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "あした友達と会う",
      tokens: ["と", "あした", "友達", "会う"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "この本はおもしろかった",
      tokens: ["は", "この", "本", "おもしろかった"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "田中さんは来なかった",
      tokens: ["は", "田中さん", "来なかった"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日本語は難しいけどおもしろい",
      tokens: ["は", "日本語", "難しい", "けど", "おもしろい"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật（thể thân mật）", [
    question("Mai cậu có đi không?", {
      answer: "あした行く？",
      acceptedAnswers: ["あした行く?", "明日行く？", "明日行く?", "あした行くの？", "あした行くの?"],
    }),
    question("Hôm qua tớ không đi học.", {
      answer: "昨日、学校へ行かなかった。",
      acceptedAnswers: ["昨日学校へ行かなかった。", "昨日、学校に行かなかった。", "昨日学校に行かなかった。"],
    }),
    question("Cái này ngon!", {
      answer: "これ、おいしい。",
      acceptedAnswers: ["これはおいしい。", "これ、おいしいね。", "これおいしい。"],
    }),
    question("Ừ, tớ rảnh.", {
      answer: "うん、ひまだ。",
      acceptedAnswers: ["うん、ひまだよ。", "うん、ひま。"],
    }),
    question("Hôm qua cậu đã xem phim à?", {
      answer: "昨日映画を見た？",
      acceptedAnswers: ["昨日映画を見た?", "昨日、映画を見た？", "昨日、映画を見た?", "昨日映画を見たの？"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("田中さんは日曜日ひまですか。", {
      options: ["ひまです", "忙しいです", "わかりません"],
      answerIndex: 0,
      explanation: "Tanaka nói うん、ひまだよ。",
    }),
    question("ミラーさんは何に誘いましたか。", {
      options: ["映画を見に行くこと", "買い物に行くこと", "ごはんを食べること"],
      answerIndex: 0,
      explanation: "Miller nói いっしょに映画を見に行かない？",
    }),
    question("何の映画ですか。", {
      options: ["日本のアニメ", "アメリカの映画", "フランスの映画"],
      answerIndex: 0,
      explanation: "Miller nói 日本のアニメだよ。",
    }),
    question("田中さんはどう答えましたか。", {
      options: ["いやだ", "いいね", "わからない"],
      answerIndex: 1,
      explanation: "Tanaka nói いいね (hay đấy, được đấy).",
    }),
    question("「うん」はどんな意味ですか。", {
      options: ["Vâng / Ừ", "Không", "Cảm ơn"],
      answerIndex: 0,
      explanation: "うん là cách nói thân mật của はい.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "20",
  level: "N5",
  category: "exercises",
  lessonNumber: 20,
  title: "Ngữ pháp bài 20 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;