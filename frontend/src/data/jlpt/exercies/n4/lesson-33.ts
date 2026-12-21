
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
駅の前に新しい建物ができました。
建物の入口に「立入禁止」と書いてあります。
「立入禁止」は「入ってはいけません」という意味です。

駅の中に大きい案内板があります。
そこに「出口」と書いてあります。
「出口」は「でぐち」と読みます。
反対に「入口」は「いりぐち」と読みます。

昨日、先生は学生に「明日の試験を忘れるな」と言っていました。
そして、「試験の前に、よく勉強しろ」と言いました。

私は友達に「明日の試験は何時からですか」と聞きました。
友達は「朝九時からだよ」と言っていました。
私は友達に「先生に、試験の場所をもう一度教えていただけませんかと伝えてください」と頼みました。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("1. 先生は学生に「もっと勉強＿＿＿」と言いました。", {
      options: ["しろ", "するな", "します", "して"],
      answerIndex: 0,
      answer: "しろ",
      explanation:
        "Thể mệnh lệnh của します là しろ. Câu có nghĩa: Hãy học nhiều hơn.",
    }),
    question("2. ここで写真を＿＿＿。", {
      options: ["撮れ", "撮るな", "撮ります", "撮って"],
      answerIndex: 1,
      answer: "撮るな",
      explanation:
        "Thể cấm chỉ của 撮る là 撮るな: Không được chụp ảnh ở đây.",
    }),
    question("3. 「危険」は何と＿＿＿か。", {
      options: ["書きます", "読みます", "言います", "意味します"],
      answerIndex: 1,
      answer: "読みます",
      explanation:
        "何と読みますか: Đọc như thế nào? 危険 đọc là きけん.",
    }),
    question("4. この漢字は「出口」と＿＿＿あります。", {
      options: ["読んで", "書いて", "言って", "聞いて"],
      answerIndex: 1,
      answer: "書いて",
      explanation:
        "～と書いてあります: Có viết là… Dùng để nói nội dung được viết.",
    }),
    question("5. 「禁煙」はたばこを吸ってはいけないという＿＿＿です。", {
      options: ["予定", "意味", "つもり", "理由"],
      answerIndex: 1,
      answer: "意味",
      explanation:
        "～という意味です: Có nghĩa là… 禁煙 có nghĩa là không được hút thuốc.",
    }),
    question("6. 田中さんは明日来ないと＿＿＿いました。", {
      options: ["書いて", "読んで", "言って", "見て"],
      answerIndex: 2,
      answer: "言って",
      explanation:
        "～と言っていました: Đã nói rằng…",
    }),
    question("7. ここに車を止める＿＿＿。", {
      options: ["止まれ", "止まるな", "止めろ", "止めます"],
      answerIndex: 1,
      answer: "止まるな",
      explanation:
        "止まるな là thể cấm chỉ: Không được dừng xe ở đây.",
    }),
    question("8. 先生に明日の予定を教えて＿＿＿ませんか。", {
      options: ["いただけ", "もらい", "あげ", "くれ"],
      answerIndex: 0,
      answer: "いただけ",
      explanation:
        "～ていただけませんか: Cách nhờ vả lịch sự, nghĩa là có thể vui lòng làm giúp tôi được không?",
    }),
    question("9. 「入口」は「いりぐち」と＿＿＿ます。", {
      options: ["書き", "読み", "言い", "聞き"],
      answerIndex: 1,
      answer: "読み",
      explanation:
        "「入口」は「いりぐち」と読みます: Chữ 入口 đọc là いりぐち.",
    }),
    question("10. 母は私に「早く＿＿＿」と言いました。", {
      options: ["寝ろ", "寝るな", "寝ます", "寝て"],
      answerIndex: 0,
      answer: "寝ろ",
      explanation:
        "Thể mệnh lệnh của 寝る là 寝ろ: Hãy ngủ sớm.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("1. 先生は「静かに＿＿＿」と言いました。", {
      answer: "しろ",
      acceptedAnswers: ["しろ"],
      explanation: "しろ là thể mệnh lệnh của する.",
    }),
    question("2. ここで泳ぐ＿＿＿。", {
      answer: "な",
      acceptedAnswers: ["な"],
      explanation:
        "泳ぐな: Không được bơi. Đây là thể cấm chỉ.",
    }),
    question("3. この看板に「止まれ」と＿＿＿あります。", {
      answer: "書いて",
      acceptedAnswers: ["書いて"],
      explanation: "～と書いてあります: Có viết là…",
    }),
    question("4. この漢字は何と＿＿＿ますか。", {
      answer: "読み",
      acceptedAnswers: ["読み"],
      explanation: "何と読みますか: Đọc như thế nào?",
    }),
    question("5. 「使用禁止」は使ってはいけないという＿＿＿です。", {
      answer: "意味",
      acceptedAnswers: ["意味"],
      explanation: "～という意味です: Có nghĩa là…",
    }),
    question("6. 山田さんは明日休むと＿＿＿いました。", {
      answer: "言って",
      acceptedAnswers: ["言って"],
      explanation: "～と言っていました: Đã nói rằng…",
    }),
    question("7. もう一度説明して＿＿＿ませんか。", {
      answer: "いただけ",
      acceptedAnswers: ["いただけ"],
      explanation:
        "～ていただけませんか: Có thể vui lòng giải thích lại được không?",
    }),
    question("8. 危ないですから、そこへ行く＿＿＿。", {
      answer: "な",
      acceptedAnswers: ["な"],
      explanation: "行くな: Không được đi. Đây là thể cấm chỉ.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("1. Sắp xếp thành câu: Giáo viên nói: Hãy mở sách ra.", {
      tokens: ["先生は", "本を", "開けろ", "と", "言いました"],
      answer: "先生は本を開けろと言いました。",
      explanation:
        "Thể mệnh lệnh + と言いました: Đã nói rằng hãy làm gì.",
    }),
    question("2. Sắp xếp thành câu: Không được hút thuốc ở đây.", {
      tokens: ["ここで", "たばこを", "吸うな"],
      answer: "ここでたばこを吸うな。",
      explanation: "Vる + な: Thể cấm chỉ.",
    }),
    question("3. Sắp xếp thành câu: Ở đây có viết là lối ra.", {
      tokens: ["ここに", "出口", "と", "書いてあります"],
      answer: "ここに出口と書いてあります。",
      explanation: "～と書いてあります: Có viết là…",
    }),
    question("4. Sắp xếp thành câu: Chữ này đọc là gì?", {
      tokens: ["この漢字は", "何と", "読みますか"],
      answer: "この漢字は何と読みますか。",
      explanation: "何と読みますか: Đọc là gì?",
    }),
    question("5. Sắp xếp thành câu: Cấm vào có nghĩa là không được đi vào.", {
      tokens: ["「立入禁止」は", "入ってはいけない", "という", "意味です"],
      answer: "「立入禁止」は入ってはいけないという意味です。",
      explanation: "～という意味です: Có nghĩa là…",
    }),
    question("6. Sắp xếp thành câu: Anh Tanaka đã nói rằng ngày mai sẽ đến.", {
      tokens: ["田中さんは", "明日", "来る", "と", "言っていました"],
      answer: "田中さんは明日来ると言っていました。",
      explanation: "～と言っていました: Đã nói rằng…",
    }),
    question("7. Sắp xếp thành câu: Có thể vui lòng nói lại một lần nữa được không?", {
      tokens: ["もう一度", "言って", "いただけませんか"],
      answer: "もう一度言っていただけませんか。",
      explanation: "～ていただけませんか: Cách nhờ vả lịch sự.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("1. Hãy đọc sách đi.", {
      answer: "本を読め。",
      acceptedAnswers: ["本を読め。", "本を読め"],
      explanation: "読む → 読め: Thể mệnh lệnh.",
    }),
    question("2. Không được chạy ở đây.", {
      answer: "ここで走るな。",
      acceptedAnswers: ["ここで走るな。", "ここで走るな"],
      explanation: "走る + な: Không được chạy.",
    }),
    question("3. Ở cửa có viết là cấm vào.", {
      answer: "ドアに「立入禁止」と書いてあります。",
      acceptedAnswers: [
        "ドアに「立入禁止」と書いてあります。",
        "ドアに立入禁止と書いてあります。",
      ],
      explanation: "～と書いてあります: Có viết là…",
    }),
    question("4. Chữ này đọc là きけん.", {
      answer: "この漢字は「きけん」と読みます。",
      acceptedAnswers: [
        "この漢字は「きけん」と読みます。",
        "この漢字はきけんと読みます。",
      ],
      explanation: "～と読みます: Đọc là…",
    }),
    question("5. Cấm hút thuốc có nghĩa là không được hút thuốc.", {
      answer: "「禁煙」はたばこを吸ってはいけないという意味です。",
      acceptedAnswers: [
        "「禁煙」はたばこを吸ってはいけないという意味です。",
        "禁煙はたばこを吸ってはいけないという意味です。",
      ],
      explanation: "～という意味です: Có nghĩa là…",
    }),
    question("6. Anh ấy đã nói rằng ngày mai sẽ nghỉ.", {
      answer: "彼は明日休むと言っていました。",
      acceptedAnswers: ["彼は明日休むと言っていました。"],
      explanation: "～と言っていました: Đã nói rằng…",
    }),
    question("7. Có thể vui lòng nói lại tên một lần nữa được không?", {
      answer: "もう一度名前を言っていただけませんか。",
      acceptedAnswers: [
        "もう一度名前を言っていただけませんか。",
        "名前をもう一度言っていただけませんか。",
      ],
      explanation: "～ていただけませんか: Có thể vui lòng làm giúp được không?",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("1. 新しい建物はどこにできましたか。", {
      options: [
        "学校の前",
        "駅の前",
        "公園の中",
        "病院の隣",
      ],
      answerIndex: 1,
      answer: "駅の前",
      explanation: "Tòa nhà mới được xây trước nhà ga.",
    }),
    question("2. 「立入禁止」はどういう意味ですか。", {
      options: [
        "入ってもいいです",
        "入ってはいけません",
        "写真を撮ってはいけません",
        "静かにしてください",
      ],
      answerIndex: 1,
      answer: "入ってはいけません",
      explanation: "立入禁止 có nghĩa là không được đi vào.",
    }),
    question("3. 「出口」は何と読みますか。", {
      options: [
        "いりぐち",
        "でぐち",
        "きけん",
        "でいり",
      ],
      answerIndex: 1,
      answer: "でぐち",
      explanation: "出口 đọc là でぐち.",
    }),
    question("4. 「入口」は何と読みますか。", {
      options: [
        "でぐち",
        "いりぐち",
        "きんし",
        "あんない",
      ],
      answerIndex: 1,
      answer: "いりぐち",
      explanation: "入口 đọc là いりぐち.",
    }),
    question("5. 先生は学生に何と言いましたか。", {
      options: [
        "明日の試験を忘れるな",
        "明日は学校へ来るな",
        "今日は早く帰れ",
        "宿題を出せ",
      ],
      answerIndex: 0,
      answer: "明日の試験を忘れるな",
      explanation: "Giáo viên nói với học sinh đừng quên kỳ thi ngày mai.",
    }),
    question("6. 明日の試験は何時からですか。", {
      options: [
        "午前八時",
        "午前九時",
        "午後九時",
        "午後三時",
      ],
      answerIndex: 1,
      answer: "午前九時",
      explanation: "Người bạn nói kỳ thi bắt đầu lúc 9 giờ sáng.",
    }),
    question("7. 私は友達に何を頼みましたか。", {
      options: [
        "試験の場所を先生にもう一度聞くこと",
        "試験を受けないこと",
        "一緒に旅行すること",
        "本を買うこと",
      ],
      answerIndex: 0,
      answer: "試験の場所を先生にもう一度聞くこと",
      explanation:
        "Người kể nhờ bạn hỏi giáo viên lại địa điểm thi một lần nữa.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "33",
  level: "N5",
  category: "exercises",
  lessonNumber: 33,
  title: "Ngữ pháp bài 33 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
