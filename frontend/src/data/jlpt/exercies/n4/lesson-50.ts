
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
私はABC会社の社員です。
先週、初めて外国のお客様に会いました。

私はお客様に「私は営業部の山田と申します」と自己紹介しました。
そして、会社の商品についてご説明しました。
お客様は私の説明をよく聞いてくださいました。

そのあと、お客様は社長に会いたいとおっしゃいました。
私は「社長に確認してから、ご連絡いたします」と申し上げました。
社長に確認すると、午後三時にお会いできることになりました。

午後、お客様を社長の部屋へご案内しました。
社長はお客様に「こちらにお掛けください」とおっしゃいました。
私はお茶をお持ちして、会議室を出ました。

帰るとき、お客様は「今日はありがとうございました」とおっしゃいました。
私は「いいえ、こちらこそありがとうございました。またお目にかかりたいと思います」と申し上げました。
とてもいい経験になりました。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("私は山田と（　　　）。", {
      options: ["申します", "おっしゃいます", "なさいます", "いらっしゃいます"],
      answerIndex: 0,
      answer: "申します",
      explanation: "申します là khiêm nhường ngữ của 言います, thường dùng khi tự giới thiệu tên.",
    }),
    question("私は明日、先生のところへ（　　　）。", {
      options: ["いらっしゃいます", "参ります", "おっしゃいます", "なさいます"],
      answerIndex: 1,
      answer: "参ります",
      explanation: "参ります là khiêm nhường ngữ của 行きます và 来ます.",
    }),
    question("私はこの本を（　　　）。", {
      options: ["ご覧になりました", "拝見しました", "おっしゃいました", "召し上がりました"],
      answerIndex: 1,
      answer: "拝見しました",
      explanation: "拝見します là khiêm nhường ngữ của 見ます.",
    }),
    question("私は先生のお名前を（　　　）。", {
      options: ["存じています", "おっしゃっています", "ご覧になっています", "召し上がっています"],
      answerIndex: 0,
      answer: "存じています",
      explanation: "存じています là cách nói khiêm nhường của 知っています.",
    }),
    question("私は先生に（　　　）ことができて、うれしいです。", {
      options: ["お目にかかる", "ご覧になる", "おっしゃる", "召し上がる"],
      answerIndex: 0,
      answer: "お目にかかる",
      explanation: "お目にかかる là khiêm nhường ngữ của 会う.",
    }),
    question("私が荷物を（　　　）。", {
      options: ["お持ちします", "お持ちになります", "持っていらっしゃいます", "持たれます"],
      answerIndex: 0,
      answer: "お持ちします",
      explanation: "お持ちします là khiêm nhường ngữ của 持ちます.",
    }),
    question("私は先生に資料を（　　　）。", {
      options: ["お渡しします", "お渡しになります", "おっしゃいます", "ご覧になります"],
      answerIndex: 0,
      answer: "お渡しします",
      explanation: "お渡しします là cách nói khiêm nhường của 渡します.",
    }),
    question("私は先生に日本語を（　　　）。", {
      options: ["お教えになります", "お教えします", "教えていらっしゃいます", "教えられます"],
      answerIndex: 1,
      answer: "お教えします",
      explanation: "お教えします là cách nói khiêm nhường của 教えます khi người nói thực hiện hành động.",
    }),
    question("私はそのことをよく（　　　）。", {
      options: ["存じております", "ご存じになります", "おっしゃいます", "いらっしゃいます"],
      answerIndex: 0,
      answer: "存じております",
      explanation: "存じております là cách nói khiêm nhường, trang trọng của 知っています.",
    }),
    question("こちらは受付（　　　）。", {
      options: ["でございます", "でいらっしゃいます", "でおります", "で参ります"],
      answerIndex: 0,
      answer: "でございます",
      explanation: "でございます là cách nói trang trọng của です.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("私は田中と＿＿＿＿。 (言います)", {
      answer: "申します",
      acceptedAnswers: ["申します"],
      explanation: "申します là khiêm nhường ngữ của 言います.",
    }),
    question("明日、先生の研究室へ＿＿＿＿。 (行きます)", {
      answer: "参ります",
      acceptedAnswers: ["参ります"],
      explanation: "参ります là khiêm nhường ngữ của 行きます.",
    }),
    question("先生の写真を＿＿＿＿。 (見ます)", {
      answer: "拝見します",
      acceptedAnswers: ["拝見します"],
      explanation: "拝見します là khiêm nhường ngữ của 見ます.",
    }),
    question("私はその方のお名前を＿＿＿＿。 (知っています)", {
      answer: "存じています",
      acceptedAnswers: ["存じています", "存じております"],
      explanation: "存じています／存じております là cách nói khiêm nhường của 知っています.",
    }),
    question("午後三時に先生に＿＿＿＿予定です。 (会います)", {
      answer: "お目にかかる",
      acceptedAnswers: ["お目にかかる"],
      explanation: "お目にかかる là khiêm nhường ngữ của 会う.",
    }),
    question("私が資料を＿＿＿＿。 (説明します)", {
      answer: "ご説明します",
      acceptedAnswers: ["ご説明します"],
      explanation: "ご説明します là cách nói khiêm nhường của 説明します.",
    }),
    question("私が先生のお荷物を＿＿＿＿。 (持ちます)", {
      answer: "お持ちします",
      acceptedAnswers: ["お持ちします"],
      explanation: "お持ちします là khiêm nhường ngữ của 持ちます.",
    }),
    question("こちらは会議室＿＿＿＿。 (です)", {
      answer: "でございます",
      acceptedAnswers: ["でございます"],
      explanation: "でございます là cách nói trang trọng của です.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp thành câu: Tôi tên là Yamada.", {
      tokens: ["私は", "山田と", "申します", "。"],
      answer: "私は山田と申します。",
      acceptedAnswers: ["私は山田と申します。"],
      explanation: "申します là khiêm nhường ngữ của 言います, dùng khi tự giới thiệu.",
    }),
    question("Sắp xếp thành câu: Ngày mai tôi sẽ đến trường của thầy/cô.", {
      tokens: ["明日", "先生の学校へ", "参ります", "。"],
      answer: "明日先生の学校へ参ります。",
      acceptedAnswers: ["明日先生の学校へ参ります。"],
      explanation: "参ります là khiêm nhường ngữ của 行きます.",
    }),
    question("Sắp xếp thành câu: Tôi đã xem tài liệu này.", {
      tokens: ["私は", "この資料を", "拝見しました", "。"],
      answer: "私はこの資料を拝見しました。",
      acceptedAnswers: ["私はこの資料を拝見しました。"],
      explanation: "拝見しました là khiêm nhường ngữ của 見ました.",
    }),
    question("Sắp xếp thành câu: Tôi muốn gặp thầy/cô.", {
      tokens: ["先生に", "お目にかかりたい", "です", "。"],
      answer: "先生にお目にかかりたいです。",
      acceptedAnswers: ["先生にお目にかかりたいです。"],
      explanation: "お目にかかる là khiêm nhường ngữ của 会う.",
    }),
    question("Sắp xếp thành câu: Tôi sẽ giải thích về sản phẩm.", {
      tokens: ["私が", "商品について", "ご説明します", "。"],
      answer: "私が商品についてご説明します。",
      acceptedAnswers: ["私が商品についてご説明します。"],
      explanation: "ご説明します là cách nói khiêm nhường của 説明します.",
    }),
    question("Sắp xếp thành câu: Tôi biết tên của thầy/cô.", {
      tokens: ["私は", "先生のお名前を", "存じています", "。"],
      answer: "私は先生のお名前を存じています。",
      acceptedAnswers: ["私は先生のお名前を存じています。"],
      explanation: "存じています là khiêm nhường ngữ của 知っています.",
    }),
    question("Sắp xếp thành câu: Đây là phòng tiếp tân.", {
      tokens: ["こちらは", "受付", "でございます", "。"],
      answer: "こちらは受付でございます。",
      acceptedAnswers: ["こちらは受付でございます。"],
      explanation: "でございます là cách nói trang trọng của です.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Tôi tên là Tanaka.", {
      answer: "私は田中と申します。",
      acceptedAnswers: ["私は田中と申します。", "田中と申します。"],
      explanation: "申します là khiêm nhường ngữ của 言います.",
    }),
    question("Ngày mai tôi sẽ đến công ty của thầy/cô.", {
      answer: "明日先生の会社へ参ります。",
      acceptedAnswers: ["明日先生の会社へ参ります。"],
      explanation: "参ります là khiêm nhường ngữ của 行きます.",
    }),
    question("Tôi đã xem tài liệu của giám đốc.", {
      answer: "社長の資料を拝見しました。",
      acceptedAnswers: ["社長の資料を拝見しました。"],
      explanation: "拝見しました là khiêm nhường ngữ của 見ました.",
    }),
    question("Tôi biết tên của thầy/cô.", {
      answer: "先生のお名前を存じています。",
      acceptedAnswers: [
        "先生のお名前を存じています。",
        "先生のお名前を存じております。",
      ],
      explanation: "存じています／存じております là cách nói khiêm nhường của 知っています.",
    }),
    question("Tôi rất vui vì được gặp giám đốc.", {
      answer: "社長にお目にかかれて、うれしいです。",
      acceptedAnswers: ["社長にお目にかかれて、うれしいです。"],
      explanation: "お目にかかる là khiêm nhường ngữ của 会う; お目にかかれて là thể khả năng nối với て.",
    }),
    question("Tôi sẽ giải thích về kế hoạch.", {
      answer: "私が計画についてご説明します。",
      acceptedAnswers: [
        "私が計画についてご説明します。",
        "計画についてご説明します。",
      ],
      explanation: "ご説明します là cách nói khiêm nhường của 説明します.",
    }),
    question("Đây là phòng họp.", {
      answer: "こちらは会議室でございます。",
      acceptedAnswers: ["こちらは会議室でございます。"],
      explanation: "でございます là cách nói trang trọng của です.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("山田さんはどこの会社の社員ですか。", {
      options: ["ABC会社", "日本銀行", "学校", "病院"],
      answerIndex: 0,
      answer: "ABC会社",
      explanation: "Bài đọc có câu 私はABC会社の社員です.",
    }),
    question("山田さんはお客様に何と自己紹介しましたか。", {
      options: [
        "私は社長です",
        "私は営業部の山田と申します",
        "私は先生です",
        "私は田中と申します",
      ],
      answerIndex: 1,
      answer: "私は営業部の山田と申します",
      explanation: "山田さんは「私は営業部の山田と申します」と自己紹介しました.",
    }),
    question("山田さんはお客様に何について説明しましたか。", {
      options: ["会社の歴史", "日本の文化", "会社の商品", "新しい学校"],
      answerIndex: 2,
      answer: "会社の商品",
      explanation: "Bài đọc ghi 会社の商品についてご説明しました.",
    }),
    question("お客様は誰に会いたいと言いましたか。", {
      options: ["先生", "社長", "部長", "山田さんの友達"],
      answerIndex: 1,
      answer: "社長",
      explanation: "お客様は社長に会いたいとおっしゃいました.",
    }),
    question("社長は何時にお客様と会うことになりましたか。", {
      options: ["午前九時", "午前十時", "午後二時", "午後三時"],
      answerIndex: 3,
      answer: "午後三時",
      explanation: "社長に確認すると、午後三時にお会いできることになりました.",
    }),
    question("山田さんはお客様をどこへ案内しましたか。", {
      options: ["社長の部屋", "食堂", "駅", "工場"],
      answerIndex: 0,
      answer: "社長の部屋",
      explanation: "午後、お客様を社長の部屋へご案内しました.",
    }),
    question("お客様が帰るとき、山田さんは何と言いましたか。", {
      options: [
        "またお目にかかりたいと思います",
        "明日学校へ参ります",
        "資料を拝見します",
        "社長に申し上げます",
      ],
      answerIndex: 0,
      answer: "またお目にかかりたいと思います",
      explanation: "山田さんは「またお目にかかりたいと思います」と申し上げました.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "50",
  level: "N5",
  category: "exercises",
  lessonNumber: 50,
  title: "Ngữ pháp bài 50 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
