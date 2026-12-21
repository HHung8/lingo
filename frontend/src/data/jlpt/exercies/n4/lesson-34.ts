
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
私は毎朝、母が作ったとおりに朝ご飯を作ります。
まず、パンを焼いて、卵を料理します。
それから、コーヒーを飲みます。

朝ご飯を食べたあとで、歯を磨きます。
今日は時間がなかったので、朝ご飯を食べないで学校へ行きました。
学校に着いてから、友達と一緒に勉強しました。

先生は「教科書のとおりに、文を書いてください」と言いました。
私は先生が説明したとおりに、ノートに文を書きました。
授業が終わったあとで、図書館へ行きました。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("1. 説明書に書いてある＿＿＿、機械を使ってください。", {
      options: ["とおりに", "あとで", "ながら", "ために"],
      answerIndex: 0,
      answer: "とおりに",
      explanation:
        "～とおりに: Làm theo đúng như hướng dẫn hoặc lời chỉ dẫn.",
    }),
    question("2. ご飯を食べた＿＿＿、薬を飲みます。", {
      options: ["とおりに", "あとで", "ながら", "まえに"],
      answerIndex: 1,
      answer: "あとで",
      explanation:
        "Vた + あとで: Sau khi làm xong việc gì đó thì thực hiện hành động khác.",
    }),
    question("3. 靴を＿＿＿、家に入ってください。", {
      options: ["脱いで", "脱がないで", "脱ぐあとで", "脱いだとおりに"],
      answerIndex: 0,
      answer: "脱いで",
      explanation:
        "Vて: Thực hiện hành động trước rồi tiếp tục hành động sau. 脱いで: Cởi giày rồi vào nhà.",
    }),
    question("4. 朝ご飯を＿＿＿、学校へ行きました。", {
      options: ["食べて", "食べたあとで", "食べないで", "食べるとおりに"],
      answerIndex: 2,
      answer: "食べないで",
      explanation:
        "Vないで: Không làm hành động đó mà thực hiện hành động tiếp theo.",
    }),
    question("5. 先生が言った＿＿＿、答えてください。", {
      options: ["あとで", "とおりに", "ないで", "ながら"],
      answerIndex: 1,
      answer: "とおりに",
      explanation:
        "言ったとおりに: Theo đúng như những gì giáo viên đã nói.",
    }),
    question("6. 仕事が終わった＿＿＿、買い物に行きます。", {
      options: ["あとで", "とおりに", "ないで", "ながら"],
      answerIndex: 0,
      answer: "あとで",
      explanation:
        "Vたあとで: Sau khi công việc kết thúc, tôi sẽ đi mua sắm.",
    }),
    question("7. 辞書を＿＿＿、この言葉の意味を調べました。", {
      options: ["使わないで", "使って", "使うあとで", "使ったとおりに"],
      answerIndex: 1,
      answer: "使って",
      explanation:
        "使って: Dùng từ điển rồi tra nghĩa của từ này.",
    }),
    question("8. 砂糖を＿＿＿、コーヒーを飲みます。", {
      options: ["入れて", "入れないで", "入れたあとで", "入れるとおりに"],
      answerIndex: 1,
      answer: "入れないで",
      explanation:
        "入れないで: Không cho đường vào mà uống cà phê.",
    }),
    question("9. 日本へ行く＿＿＿、日本語を勉強しました。", {
      options: ["あとで", "とおりに", "まえに", "ないで"],
      answerIndex: 2,
      answer: "まえに",
      explanation:
        "Vる + 前に: Trước khi đi Nhật, tôi đã học tiếng Nhật.",
    }),
    question("10. 母が作った＿＿＿、料理を作りました。", {
      options: ["あとで", "とおりに", "ながら", "ないで"],
      answerIndex: 1,
      answer: "とおりに",
      explanation:
        "～とおりに: Làm theo đúng cách mẹ đã làm.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("1. 説明書の＿＿＿、使ってください。", {
      answer: "とおりに",
      acceptedAnswers: ["とおりに"],
      explanation: "名詞 + のとおりに: Theo đúng như sách hướng dẫn.",
    }),
    question("2. ご飯を食べた＿＿＿、薬を飲みます。", {
      answer: "あとで",
      acceptedAnswers: ["あとで"],
      explanation: "Vた + あとで: Sau khi ăn cơm.",
    }),
    question("3. 手を洗っ＿＿＿、ご飯を食べます。", {
      answer: "て",
      acceptedAnswers: ["て"],
      explanation: "Vて: Rửa tay rồi ăn cơm.",
    }),
    question("4. 朝ご飯を食べ＿＿＿、学校へ行きました。", {
      answer: "ないで",
      acceptedAnswers: ["ないで"],
      explanation: "Vないで: Không ăn sáng mà đi học.",
    }),
    question("5. 先生が教えた＿＿＿、漢字を書きました。", {
      answer: "とおりに",
      acceptedAnswers: ["とおりに"],
      explanation: "Vた + とおりに: Theo đúng như giáo viên đã dạy.",
    }),
    question("6. 授業が終わった＿＿＿、友達と話しました。", {
      answer: "あとで",
      acceptedAnswers: ["あとで"],
      explanation: "Vた + あとで: Sau khi giờ học kết thúc.",
    }),
    question("7. テレビを見＿＿＿、宿題をしました。", {
      answer: "ないで",
      acceptedAnswers: ["ないで"],
      explanation: "見ないで: Không xem TV mà làm bài tập.",
    }),
    question("8. 母の言った＿＿＿、部屋を掃除しました。", {
      answer: "とおりに",
      acceptedAnswers: ["とおりに"],
      explanation: "言ったとおりに: Theo đúng lời mẹ đã nói.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("1. Sắp xếp thành câu: Hãy làm theo đúng hướng dẫn.", {
      tokens: ["説明書の", "とおりに", "してください"],
      answer: "説明書のとおりにしてください。",
      explanation: "名詞 + のとおりに: Theo đúng như hướng dẫn.",
    }),
    question("2. Sắp xếp thành câu: Sau khi ăn cơm, tôi đi dạo.", {
      tokens: ["ご飯を", "食べた", "あとで", "散歩します"],
      answer: "ご飯を食べたあとで散歩します。",
      explanation: "Vた + あとで: Sau khi làm xong việc gì.",
    }),
    question("3. Sắp xếp thành câu: Tôi không uống cà phê mà uống trà.", {
      tokens: ["コーヒーを", "飲まないで", "お茶を", "飲みます"],
      answer: "コーヒーを飲まないでお茶を飲みます。",
      explanation: "Vないで: Không làm A mà làm B.",
    }),
    question("4. Sắp xếp thành câu: Hãy rửa tay rồi ăn cơm.", {
      tokens: ["手を", "洗って", "ご飯を", "食べてください"],
      answer: "手を洗ってご飯を食べてください。",
      explanation: "Vて: Làm hành động trước rồi thực hiện hành động sau.",
    }),
    question("5. Sắp xếp thành câu: Tôi đã viết theo đúng ví dụ.", {
      tokens: ["例の", "とおりに", "書きました"],
      answer: "例のとおりに書きました。",
      explanation: "名詞 + のとおりに: Theo đúng như ví dụ.",
    }),
    question("6. Sắp xếp thành câu: Sau khi làm bài tập, tôi xem TV.", {
      tokens: ["宿題を", "した", "あとで", "テレビを", "見ます"],
      answer: "宿題をしたあとでテレビを見ます。",
      explanation: "Vた + あとで: Sau khi làm bài tập.",
    }),
    question("7. Sắp xếp thành câu: Tôi đi làm mà không ăn sáng.", {
      tokens: ["朝ご飯を", "食べないで", "会社へ", "行きました"],
      answer: "朝ご飯を食べないで会社へ行きました。",
      explanation: "Vないで: Không ăn sáng mà đi làm.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("1. Hãy làm theo đúng lời giáo viên nói.", {
      answer: "先生が言ったとおりにしてください。",
      acceptedAnswers: [
        "先生が言ったとおりにしてください。",
        "先生の言ったとおりにしてください。",
      ],
      explanation: "Vた + とおりに: Theo đúng như lời giáo viên nói.",
    }),
    question("2. Sau khi ăn sáng, tôi đi học.", {
      answer: "朝ご飯を食べたあとで、学校へ行きます。",
      acceptedAnswers: [
        "朝ご飯を食べたあとで、学校へ行きます。",
        "朝ご飯を食べてから、学校へ行きます。",
      ],
      explanation: "Vた + あとで: Sau khi ăn sáng.",
    }),
    question("3. Tôi không xem TV mà học tiếng Nhật.", {
      answer: "テレビを見ないで、日本語を勉強します。",
      acceptedAnswers: [
        "テレビを見ないで、日本語を勉強します。",
        "テレビを見ないで日本語を勉強します。",
      ],
      explanation: "Vないで: Không xem TV mà học tiếng Nhật.",
    }),
    question("4. Hãy rửa tay rồi ăn cơm.", {
      answer: "手を洗ってから、ご飯を食べてください。",
      acceptedAnswers: [
        "手を洗ってから、ご飯を食べてください。",
        "手を洗って、ご飯を食べてください。",
      ],
      explanation: "Vてから: Sau khi hoàn thành hành động thứ nhất.",
    }),
    question("5. Tôi đã làm món ăn theo đúng công thức.", {
      answer: "レシピのとおりに料理を作りました。",
      acceptedAnswers: [
        "レシピのとおりに料理を作りました。",
        "レシピどおりに料理を作りました。",
      ],
      explanation: "名詞 + のとおりに: Theo đúng công thức.",
    }),
    question("6. Sau khi tan làm, tôi đi mua sắm.", {
      answer: "仕事が終わったあとで、買い物に行きます。",
      acceptedAnswers: [
        "仕事が終わったあとで、買い物に行きます。",
      ],
      explanation: "Vた + あとで: Sau khi công việc kết thúc.",
    }),
    question("7. Tôi ra ngoài mà không mang ô.", {
      answer: "傘を持たないで、出かけました。",
      acceptedAnswers: [
        "傘を持たないで、出かけました。",
        "傘を持たずに、出かけました。",
      ],
      explanation: "持たないで: Không mang ô mà đi ra ngoài.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("1. 筆者は毎朝、何を作りますか。", {
      options: [
        "昼ご飯",
        "晩ご飯",
        "朝ご飯",
        "お弁当",
      ],
      answerIndex: 2,
      answer: "朝ご飯",
      explanation: "Tác giả mỗi sáng chuẩn bị bữa sáng.",
    }),
    question("2. 朝ご飯を食べたあとで、何をしますか。", {
      options: [
        "歯を磨きます",
        "学校へ行きます",
        "テレビを見ます",
        "友達に会います",
      ],
      answerIndex: 0,
      answer: "歯を磨きます",
      explanation: "Sau khi ăn sáng, tác giả đánh răng.",
    }),
    question("3. 今日はどうして朝ご飯を食べませんでしたか。", {
      options: [
        "おなかが痛かったから",
        "時間がなかったから",
        "朝寝坊したから",
        "料理がなかったから",
      ],
      answerIndex: 1,
      answer: "時間がなかったから",
      explanation: "Hôm nay tác giả không ăn sáng vì không có thời gian.",
    }),
    question("4. 学校に着いてから、何をしましたか。", {
      options: [
        "先生と話しました",
        "友達と勉強しました",
        "朝ご飯を食べました",
        "図書館へ行きました",
      ],
      answerIndex: 1,
      answer: "友達と勉強しました",
      explanation: "Sau khi đến trường, tác giả học cùng bạn.",
    }),
    question("5. 先生は学生に何をするように言いましたか。", {
      options: [
        "教科書のとおりに文を書くこと",
        "早く家へ帰ること",
        "友達と遊ぶこと",
        "朝ご飯を食べること",
      ],
      answerIndex: 0,
      answer: "教科書のとおりに文を書くこと",
      explanation: "Giáo viên yêu cầu viết câu theo đúng sách giáo khoa.",
    }),
    question("6. 筆者は何のとおりにノートに文を書きましたか。", {
      options: [
        "友達の説明",
        "母の説明",
        "先生の説明",
        "本の説明",
      ],
      answerIndex: 2,
      answer: "先生の説明",
      explanation: "Tác giả viết theo đúng lời giải thích của giáo viên.",
    }),
    question("7. 授業が終わったあとで、どこへ行きましたか。", {
      options: [
        "家",
        "駅",
        "公園",
        "図書館",
      ],
      answerIndex: 3,
      answer: "図書館",
      explanation: "Sau khi giờ học kết thúc, tác giả đi đến thư viện.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "34",
  level: "N5",
  category: "exercises",
  lessonNumber: 34,
  title: "Ngữ pháp bài 34 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
    