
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
わたしは去年、日本へ来ました。日本で働くために、日本語を勉強しています。
毎日、仕事が終わってから、二時間ぐらい日本語を勉強します。

日本語を覚えるのに、時間がかかります。でも、日本語の勉強はおもしろいです。
漢字を書くのに、この辞書を使っています。この辞書は漢字の意味を調べるのにとても便利です。

わたしは日本で家を買うために、お金を貯めています。
家を買うのに、たくさんお金が必要です。
健康のために、毎朝ジョギングもしています。

将来、日本語が上手になったら、日本の会社で働きたいと思っています。
そのために、これからも毎日勉強を続けます。
`;

const sections: ExerciseSection[] = [
  // 1. Multiple choice
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("日本で働く（　　　）、日本語を勉強しています。", {
      options: ["ために", "のに", "ので", "のは"],
      answerIndex: 0,
      answer: "ために",
      explanation:
        "Vる + ために diễn tả mục đích. Học tiếng Nhật để làm việc ở Nhật.",
    }),
    question("健康（　　　）、毎日運動しています。", {
      options: ["のために", "ために", "のに", "ので"],
      answerIndex: 0,
      answer: "のために",
      explanation:
        "Danh từ + のために diễn tả mục đích hoặc lợi ích: vì sức khỏe.",
    }),
    question("このはさみは紙を切る（　　　）使います。", {
      options: ["ために", "のに", "ので", "のは"],
      answerIndex: 1,
      answer: "のに",
      explanation:
        "Vる + のに使います: dùng để làm việc gì. はさみ dùng để cắt giấy.",
    }),
    question("この辞書は漢字の意味を調べる（　　　）便利です。", {
      options: ["ために", "のに", "ので", "のが"],
      answerIndex: 1,
      answer: "のに",
      explanation:
        "Vる + のに便利です: tiện cho việc làm gì.",
    }),
    question("駅まで歩いて行く（　　　）、20分ぐらいかかります。", {
      options: ["ために", "のに", "ので", "のは"],
      answerIndex: 1,
      answer: "のに",
      explanation:
        "Vる + のに時間がかかります: mất thời gian để làm việc gì.",
    }),
    question("この車を買う（　　　）、300万円必要です。", {
      options: ["のに", "ため", "ので", "のは"],
      answerIndex: 0,
      answer: "のに",
      explanation:
        "Vる + のにお金が必要です: cần tiền để làm việc gì.",
    }),
    question("家を建てる（　　　）、土地を買いました。", {
      options: ["のに", "ために", "ので", "のが"],
      answerIndex: 1,
      answer: "ために",
      explanation:
        "Vる + ために diễn tả mục đích của hành động phía sau.",
    }),
    question("このナイフは果物を切る（　　　）使います。", {
      options: ["のに", "ために", "ので", "のは"],
      answerIndex: 0,
      answer: "のに",
      explanation:
        "Vる + のに使います: sử dụng vào việc gì.",
    }),
    question("日本語を覚える（　　　）、時間がかかります。", {
      options: ["ために", "のに", "ので", "のは"],
      answerIndex: 1,
      answer: "のに",
      explanation:
        "Vる + のに時間がかかります: tốn thời gian để ghi nhớ tiếng Nhật.",
    }),
    question("母（　　　）、プレゼントを買いました。", {
      options: ["のために", "のに", "ため", "ので"],
      answerIndex: 0,
      answer: "のために",
      explanation:
        "Danh từ + のために: vì/cho ai đó. 母のために là vì mẹ.",
    }),
  ]),

  // 2. Fill in the blanks
  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("日本へ留学する＿＿＿＿、お金を貯めています。", {
      answer: "ために",
      acceptedAnswers: ["ために"],
      explanation: "Vる + ために: để đi du học Nhật Bản.",
    }),
    question("家族＿＿＿＿、一生懸命働いています。", {
      answer: "のために",
      acceptedAnswers: ["のために"],
      explanation: "Danh từ + のために: vì gia đình.",
    }),
    question("このペンは名前を書く＿＿＿＿使います。", {
      answer: "のに",
      acceptedAnswers: ["のに"],
      explanation: "Vる + のに使います: dùng để viết tên.",
    }),
    question("このアプリは日本語を勉強する＿＿＿＿便利です。", {
      answer: "のに",
      acceptedAnswers: ["のに"],
      explanation: "Vる + のに便利です: tiện cho việc học tiếng Nhật.",
    }),
    question("漢字を全部覚える＿＿＿＿、時間がかかります。", {
      answer: "のに",
      acceptedAnswers: ["のに"],
      explanation: "Vる + のに時間がかかります: tốn thời gian để nhớ hết chữ Hán.",
    }),
    question("新しい車を買う＿＿＿＿、お金が必要です。", {
      answer: "のに",
      acceptedAnswers: ["のに"],
      explanation: "Vる + のにお金が必要です: cần tiền để mua xe mới.",
    }),
    question("健康＿＿＿＿、毎朝散歩しています。", {
      answer: "のために",
      acceptedAnswers: ["のために"],
      explanation: "健康のために: vì sức khỏe.",
    }),
    question("この機械は野菜を切る＿＿＿＿使います。", {
      answer: "のに",
      acceptedAnswers: ["のに"],
      explanation: "Vる + のに使います: dùng máy này để cắt rau.",
    }),
  ]),

  // 3. Sentence ordering
  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp: Tôi học tiếng Nhật để làm việc ở Nhật.", {
      tokens: ["日本で", "働く", "ために", "日本語を", "勉強しています"],
      answer: "日本で働くために日本語を勉強しています。",
      acceptedAnswers: ["日本で働くために日本語を勉強しています。"],
      explanation: "日本で働くために = để làm việc ở Nhật.",
    }),
    question("Sắp xếp: Vì sức khỏe, tôi tập thể dục mỗi ngày.", {
      tokens: ["健康のために", "毎日", "運動しています"],
      answer: "健康のために毎日運動しています。",
      acceptedAnswers: ["健康のために毎日運動しています。"],
      explanation: "健康のために đứng trước hành động được thực hiện vì sức khỏe.",
    }),
    question("Sắp xếp: Cái kéo này dùng để cắt giấy.", {
      tokens: ["このはさみは", "紙を", "切るのに", "使います"],
      answer: "このはさみは紙を切るのに使います。",
      acceptedAnswers: ["このはさみは紙を切るのに使います。"],
      explanation: "Vる + のに使います: dùng để làm gì.",
    }),
    question("Sắp xếp: Cuốn từ điển này rất tiện để tra chữ Hán.", {
      tokens: ["この辞書は", "漢字を", "調べるのに", "とても便利です"],
      answer: "この辞書は漢字を調べるのにとても便利です。",
      acceptedAnswers: ["この辞書は漢字を調べるのにとても便利です。"],
      explanation: "Vる + のに便利です: tiện cho việc làm gì.",
    }),
    question("Sắp xếp: Để mua nhà, tôi đang tiết kiệm tiền.", {
      tokens: ["家を", "買うために", "お金を", "貯めています"],
      answer: "家を買うためにお金を貯めています。",
      acceptedAnswers: ["家を買うためにお金を貯めています。"],
      explanation: "家を買うために = để mua nhà.",
    }),
    question("Sắp xếp: Để đi đến nhà ga, mất khoảng 10 phút.", {
      tokens: ["駅まで", "行くのに", "10分ぐらい", "かかります"],
      answer: "駅まで行くのに10分ぐらいかかります。",
      acceptedAnswers: ["駅まで行くのに10分ぐらいかかります。"],
      explanation: "Vる + のに時間がかかります: mất thời gian để làm gì.",
    }),
    question("Sắp xếp: Tôi mua quà cho mẹ.", {
      tokens: ["母のために", "プレゼントを", "買いました"],
      answer: "母のためにプレゼントを買いました。",
      acceptedAnswers: ["母のためにプレゼントを買いました。"],
      explanation: "母のために: vì mẹ/cho mẹ.",
    }),
  ]),

  // 4. Vietnamese to Japanese translation
  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Tôi học tiếng Nhật để làm việc ở Nhật Bản.", {
      answer: "日本で働くために、日本語を勉強しています。",
      acceptedAnswers: [
        "日本で働くために日本語を勉強しています。",
        "日本で働くために、日本語を勉強しています。",
      ],
      explanation: "Dùng Vる + ために để diễn tả mục đích.",
    }),
    question("Vì sức khỏe, tôi chạy bộ mỗi sáng.", {
      answer: "健康のために、毎朝ジョギングをしています。",
      acceptedAnswers: [
        "健康のために毎朝ジョギングをしています。",
        "健康のために、毎朝ジョギングをしています。",
      ],
      explanation: "健康のために: vì sức khỏe.",
    }),
    question("Cái kéo này dùng để cắt giấy.", {
      answer: "このはさみは紙を切るのに使います。",
      acceptedAnswers: ["このはさみは紙を切るのに使います。"],
      explanation: "Vる + のに使います: dùng để làm gì.",
    }),
    question("Cuốn từ điển này rất tiện để tra chữ Hán.", {
      answer: "この辞書は漢字を調べるのにとても便利です。",
      acceptedAnswers: ["この辞書は漢字を調べるのにとても便利です。"],
      explanation: "Vる + のに便利です: tiện cho việc làm gì.",
    }),
    question("Để đi đến trường, mất khoảng 30 phút.", {
      answer: "学校へ行くのに30分ぐらいかかります。",
      acceptedAnswers: [
        "学校へ行くのに30分ぐらいかかります。",
        "学校に行くのに30分ぐらいかかります。",
      ],
      explanation: "Vる + のに時間がかかります: mất thời gian để làm gì.",
    }),
    question("Để mua chiếc máy tính này, cần 10 man yên.", {
      answer: "このパソコンを買うのに10万円必要です。",
      acceptedAnswers: [
        "このパソコンを買うのに10万円必要です。",
        "このパソコンを買うのに10万円が必要です。",
      ],
      explanation: "Vる + のにお金が必要です: cần tiền để làm gì.",
    }),
    question("Tôi đã mua hoa cho cô giáo.", {
      answer: "先生のために花を買いました。",
      acceptedAnswers: ["先生のために花を買いました。"],
      explanation: "先生のために: vì/cho cô giáo.",
    }),
  ]),

  // 5. Reading comprehension
  section("reading", "Phần 5 · Đọc hiểu", [
    question("筆者は何のために日本語を勉強していますか。", {
      options: [
        "日本で働くためです。",
        "日本で旅行するためです。",
        "日本で買い物するためです。",
        "日本で友達に会うためです。",
      ],
      answerIndex: 0,
      answer: "日本で働くためです。",
      explanation: "Bài đọc nói 筆者 học tiếng Nhật để làm việc ở Nhật.",
    }),
    question("筆者は毎日、どのくらい日本語を勉強しますか。", {
      options: ["一時間ぐらい", "二時間ぐらい", "三時間ぐらい", "四時間ぐらい"],
      answerIndex: 1,
      answer: "二時間ぐらい",
      explanation: "Bài đọc có câu: 二時間ぐらい日本語を勉強します.",
    }),
    question("漢字を書くのに、何を使っていますか。", {
      options: ["この辞書", "このペン", "このノート", "このパソコン"],
      answerIndex: 0,
      answer: "この辞書",
      explanation: "筆者 dùng cuốn từ điển này khi viết chữ Hán.",
    }),
    question("この辞書は何を調べるのに便利ですか。", {
      options: [
        "文法の意味",
        "漢字の意味",
        "駅の場所",
        "日本の歴史",
      ],
      answerIndex: 1,
      answer: "漢字の意味",
      explanation: "Từ điển tiện để tra nghĩa của chữ Hán.",
    }),
    question("筆者は何のためにお金を貯めていますか。", {
      options: [
        "車を買うためです。",
        "旅行するためです。",
        "家を買うためです。",
        "本を買うためです。",
      ],
      answerIndex: 2,
      answer: "家を買うためです。",
      explanation: "Bài đọc nói 筆者 tiết kiệm tiền để mua nhà ở Nhật.",
    }),
    question("筆者は健康のために何をしていますか。", {
      options: [
        "毎朝ジョギングをしています。",
        "毎晩テレビを見ています。",
        "毎日お酒を飲んでいます。",
        "毎週旅行しています。",
      ],
      answerIndex: 0,
      answer: "毎朝ジョギングをしています。",
      explanation: "筆者 chạy bộ mỗi sáng vì sức khỏe.",
    }),
    question("筆者は将来、何をしたいと思っていますか。", {
      options: [
        "日本の大学で勉強したいです。",
        "日本の会社で働きたいです。",
        "自分の店を開きたいです。",
        "国へ帰りたいです。",
      ],
      answerIndex: 1,
      answer: "日本の会社で働きたいです。",
      explanation: "Trong tương lai, 筆者 muốn làm việc tại một công ty Nhật Bản.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "42",
  level: "N5",
  category: "exercises",
  lessonNumber: 42,
  title: "Ngữ pháp bài 42 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
