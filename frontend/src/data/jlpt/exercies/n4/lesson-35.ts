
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
私は日本語を勉強しています。
日本語が上手になりたければ、毎日練習すればいいです。
漢字をたくさん読めば、読む力が強くなります。
また、たくさん話せば話すほど、日本語が上手になります。

日本へ旅行したければ、まずお金を貯めたほうがいいです。
時間があれば、日本のいろいろな町へ行きたいです。
日本は便利な国ですが、旅行するとき、電車の乗り方がわからなければ、駅員に聞けばいいです。

日本語の勉強は簡単ではありませんが、毎日続ければ、きっと上手になると思います。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("1. 日本語が上手になりたければ、毎日＿＿＿ばいいです。", {
      options: ["練習する", "練習すれ", "練習して", "練習した"],
      answerIndex: 1,
      answer: "練習すれ",
      explanation:
        "Thể điều kiện ～ば của 練習します là 練習すれば. Câu: Nếu muốn giỏi tiếng Nhật thì chỉ cần luyện tập mỗi ngày.",
    }),
    question("2. 時間が＿＿＿ば、いっしょに行きましょう。", {
      options: ["ある", "あれ", "あり", "あった"],
      answerIndex: 1,
      answer: "あれ",
      explanation:
        "Thể điều kiện ～ば của あります là あれば. Nếu có thời gian thì cùng đi nhé.",
    }),
    question("3. この本は＿＿＿ば、買います。", {
      options: ["安い", "安けれ", "安く", "安かった"],
      answerIndex: 1,
      answer: "安けれ",
      explanation:
        "Tính từ đuôi い chuyển sang ～ければ: 安い → 安ければ.",
    }),
    question("4. 日曜日＿＿＿、どこへ行きたいですか。", {
      options: ["なら", "れば", "たら", "ので"],
      answerIndex: 0,
      answer: "なら",
      explanation:
        "Danh từ + なら: Nếu là/chuyện về chủ đề đó thì… 日曜日なら: Nếu là chủ nhật thì…",
    }),
    question("5. 料理は＿＿＿ば＿＿＿ほど、おいしくなります。", {
      options: [
        "作る / 作る",
        "作れば / 作る",
        "作って / 作って",
        "作った / 作った",
      ],
      answerIndex: 1,
      answer: "作れば / 作る",
      explanation:
        "Vば + Vるほど: Càng làm… thì càng… 作れば作るほど: Càng nấu càng ngon.",
    }),
    question("6. 駅へ行きたいんですが、どう＿＿＿いいですか。", {
      options: ["すれば", "して", "する", "した"],
      answerIndex: 0,
      answer: "すれば",
      explanation:
        "どうすればいいですか: Tôi nên làm thế nào thì tốt?",
    }),
    question("7. 暇＿＿＿、映画を見に行きませんか。", {
      options: ["なら", "れば", "ので", "ても"],
      answerIndex: 0,
      answer: "なら",
      explanation:
        "Danh từ + なら: Nếu rảnh thì chúng ta đi xem phim nhé.",
    }),
    question("8. この道は広けれ＿＿＿、安全です。", {
      options: ["ば", "て", "たら", "ので"],
      answerIndex: 0,
      answer: "ば",
      explanation:
        "Tính từ い + ければ: 広い → 広ければ. Nếu đường rộng thì an toàn.",
    }),
    question("9. よく＿＿＿ば、漢字を覚えられます。", {
      options: ["読め", "読む", "読んで", "読んだ"],
      answerIndex: 0,
      answer: "読め",
      explanation:
        "Thể điều kiện của 読みます là 読めば. Nếu đọc nhiều thì có thể nhớ chữ Hán.",
    }),
    question("10. 安いパソコン＿＿＿、買いたいです。", {
      options: ["なら", "れば", "ので", "ても"],
      answerIndex: 0,
      answer: "なら",
      explanation:
        "Danh từ + なら: Nếu là máy tính giá rẻ thì tôi muốn mua.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("1. 毎日練習すれ＿＿＿、上手になります。", {
      answer: "ば",
      acceptedAnswers: ["ば"],
      explanation: "練習すれば: Nếu luyện tập mỗi ngày thì sẽ giỏi lên.",
    }),
    question("2. 天気がよけれ＿＿＿、散歩します。", {
      answer: "ば",
      acceptedAnswers: ["ば"],
      explanation: "Tính từ い: よい → よければ.",
    }),
    question("3. 日曜日＿＿＿、家で休みます。", {
      answer: "なら",
      acceptedAnswers: ["なら"],
      explanation: "Danh từ + なら: Nếu là chủ nhật thì tôi nghỉ ở nhà.",
    }),
    question("4. どうすれ＿＿＿、駅へ行けますか。", {
      answer: "ば",
      acceptedAnswers: ["ば"],
      explanation: "どうすればいいですか: Tôi nên làm thế nào?",
    }),
    question("5. 勉強すればする＿＿＿、日本語が好きになります。", {
      answer: "ほど",
      acceptedAnswers: ["ほど"],
      explanation: "Vば + Vるほど: Càng học càng thích tiếng Nhật.",
    }),
    question("6. お金があれ＿＿＿、旅行したいです。", {
      answer: "ば",
      acceptedAnswers: ["ば"],
      explanation: "あります → あれば: Nếu có tiền thì muốn đi du lịch.",
    }),
    question("7. 静か＿＿＿、ここで勉強したいです。", {
      answer: "なら",
      acceptedAnswers: ["なら"],
      explanation: "Tính từ な + なら: Nếu yên tĩnh thì tôi muốn học ở đây.",
    }),
    question("8. 安けれ＿＿＿、この服を買います。", {
      answer: "ば",
      acceptedAnswers: ["ば"],
      explanation: "安い → 安ければ: Nếu rẻ thì tôi sẽ mua bộ quần áo này.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("1. Sắp xếp thành câu: Nếu có thời gian, tôi sẽ đi du lịch.", {
      tokens: ["時間が", "あれば", "旅行に", "行きます"],
      answer: "時間があれば旅行に行きます。",
      explanation: "あります → あれば: Nếu có thời gian.",
    }),
    question("2. Sắp xếp thành câu: Nếu trời đẹp, chúng ta đi dạo nhé.", {
      tokens: ["天気が", "よければ", "散歩しましょう"],
      answer: "天気がよければ散歩しましょう。",
      explanation: "よい → よければ: Nếu thời tiết đẹp.",
    }),
    question("3. Sắp xếp thành câu: Nếu là chủ nhật, tôi rảnh.", {
      tokens: ["日曜日", "なら", "暇です"],
      answer: "日曜日なら暇です。",
      explanation: "Danh từ + なら: Nếu là chủ nhật.",
    }),
    question("4. Sắp xếp thành câu: Càng học càng giỏi.", {
      tokens: ["勉強すれば", "するほど", "上手に", "なります"],
      answer: "勉強すればするほど上手になります。",
      explanation: "Vば + Vるほど: Càng… càng…",
    }),
    question("5. Sắp xếp thành câu: Tôi nên làm thế nào?", {
      tokens: ["どう", "すれば", "いいですか"],
      answer: "どうすればいいですか。",
      explanation: "どうすればいいですか: Nên làm thế nào thì tốt?",
    }),
    question("6. Sắp xếp thành câu: Nếu muốn mua xe, hãy tiết kiệm tiền.", {
      tokens: ["車を", "買いたければ", "お金を", "貯めてください"],
      answer: "車を買いたければお金を貯めてください。",
      explanation: "～たければ: Nếu muốn làm gì.",
    }),
    question("7. Sắp xếp thành câu: Càng xem phim càng hiểu tiếng Nhật.", {
      tokens: ["映画を", "見れば見るほど", "日本語が", "わかります"],
      answer: "映画を見れば見るほど日本語がわかります。",
      explanation: "Vば + Vるほど: Càng xem càng hiểu.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("1. Nếu có thời gian, tôi sẽ đi Nhật.", {
      answer: "時間があれば、日本へ行きます。",
      acceptedAnswers: [
        "時間があれば、日本へ行きます。",
        "時間があれば日本へ行きます。",
      ],
      explanation: "あります → あれば: Nếu có thời gian.",
    }),
    question("2. Nếu trời đẹp, chúng ta đi chơi nhé.", {
      answer: "天気がよければ、遊びに行きましょう。",
      acceptedAnswers: [
        "天気がよければ、遊びに行きましょう。",
        "天気がよければ遊びに行きましょう。",
      ],
      explanation: "よい → よければ: Nếu thời tiết đẹp.",
    }),
    question("3. Nếu muốn giỏi tiếng Nhật, hãy luyện tập mỗi ngày.", {
      answer: "日本語が上手になりたければ、毎日練習してください。",
      acceptedAnswers: [
        "日本語が上手になりたければ、毎日練習してください。",
      ],
      explanation: "なりたい → なりたければ: Nếu muốn trở nên giỏi.",
    }),
    question("4. Càng đọc nhiều sách, kiến thức càng rộng.", {
      answer: "本を読めば読むほど、知識が増えます。",
      acceptedAnswers: [
        "本を読めば読むほど、知識が増えます。",
        "本を読めば読むほど知識が増えます。",
      ],
      explanation: "Vば + Vるほど: Càng đọc càng tăng kiến thức.",
    }),
    question("5. Tôi nên mua cái nào thì tốt?", {
      answer: "どれを買えばいいですか。",
      acceptedAnswers: ["どれを買えばいいですか。"],
      explanation: "疑問詞 + Vばいいですか: Nên làm thế nào?",
    }),
    question("6. Nếu là ngày mai, tôi có thể đi.", {
      answer: "明日なら、行けます。",
      acceptedAnswers: ["明日なら、行けます。", "明日なら行けます。"],
      explanation: "Danh từ + なら: Nếu là ngày mai thì có thể đi.",
    }),
    question("7. Càng luyện tập nhiều, càng trở nên giỏi hơn.", {
      answer: "たくさん練習すればするほど、上手になります。",
      acceptedAnswers: [
        "たくさん練習すればするほど、上手になります。",
      ],
      explanation: "Vば + Vるほど: Càng luyện tập thì càng giỏi.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("1. 筆者は何を勉強していますか。", {
      options: ["英語", "中国語", "日本語", "韓国語"],
      answerIndex: 2,
      answer: "日本語",
      explanation: "Tác giả đang học tiếng Nhật.",
    }),
    question("2. 日本語が上手になりたければ、何をすればいいですか。", {
      options: [
        "毎日練習すればいいです",
        "毎日旅行すればいいです",
        "毎日寝ればいいです",
        "毎日買い物すればいいです",
      ],
      answerIndex: 0,
      answer: "毎日練習すればいいです",
      explanation: "Muốn giỏi tiếng Nhật thì nên luyện tập mỗi ngày.",
    }),
    question("3. 漢字をたくさん読むと、どうなりますか。", {
      options: [
        "書く力が強くなります",
        "読む力が強くなります",
        "話す力が弱くなります",
        "漢字を忘れます",
      ],
      answerIndex: 1,
      answer: "読む力が強くなります",
      explanation: "Đọc nhiều chữ Hán sẽ giúp khả năng đọc tốt hơn.",
    }),
    question("4. 日本へ旅行したければ、まず何をしたほうがいいですか。", {
      options: [
        "日本語を忘れる",
        "お金を貯める",
        "仕事を辞める",
        "友達に電話する",
      ],
      answerIndex: 1,
      answer: "お金を貯める",
      explanation: "Muốn đi du lịch Nhật thì trước tiên nên tiết kiệm tiền.",
    }),
    question("5. 電車の乗り方がわからなければ、どうすればいいですか。", {
      options: [
        "駅員に聞けばいいです",
        "家へ帰ればいいです",
        "友達を待てばいいです",
        "電車を降りればいいです",
      ],
      answerIndex: 0,
      answer: "駅員に聞けばいいです",
      explanation: "Nếu không biết cách đi tàu thì nên hỏi nhân viên nhà ga.",
    }),
    question("6. 筆者は時間があれば、何をしたいですか。", {
      options: [
        "日本の町へ行きたいです",
        "家で寝たいです",
        "仕事をしたいです",
        "本を買いたいです",
      ],
      answerIndex: 0,
      answer: "日本の町へ行きたいです",
      explanation: "Nếu có thời gian, tác giả muốn đi nhiều thành phố ở Nhật.",
    }),
    question("7. 筆者は日本語の勉強についてどう思っていますか。", {
      options: [
        "簡単なので勉強しません",
        "難しいのでやめたいです",
        "毎日続ければ上手になると思っています",
        "勉強しなくても上手になると思っています",
      ],
      answerIndex: 2,
      answer: "毎日続ければ上手になると思っています",
      explanation: "Tác giả tin rằng nếu tiếp tục học mỗi ngày thì sẽ giỏi lên.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "35",
  level: "N5",
  category: "exercises",
  lessonNumber: 35,
  title: "Ngữ pháp bài 35 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
