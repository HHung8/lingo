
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
わたしは今、駅にいます。これから友達に会うところです。
友達はもう駅に着いているはずですが、まだ来ていません。

さっき友達に電話しました。友達は今、駅へ向かっているところだと言いました。
電車はもうすぐ着くはずです。

わたしは昼ご飯を食べたばかりなので、今はおなかがすいていません。
友達と会ったら、いっしょに映画を見に行くつもりです。

映画は午後二時に始まるはずです。
映画館までは歩いて十分ぐらいかかります。
今から行けば、映画が始まる前に着くはずです。

友達が来たところで、いっしょに映画館へ行きます。
今日はとても楽しみです。
`;

const sections: ExerciseSection[] = [
  // 1. Multiple choice
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("今から昼ご飯を食べる（　　　）です。", {
      options: ["ところ", "ばかり", "はず", "こと"],
      answerIndex: 0,
      answer: "ところ",
      explanation:
        "Vる + ところです: sắp sửa làm một việc gì đó.",
    }),
    question("今、母は料理を作っている（　　　）です。", {
      options: ["ところ", "ばかり", "はず", "こと"],
      answerIndex: 0,
      answer: "ところ",
      explanation:
        "Vている + ところです: đang thực hiện hành động.",
    }),
    question("今、駅に着いた（　　　）です。", {
      options: ["ところ", "ばかり", "はず", "こと"],
      answerIndex: 0,
      answer: "ところ",
      explanation:
        "Vた + ところです: vừa mới thực hiện xong hành động.",
    }),
    question("田中さんはもう家に帰った（　　　）です。", {
      options: ["ところ", "ばかり", "はず", "ため"],
      answerIndex: 2,
      answer: "はず",
      explanation:
        "Vた + はずです: theo dự đoán hoặc căn cứ thì chắc hẳn đã về nhà.",
    }),
    question("この本は昨日買った（　　　）です。", {
      options: ["ところ", "ばかり", "はず", "こと"],
      answerIndex: 1,
      answer: "ばかり",
      explanation:
        "Vた + ばかりです: vừa mới làm xong, thời gian chưa lâu.",
    }),
    question("今、会議が始まる（　　　）です。", {
      options: ["ところ", "ばかり", "はず", "ため"],
      answerIndex: 0,
      answer: "ところ",
      explanation:
        "Vる + ところです: cuộc họp sắp bắt đầu.",
    }),
    question("山田さんは日本に来た（　　　）なので、日本語がまだ上手ではありません。", {
      options: ["ところ", "ばかり", "はず", "こと"],
      answerIndex: 1,
      answer: "ばかり",
      explanation:
        "Vた + ばかり: mới đến Nhật chưa lâu.",
    }),
    question("この電車はもうすぐ駅に着く（　　　）です。", {
      options: ["ところ", "ばかり", "はず", "こと"],
      answerIndex: 2,
      answer: "はず",
      explanation:
        "Vる + はずです: theo dự đoán thì tàu chắc sẽ đến ga sớm.",
    }),
    question("今、宿題をしている（　　　）です。", {
      options: ["ところ", "ばかり", "はず", "ため"],
      answerIndex: 0,
      answer: "ところ",
      explanation:
        "Vている + ところです: đang làm bài tập.",
    }),
    question("さっき昼ご飯を食べた（　　　）ですから、おなかがいっぱいです。", {
      options: ["ところ", "ばかり", "はず", "こと"],
      answerIndex: 1,
      answer: "ばかり",
      explanation:
        "Vた + ばかりです: vừa mới ăn xong nên vẫn còn no.",
    }),
  ]),

  // 2. Fill in the blanks
  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("これから出かける＿＿＿＿です。", {
      answer: "ところ",
      acceptedAnswers: ["ところ"],
      explanation: "Vる + ところです: sắp sửa ra ngoài.",
    }),
    question("今、昼ご飯を食べている＿＿＿＿です。", {
      answer: "ところ",
      acceptedAnswers: ["ところ"],
      explanation: "Vている + ところです: đang ăn trưa.",
    }),
    question("今、駅に着いた＿＿＿＿です。", {
      answer: "ところ",
      acceptedAnswers: ["ところ"],
      explanation: "Vた + ところです: vừa mới đến ga.",
    }),
    question("日本へ来た＿＿＿＿なので、日本語がまだよくわかりません。", {
      answer: "ばかり",
      acceptedAnswers: ["ばかり"],
      explanation: "Vた + ばかり: mới đến Nhật chưa lâu.",
    }),
    question("田中さんはもう会社に着いた＿＿＿＿です。", {
      answer: "はず",
      acceptedAnswers: ["はず"],
      explanation: "Vた + はずです: chắc hẳn đã đến công ty.",
    }),
    question("このバスはあと五分で来る＿＿＿＿です。", {
      answer: "はず",
      acceptedAnswers: ["はず"],
      explanation: "Vる + はずです: theo dự đoán xe buýt sẽ đến sau 5 phút.",
    }),
    question("さっき晩ご飯を食べた＿＿＿＿です。", {
      answer: "ばかり",
      acceptedAnswers: ["ばかり"],
      explanation: "Vた + ばかりです: vừa mới ăn tối xong.",
    }),
    question("今、先生に質問している＿＿＿＿です。", {
      answer: "ところ",
      acceptedAnswers: ["ところ"],
      explanation: "Vている + ところです: đang hỏi giáo viên.",
    }),
  ]),

  // 3. Sentence ordering
  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp: Tôi sắp đi ngủ.", {
      tokens: ["これから", "寝る", "ところです"],
      answer: "これから寝るところです。",
      acceptedAnswers: ["これから寝るところです。"],
      explanation: "Vる + ところです: sắp sửa đi ngủ.",
    }),
    question("Sắp xếp: Mẹ đang nấu ăn.", {
      tokens: ["母は", "料理を", "作っている", "ところです"],
      answer: "母は料理を作っているところです。",
      acceptedAnswers: ["母は料理を作っているところです。"],
      explanation: "Vている + ところです: đang làm việc gì.",
    }),
    question("Sắp xếp: Tôi vừa mới đến nhà ga.", {
      tokens: ["今", "駅に", "着いた", "ところです"],
      answer: "今駅に着いたところです。",
      acceptedAnswers: ["今駅に着いたところです。"],
      explanation: "Vた + ところです: vừa mới đến.",
    }),
    question("Sắp xếp: Tôi mới mua chiếc máy tính này.", {
      tokens: ["このパソコンを", "買った", "ばかりです"],
      answer: "このパソコンを買ったばかりです。",
      acceptedAnswers: ["このパソコンを買ったばかりです。"],
      explanation: "Vた + ばかりです: mới mua chưa lâu.",
    }),
    question("Sắp xếp: Anh Tanaka chắc hẳn đã về nhà.", {
      tokens: ["田中さんは", "もう", "家に", "帰った", "はずです"],
      answer: "田中さんはもう家に帰ったはずです。",
      acceptedAnswers: ["田中さんはもう家に帰ったはずです。"],
      explanation: "Vた + はずです: chắc hẳn đã về.",
    }),
    question("Sắp xếp: Tàu chắc sẽ đến ga sau 5 phút.", {
      tokens: ["電車は", "あと五分で", "駅に", "着く", "はずです"],
      answer: "電車はあと五分で駅に着くはずです。",
      acceptedAnswers: ["電車はあと五分で駅に着くはずです。"],
      explanation: "Vる + はずです: dự đoán chắc chắn dựa trên căn cứ.",
    }),
    question("Sắp xếp: Tôi đang nói chuyện điện thoại với bạn.", {
      tokens: ["今", "友達と", "電話で", "話している", "ところです"],
      answer: "今友達と電話で話しているところです。",
      acceptedAnswers: ["今友達と電話で話しているところです。"],
      explanation: "Vている + ところです: đang nói chuyện điện thoại.",
    }),
  ]),

  // 4. Vietnamese to Japanese translation
  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Tôi sắp đi ra ngoài.", {
      answer: "これから出かけるところです。",
      acceptedAnswers: [
        "これから出かけるところです。",
        "今から出かけるところです。",
      ],
      explanation: "Vる + ところです: sắp sửa làm gì.",
    }),
    question("Mẹ đang nấu ăn.", {
      answer: "母は料理を作っているところです。",
      acceptedAnswers: ["母は料理を作っているところです。"],
      explanation: "Vている + ところです: đang làm gì.",
    }),
    question("Tôi vừa mới đến nhà ga.", {
      answer: "駅に着いたところです。",
      acceptedAnswers: ["駅に着いたところです。"],
      explanation: "Vた + ところです: vừa mới đến.",
    }),
    question("Tôi mới đến Nhật chưa lâu.", {
      answer: "日本に来たばかりです。",
      acceptedAnswers: ["日本に来たばかりです。"],
      explanation: "Vた + ばかりです: mới làm việc gì chưa lâu.",
    }),
    question("Anh Tanaka chắc hẳn đã về nhà rồi.", {
      answer: "田中さんはもう家に帰ったはずです。",
      acceptedAnswers: ["田中さんはもう家に帰ったはずです。"],
      explanation: "Vた + はずです: chắc hẳn đã làm gì.",
    }),
    question("Chuyến tàu này chắc sẽ đến ga sau 10 phút.", {
      answer: "この電車はあと十分で駅に着くはずです。",
      acceptedAnswers: ["この電車はあと十分で駅に着くはずです。"],
      explanation: "Vる + はずです: theo dự đoán thì sẽ đến.",
    }),
    question("Tôi vừa mới ăn tối xong nên vẫn còn no.", {
      answer: "晩ご飯を食べたばかりなので、まだおなかがいっぱいです。",
      acceptedAnswers: [
        "晩ご飯を食べたばかりなので、まだおなかがいっぱいです。",
      ],
      explanation: "Vた + ばかり: vừa mới làm xong nên kết quả vẫn còn.",
    }),
  ]),

  // 5. Reading comprehension
  section("reading", "Phần 5 · Đọc hiểu", [
    question("筆者は今、どこにいますか。", {
      options: ["家", "会社", "駅", "映画館"],
      answerIndex: 2,
      answer: "駅",
      explanation: "Bài đọc mở đầu: わたしは今、駅にいます.",
    }),
    question("筆者はこれからだれに会いますか。", {
      options: ["先生", "友達", "母", "田中さん"],
      answerIndex: 1,
      answer: "友達",
      explanation: "筆者 sắp gặp bạn ở nhà ga.",
    }),
    question("友達は今、何をしているところですか。", {
      options: [
        "家で料理を作っています。",
        "駅へ向かっています。",
        "映画を見ています。",
        "昼ご飯を食べています。",
      ],
      answerIndex: 1,
      answer: "駅へ向かっています。",
      explanation: "Người bạn nói rằng mình đang trên đường đến nhà ga.",
    }),
    question("筆者はどうして今、おなかがすいていませんか。", {
      options: [
        "朝ご飯を食べたばかりだからです。",
        "昼ご飯を食べたばかりだからです。",
        "晩ご飯を食べたばかりだからです。",
        "何も食べていないからです。",
      ],
      answerIndex: 1,
      answer: "昼ご飯を食べたばかりだからです。",
      explanation: "筆者 vừa mới ăn trưa nên hiện tại chưa đói.",
    }),
    question("映画は何時に始まるはずですか。", {
      options: ["午後一時", "午後二時", "午後三時", "午後四時"],
      answerIndex: 1,
      answer: "午後二時",
      explanation: "Bài đọc cho biết phim dự kiến bắt đầu lúc 2 giờ chiều.",
    }),
    question("映画館まで歩いてどのくらいかかりますか。", {
      options: ["五分", "十分", "十五分", "二十分"],
      answerIndex: 1,
      answer: "十分",
      explanation: "Từ nhà ga đến rạp phim đi bộ mất khoảng 10 phút.",
    }),
    question("筆者は友達が来たら、何をしますか。", {
      options: [
        "いっしょに映画館へ行きます。",
        "いっしょに昼ご飯を食べます。",
        "家へ帰ります。",
        "買い物に行きます。",
      ],
      answerIndex: 0,
      answer: "いっしょに映画館へ行きます。",
      explanation: "Khi bạn đến, hai người sẽ cùng đi đến rạp chiếu phim.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "46",
  level: "N5",
  category: "exercises",
  lessonNumber: 46,
  title: "Ngữ pháp bài 46 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
