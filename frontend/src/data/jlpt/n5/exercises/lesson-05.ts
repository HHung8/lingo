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

const readingPassage = `わたしの旅行

先週の日曜日、わたしは友達と京都へ行きました。

東京から京都まで電車で行きました。

夜8時にうちへ帰りました。

来月は、家族と大阪へ行きます。バスで行きます。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("学校（　）行きます。", {
      options: ["を", "へ", "で", "が"],
      answerIndex: 1,
      explanation: "へ (đọc là え) chỉ hướng di chuyển, đi cùng 行きます/来ます/帰ります.",
    }),
    question("電車（　）会社へ行きます。", {
      options: ["に", "を", "で", "と"],
      answerIndex: 2,
      explanation: "で chỉ phương tiện di chuyển (bằng tàu điện).",
    }),
    question("友達（　）日本へ来ました。", {
      options: ["で", "と", "を", "が"],
      answerIndex: 1,
      explanation: "と chỉ người cùng thực hiện hành động (cùng với bạn).",
    }),
    question("A：（　）日本へ来ましたか。B：去年の12月に来ました。", {
      options: ["どこ", "何", "いつ", "だれ"],
      answerIndex: 2,
      explanation: "いつ là từ để hỏi thời điểm. Câu trả lời nói về thời gian (tháng 12 năm ngoái).",
    }),
    question("一人（　）図書館へ行きます。", {
      options: ["で", "と", "に", "を"],
      answerIndex: 0,
      explanation: "一人で nghĩa là “một mình”. Không dùng と vì không có người đi cùng.",
    }),
    question("日曜日はどこ（　）行きませんでした。", {
      options: ["へ", "へも", "を", "に"],
      answerIndex: 1,
      explanation: "どこへも ～ません nghĩa là “không đi đâu cả”.",
    }),
    question("うちから駅まで（　）行きます。（đi bộ）", {
      options: ["バスで", "歩いて", "タクシーで", "電車で"],
      answerIndex: 1,
      explanation: "歩いて nghĩa là “đi bộ”, không dùng で.",
    }),
    question("「4月1日」はどう読みますか。", {
      options: ["しがつついたち", "よんがつついたち", "しがついちにち", "よんがついちにち"],
      answerIndex: 0,
      explanation: "4月 đọc là しがつ, 1日 đọc đặc biệt là ついたち.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("毎日、うち（_____）帰ります。", {
      answer: "へ",
      acceptedAnswers: ["に"],
      explanation: "Chỉ hướng đến nơi dùng へ (cũng có thể dùng に).",
    }),
    question("バス（_____）会社へ行きます。", {
      answer: "で",
    }),
    question("家族（_____）日本へ来ました。", {
      answer: "と",
    }),
    question("A：（_____）ベトナムへ帰りますか。B：来月帰ります。", {
      answer: "いつ",
    }),
    question("今日はどこへも行き（_____）。（không đi đâu cả）", {
      answer: "ません",
    }),
    question("誕生日は5（_____）3日です。", {
      answer: "月",
      acceptedAnswers: ["がつ"],
      explanation: "月 (がつ) là hậu tố chỉ tháng. 3日 đọc là みっか.",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "学校へ行きます",
      tokens: ["行きます", "学校", "へ"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "電車で会社へ行きます",
      tokens: ["で", "会社", "電車", "行きます", "へ"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "友達と日本へ来ました",
      tokens: ["と", "来ました", "友達", "日本", "へ"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "いつ国へ帰りますか",
      tokens: ["帰りますか", "いつ", "国", "へ"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "日曜日はどこへも行きませんでした",
      tokens: ["へも", "どこ", "行きませんでした", "日曜日", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "タクシーで駅へ行きます",
      tokens: ["で", "駅", "タクシー", "行きます", "へ"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Tôi đi đến trường.", {
      answer: "学校へ行きます。",
      acceptedAnswers: ["わたしは学校へ行きます。", "私は学校へ行きます。"],
    }),
    question("Tôi đi đến công ty bằng tàu điện.", {
      answer: "電車で会社へ行きます。",
      acceptedAnswers: ["わたしは電車で会社へ行きます。", "私は電車で会社へ行きます。"],
    }),
    question("Tôi đã đến Nhật cùng với gia đình.", {
      answer: "家族と日本へ来ました。",
      acceptedAnswers: ["わたしは家族と日本へ来ました。", "私は家族と日本へ来ました。"],
    }),
    question("Khi nào bạn về nước?", {
      answer: "いつ国へ帰りますか。",
      acceptedAnswers: ["いつ国へ帰りますか？", "あなたはいつ国へ帰りますか。"],
    }),
    question("Hôm qua tôi không đi đâu cả.", {
      answer: "きのうはどこへも行きませんでした。",
      acceptedAnswers: [
        "昨日はどこへも行きませんでした。",
        "きのうどこへも行きませんでした。",
        "昨日どこへも行きませんでした。",
      ],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("いつ京都へ行きましたか。", {
      options: ["先週の日曜日", "先週の土曜日", "来月"],
      answerIndex: 0,
      explanation: "Đoạn văn nói 先週の日曜日、わたしは友達と京都へ行きました。",
    }),
    question("だれと京都へ行きましたか。", {
      options: ["家族", "友達", "一人"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 友達と京都へ行きました。",
    }),
    question("何で京都へ行きましたか。", {
      options: ["バス", "タクシー", "電車"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 東京から京都まで電車で行きました。",
    }),
    question("何時にうちへ帰りましたか。", {
      options: ["夜7時", "夜8時", "夜9時"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 夜8時にうちへ帰りました。",
    }),
    question("来月、だれと大阪へ行きますか。", {
      options: ["友達", "一人", "家族"],
      answerIndex: 2,
      explanation: "Đoạn văn nói 来月は、家族と大阪へ行きます。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "5",
  level: "N5",
  category: "exercises",
  lessonNumber: 5,
  title: "Ngữ pháp bài 5 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;