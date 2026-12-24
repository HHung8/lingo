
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
私の会社には田中部長がいます。
部長は毎朝八時に会社へいらっしゃいます。
そして、九時から会議をなさいます。

部長はとても親切な人です。
社員に話すとき、いつも丁寧に話してくださいます。
会議では、新しい計画について説明なさいます。
わからないことがあれば、部長に聞いてもいいです。

先週、社長が会社にいらっしゃいました。
社長は新しい工場をご覧になってから、社員と昼ご飯を召し上がりました。
午後、社長は会議室で部長とお話しになりました。

明日は社長が私たちの会社を訪問なさいます。
部長は「社長がいらっしゃったら、こちらへご案内してください」と言いました。
私は社長に失礼のないように、丁寧に話したいと思います。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("社長はもう会社に（　　　）。", {
      options: ["来ました", "いらっしゃいました", "参りました", "おります"],
      answerIndex: 1,
      answer: "いらっしゃいました",
      explanation: "いらっしゃいます là kính ngữ của 来ます, dùng khi nói về hành động của người đáng kính.",
    }),
    question("先生は何と（　　　）か。", {
      options: ["言います", "申します", "おっしゃいます", "申し上げます"],
      answerIndex: 2,
      answer: "おっしゃいます",
      explanation: "おっしゃいます là kính ngữ của 言います.",
    }),
    question("部長は毎朝コーヒーを（　　　）。", {
      options: ["召し上がります", "いただきます", "飲まれますか", "おります"],
      answerIndex: 0,
      answer: "召し上がります",
      explanation: "召し上がります là kính ngữ của 食べます và 飲みます.",
    }),
    question("社長はこの写真を（　　　）か。", {
      options: ["見ます", "拝見します", "ご覧になります", "見せていただきます"],
      answerIndex: 2,
      answer: "ご覧になります",
      explanation: "ご覧になります là kính ngữ của 見ます.",
    }),
    question("先生はもうお帰りに（　　　）。", {
      options: ["しました", "なりました", "いたしました", "ございます"],
      answerIndex: 1,
      answer: "なりました",
      explanation: "お帰りになる là cách nói kính ngữ của 帰ります.",
    }),
    question("部長は明日何を（　　　）か。", {
      options: ["します", "いたします", "なさいます", "おります"],
      answerIndex: 2,
      answer: "なさいます",
      explanation: "なさいます là kính ngữ của します.",
    }),
    question("先生は今、研究室に（　　　）。", {
      options: ["います", "おります", "いらっしゃいます", "参ります"],
      answerIndex: 2,
      answer: "いらっしゃいます",
      explanation: "いらっしゃいます là kính ngữ của います.",
    }),
    question("こちらにお名前を（　　　）ください。", {
      options: ["書いて", "お書き", "お書きに", "書かれ"],
      answerIndex: 1,
      answer: "お書き",
      explanation: "お + bỏ ます + ください tạo thành lời yêu cầu kính trọng: お書きください.",
    }),
    question("社長はもう（　　　）ですか。", {
      options: ["寝る", "お休み", "休みます", "お休みになる"],
      answerIndex: 1,
      answer: "お休み",
      explanation: "お休みです là cách nói kính ngữ của 寝ています／休んでいます.",
    }),
    question("田中先生は日本語の先生を（　　　）。", {
      options: ["いたします", "なさっています", "申します", "おります"],
      answerIndex: 1,
      answer: "なさっています",
      explanation: "なさっています là kính ngữ của しています.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("先生はもう学校に＿＿＿＿。 (来ました)", {
      answer: "いらっしゃいました",
      acceptedAnswers: ["いらっしゃいました"],
      explanation: "いらっしゃいました là dạng quá khứ kính ngữ của 来ました.",
    }),
    question("社長は昼ご飯を＿＿＿＿。 (食べます)", {
      answer: "召し上がります",
      acceptedAnswers: ["召し上がります"],
      explanation: "召し上がります là kính ngữ của 食べます.",
    }),
    question("部長は会議で何か＿＿＿＿。 (言いました)", {
      answer: "おっしゃいました",
      acceptedAnswers: ["おっしゃいました"],
      explanation: "おっしゃいました là dạng quá khứ kính ngữ của 言いました.",
    }),
    question("先生はこの本を＿＿＿＿か。 (見ます)", {
      answer: "ご覧になります",
      acceptedAnswers: ["ご覧になります"],
      explanation: "ご覧になります là kính ngữ của 見ます.",
    }),
    question("社長は毎朝六時に＿＿＿＿。 (起きます)", {
      answer: "お起きになります",
      acceptedAnswers: ["お起きになります"],
      explanation: "Với 起きます, có thể dùng mẫu お + bỏ ます + になります: お起きになります.",
    }),
    question("こちらで少々＿＿＿＿ください。 (待ちます)", {
      answer: "お待ち",
      acceptedAnswers: ["お待ち"],
      explanation: "お待ちください là cách yêu cầu lịch sự, kính trọng.",
    }),
    question("先生は今、事務室に＿＿＿＿。 (います)", {
      answer: "いらっしゃいます",
      acceptedAnswers: ["いらっしゃいます"],
      explanation: "いらっしゃいます là kính ngữ của います.",
    }),
    question("部長は日曜日にゴルフを＿＿＿＿。 (します)", {
      answer: "なさいます",
      acceptedAnswers: ["なさいます"],
      explanation: "なさいます là kính ngữ của します.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp thành câu: Giám đốc đã đến công ty rồi.", {
      tokens: ["社長は", "もう", "会社に", "いらっしゃいました", "。"],
      answer: "社長はもう会社にいらっしゃいました。",
      acceptedAnswers: ["社長はもう会社にいらっしゃいました。"],
      explanation: "いらっしゃいました là kính ngữ của 来ました.",
    }),
    question("Sắp xếp thành câu: Thầy/cô giáo đang đọc sách.", {
      tokens: ["先生は", "本を", "読んで", "いらっしゃいます", "。"],
      answer: "先生は本を読んでいらっしゃいます。",
      acceptedAnswers: ["先生は本を読んでいらっしゃいます。"],
      explanation: "～ていらっしゃいます là cách nói kính ngữ của ～ています.",
    }),
    question("Sắp xếp thành câu: Xin hãy xem tài liệu này.", {
      tokens: ["この", "資料を", "ご覧", "ください", "。"],
      answer: "この資料をご覧ください。",
      acceptedAnswers: ["この資料をご覧ください。"],
      explanation: "ご覧ください là lời yêu cầu kính trọng, tương đương 見てください.",
    }),
    question("Sắp xếp thành câu: Giám đốc đã nói điều đó.", {
      tokens: ["社長は", "そう", "おっしゃいました", "。"],
      answer: "社長はそうおっしゃいました。",
      acceptedAnswers: ["社長はそうおっしゃいました。"],
      explanation: "おっしゃいました là kính ngữ của 言いました.",
    }),
    question("Sắp xếp thành câu: Thầy/cô giáo sẽ nghỉ ngơi.", {
      tokens: ["先生は", "もう", "お休みに", "なります", "。"],
      answer: "先生はもうお休みになります。",
      acceptedAnswers: ["先生はもうお休みになります。"],
      explanation: "お休みになります là kính ngữ của 休みます／寝ます.",
    }),
    question("Sắp xếp thành câu: Xin hãy viết tên vào đây.", {
      tokens: ["ここに", "お名前を", "お書き", "ください", "。"],
      answer: "ここにお名前をお書きください。",
      acceptedAnswers: ["ここにお名前をお書きください。"],
      explanation: "お書きください là cách yêu cầu lịch sự, kính trọng.",
    }),
    question("Sắp xếp thành câu: Thầy/cô giáo đang ở trong phòng.", {
      tokens: ["先生は", "部屋に", "いらっしゃいます", "。"],
      answer: "先生は部屋にいらっしゃいます。",
      acceptedAnswers: ["先生は部屋にいらっしゃいます。"],
      explanation: "いらっしゃいます là kính ngữ của います.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Giám đốc đã đến công ty.", {
      answer: "社長は会社にいらっしゃいました。",
      acceptedAnswers: [
        "社長は会社にいらっしゃいました。",
        "社長が会社にいらっしゃいました。",
      ],
      explanation: "来ました được chuyển thành kính ngữ いらっしゃいました.",
    }),
    question("Thầy/cô giáo đang ăn cơm.", {
      answer: "先生はご飯を召し上がっています。",
      acceptedAnswers: [
        "先生はご飯を召し上がっています。",
        "先生がご飯を召し上がっています。",
      ],
      explanation: "食べています được chuyển thành 召し上がっています.",
    }),
    question("Giám đốc đã nói như vậy.", {
      answer: "社長はそうおっしゃいました。",
      acceptedAnswers: ["社長はそうおっしゃいました。"],
      explanation: "言いました được chuyển thành おっしゃいました.",
    }),
    question("Xin hãy xem tài liệu này.", {
      answer: "この資料をご覧ください。",
      acceptedAnswers: ["この資料をご覧ください。"],
      explanation: "見てください được chuyển thành ご覧ください.",
    }),
    question("Thầy/cô giáo sẽ nghỉ ngơi.", {
      answer: "先生はお休みになります。",
      acceptedAnswers: ["先生はお休みになります。"],
      explanation: "休みます có thể chuyển thành お休みになります.",
    }),
    question("Xin hãy đợi một chút ở đây.", {
      answer: "こちらで少々お待ちください。",
      acceptedAnswers: ["こちらで少々お待ちください。"],
      explanation: "待ってください được chuyển thành お待ちください.",
    }),
    question("Ngày mai giám đốc sẽ làm gì?", {
      answer: "明日、社長は何をなさいますか。",
      acceptedAnswers: [
        "明日、社長は何をなさいますか。",
        "社長は明日何をなさいますか。",
      ],
      explanation: "します được chuyển thành kính ngữ なさいます.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("田中部長は毎朝何時に会社へいらっしゃいますか。", {
      options: ["七時", "八時", "九時", "十時"],
      answerIndex: 1,
      answer: "八時",
      explanation: "Bài đọc có câu 部長は毎朝八時に会社へいらっしゃいます.",
    }),
    question("部長は九時から何をなさいますか。", {
      options: ["授業", "食事", "会議", "旅行"],
      answerIndex: 2,
      answer: "会議",
      explanation: "部長は九時から会議をなさいます.",
    }),
    question("社長は先週、何をご覧になりましたか。", {
      options: ["新しい工場", "新しい学校", "新しい車", "新しい本"],
      answerIndex: 0,
      answer: "新しい工場",
      explanation: "社長は新しい工場をご覧になりました.",
    }),
    question("社長は工場を見たあとで、誰と昼ご飯を召し上がりましたか。", {
      options: ["家族", "社員", "友達", "先生"],
      answerIndex: 1,
      answer: "社員",
      explanation: "社長は社員と昼ご飯を召し上がりました.",
    }),
    question("午後、社長はどこで部長とお話しになりましたか。", {
      options: ["食堂", "駅", "会議室", "工場"],
      answerIndex: 2,
      answer: "会議室",
      explanation: "社長は会議室で部長とお話しになりました.",
    }),
    question("明日、社長は何をなさいますか。", {
      options: [
        "会社を訪問なさいます",
        "外国へ行きます",
        "学校で授業をします",
        "家で休みます",
      ],
      answerIndex: 0,
      answer: "会社を訪問なさいます",
      explanation: "Bài đọc viết 明日は社長が私たちの会社を訪問なさいます.",
    }),
    question("部長は社長が来たら、社員に何をするように言いましたか。", {
      options: [
        "社長に質問する",
        "社長をこちらへ案内する",
        "社長と昼ご飯を食べる",
        "社長に電話する",
      ],
      answerIndex: 1,
      answer: "社長をこちらへ案内する",
      explanation: "部長は「社長がいらっしゃったら、こちらへご案内してください」と言いました.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "49",
  level: "N5",
  category: "exercises",
  lessonNumber: 49,
  title: "Ngữ pháp bài 49 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
