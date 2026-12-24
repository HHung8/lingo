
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
山田さんは日本の会社で働いています。

今朝、会社の人から、田中さんは今日会社を休むそうだと聞きました。
田中さんは昨日から熱があるようです。

昼休みに、山田さんはレストランへ行きました。
隣の部屋から大きな音がしました。
料理を食べると、とても辛い味がしました。
外からはいいにおいがします。

午後、山田さんは友達に会いました。
友達は「明日は雨が降るそうです」と言いました。
空を見ると、黒い雲が出ています。
雨が降りそうです。

山田さんは天気予報を見ました。
明日は寒くなるようです。
だから、明日は暖かい服を着て出かけるつもりです。
`;

const sections: ExerciseSection[] = [
  // Phần 1: Trắc nghiệm
  section(
    "multipleChoice",
    "Phần 1 · Chọn đáp án đúng",
    [
      question("天気予報によると、明日は雨が（　　　）。", {
        options: [
          "降るそうです",
          "降るようです",
          "降ったそうです",
          "降ってそうです",
        ],
        answerIndex: 0,
        answer: "降るそうです",
        explanation:
          "～そうです diễn tả thông tin nghe được từ người khác hoặc nguồn tin. 天気予報によると nghĩa là theo dự báo thời tiết.",
      }),

      question("田中さんは病気だ（　　　）。", {
        options: ["そうです", "ようです", "みたいな", "そうな"],
        answerIndex: 1,
        answer: "ようです",
        explanation:
          "～ようです diễn tả phán đoán dựa trên căn cứ: Hình như anh Tanaka bị ốm.",
      }),

      question("先生の話では、試験は来週ある（　　　）。", {
        options: ["ようです", "そうです", "みたいな", "そうな"],
        answerIndex: 1,
        answer: "そうです",
        explanation:
          "Thông tin được nghe từ lời giáo viên nên dùng ～そうです.",
      }),

      question("隣の部屋から大きな音（　　　）。", {
        options: ["をします", "にします", "がします", "でします"],
        answerIndex: 2,
        answer: "がします",
        explanation:
          "音がします nghĩa là có tiếng động hoặc nghe thấy âm thanh.",
      }),

      question("この花はいいにおい（　　　）。", {
        options: ["をします", "がします", "にします", "でいます"],
        answerIndex: 1,
        answer: "がします",
        explanation:
          "においがします diễn tả có mùi hoặc ngửi thấy mùi.",
      }),

      question("この料理は変な味（　　　）。", {
        options: ["がします", "をします", "にします", "でします"],
        answerIndex: 0,
        answer: "がします",
        explanation:
          "味がします nghĩa là có vị hoặc nếm thấy vị.",
      }),

      question(
        "ニュースによると、あの店は来月閉店する（　　　）。",
        {
          options: ["ようです", "みたいな", "そうです", "そうな"],
          answerIndex: 2,
          answer: "そうです",
          explanation:
            "ニュースによると nghĩa là theo tin tức. Dùng ～そうです để truyền đạt thông tin.",
        },
      ),

      question("電気がついています。誰か家にいる（　　　）。", {
        options: ["そうです", "ようです", "そうな", "ような"],
        answerIndex: 1,
        answer: "ようです",
        explanation:
          "Có căn cứ là đèn đang bật nên người nói phán đoán có ai đó ở nhà: ～ようです.",
      }),

      question("あの人は日本人（　　　）。", {
        options: ["のようです", "そうです", "そうな", "ような"],
        answerIndex: 0,
        answer: "のようです",
        explanation:
          "Danh từ + のようです: có vẻ như, hình như là người Nhật.",
      }),

      question(
        "友達の話では、駅の前に新しい店ができた（　　　）。",
        {
          options: ["ようです", "そうです", "みたいな", "そうな"],
          answerIndex: 1,
          answer: "そうです",
          explanation:
            "友達の話では nghĩa là theo lời bạn kể. Dùng ～そうです để thuật lại thông tin.",
        },
      ),
    ],
  ),

  // Phần 2: Điền từ
  section(
    "fillBlank",
    "Phần 2 · Điền từ thích hợp",
    [
      question("天気予報によると、明日は雪が降る＿＿＿＿。", {
        answer: "そうです",
        acceptedAnswers: ["そうです"],
        explanation:
          "～そうです dùng để truyền đạt thông tin nghe được.",
      }),

      question("窓が開いています。誰かが来た＿＿＿＿。", {
        answer: "ようです",
        acceptedAnswers: ["ようです"],
        explanation:
          "Dựa vào dấu hiệu thực tế, người nói đưa ra phán đoán bằng ～ようです.",
      }),

      question("隣の部屋から話し声＿＿＿＿します。", {
        answer: "が",
        acceptedAnswers: ["が"],
        explanation:
          "Cấu trúc: Âm thanh + がします.",
      }),

      question("この花はとてもいいにおい＿＿＿＿します。", {
        answer: "が",
        acceptedAnswers: ["が"],
        explanation:
          "においがします: có mùi thơm.",
      }),

      question("このスープは少し変な味＿＿＿＿します。", {
        answer: "が",
        acceptedAnswers: ["が"],
        explanation:
          "味がします: có vị, nếm thấy vị.",
      }),

      question(
        "先生の話では、田中さんは来月国へ帰る＿＿＿＿です。",
        {
          answer: "そう",
          acceptedAnswers: ["そう"],
          explanation:
            "Động từ thể thường + そうです: nghe nói rằng…",
        },
      ),

      question("雨が降った＿＿＿＿です。道がぬれています。", {
        answer: "よう",
        acceptedAnswers: ["よう"],
        explanation:
          "～ようです diễn tả phán đoán dựa trên dấu hiệu thực tế.",
      }),

      question("外から鳥の声＿＿＿＿聞こえます。", {
        answer: "が",
        acceptedAnswers: ["が"],
        explanation:
          "声が聞こえます: nghe thấy tiếng nói hoặc tiếng kêu.",
      }),
    ],
  ),

  // Phần 3: Sắp xếp câu
  section(
    "sentenceOrder",
    "Phần 3 · Sắp xếp câu",
    [
      question("Nghe nói ngày mai trời sẽ mưa.", {
        tokens: ["明日は", "雨が", "降る", "そうです", "。"],
        answer: "明日は雨が降るそうです。",
        acceptedAnswers: ["明日は雨が降るそうです。"],
        explanation:
          "明日は雨が降るそうです: Nghe nói ngày mai trời sẽ mưa.",
      }),

      question("Hình như anh Tanaka đang ở nhà.", {
        tokens: ["田中さんは", "家に", "いる", "ようです", "。"],
        answer: "田中さんは家にいるようです。",
        acceptedAnswers: ["田中さんは家にいるようです。"],
        explanation:
          "Động từ thể thường + ようです: hình như, có vẻ như.",
      }),

      question("Tôi nghe nói cửa hàng đó rất nổi tiếng.", {
        tokens: ["あの店は", "とても", "有名だ", "そうです", "。"],
        answer: "あの店はとても有名だそうです。",
        acceptedAnswers: ["あの店はとても有名だそうです。"],
        explanation:
          "Tính từ な / danh từ + だそうです khi truyền đạt thông tin nghe được.",
      }),

      question("Có tiếng động phát ra từ phòng bên cạnh.", {
        tokens: ["隣の部屋から", "音が", "します", "。"],
        answer: "隣の部屋から音がします。",
        acceptedAnswers: ["隣の部屋から音がします。"],
        explanation:
          "音がします: có tiếng động.",
      }),

      question("Món ăn này có mùi rất thơm.", {
        tokens: [
          "この料理は",
          "とても",
          "いいにおいが",
          "します",
          "。",
        ],
        answer: "この料理はとてもいいにおいがします。",
        acceptedAnswers: ["この料理はとてもいいにおいがします。"],
        explanation:
          "いいにおいがします: có mùi thơm.",
      }),

      question("Theo tin tức, ngày mai sẽ lạnh.", {
        tokens: [
          "ニュースによると",
          "明日は",
          "寒くなる",
          "そうです",
          "。",
        ],
        answer: "ニュースによると、明日は寒くなるそうです。",
        acceptedAnswers: [
          "ニュースによると、明日は寒くなるそうです。",
        ],
        explanation:
          "ニュースによると: theo tin tức; ～そうです: nghe nói rằng.",
      }),

      question("Nhìn trời có vẻ sắp mưa.", {
        tokens: ["空を見ると", "雨が", "降る", "ようです", "。"],
        answer: "空を見ると、雨が降るようです。",
        acceptedAnswers: ["空を見ると、雨が降るようです。"],
        explanation:
          "空を見ると là căn cứ để người nói phán đoán.",
      }),
    ],
  ),

  // Phần 4: Dịch Việt sang Nhật
  section(
    "translation",
    "Phần 4 · Dịch Việt sang Nhật",
    [
      question("Nghe nói ngày mai là ngày nghỉ.", {
        answer: "明日は休みだそうです。",
        acceptedAnswers: [
          "明日は休みだそうです。",
          "明日は休みだそうです",
        ],
        explanation:
          "Danh từ + だそうです: nghe nói là…",
      }),

      question("Nghe nói anh ấy đã kết hôn.", {
        answer: "彼は結婚したそうです。",
        acceptedAnswers: [
          "彼は結婚したそうです。",
          "彼は結婚したそうです",
        ],
        explanation:
          "Động từ thể thường + そうです.",
      }),

      question("Hình như cô ấy đang ngủ.", {
        answer: "彼女は寝ているようです。",
        acceptedAnswers: [
          "彼女は寝ているようです。",
          "彼女は寝ているようです",
        ],
        explanation:
          "Động từ thể ている + ようです: hình như đang…",
      }),

      question("Có tiếng chuông điện thoại.", {
        answer: "電話の音がします。",
        acceptedAnswers: [
          "電話の音がします。",
          "電話の音がします",
        ],
        explanation:
          "音がします: có âm thanh.",
      }),

      question("Món ăn này có vị hơi cay.", {
        answer: "この料理は少し辛い味がします。",
        acceptedAnswers: [
          "この料理は少し辛い味がします。",
          "この料理は少し辛い味がします",
        ],
        explanation:
          "味がします: có vị…",
      }),

      question(
        "Theo lời giáo viên, bài kiểm tra sẽ bắt đầu lúc 9 giờ.",
        {
          answer: "先生の話では、試験は9時に始まるそうです。",
          acceptedAnswers: [
            "先生の話では、試験は9時に始まるそうです。",
            "先生の話では、試験は9時に始まるそうです",
          ],
          explanation:
            "先生の話では: theo lời giáo viên; ～そうです: nghe nói.",
        },
      ),

      question("Nhìn mặt anh ấy, hình như anh ấy đang mệt.", {
        answer: "顔を見ると、彼は疲れているようです。",
        acceptedAnswers: [
          "顔を見ると、彼は疲れているようです。",
          "顔を見ると、彼は疲れているようです",
        ],
        explanation:
          "Dựa vào vẻ mặt để phán đoán, dùng ～ようです.",
      }),
    ],
  ),

  // Phần 5: Đọc hiểu
  section(
    "reading",
    "Phần 5 · Đọc hiểu",
    [
      question(
        "田中さんは今日会社を休むそうです。これは誰から聞いた情報ですか。",
        {
          options: ["会社の人", "田中さん", "先生", "友達"],
          answerIndex: 0,
          answer: "会社の人",
          explanation:
            "会社の人から聞きました: Yamada nghe thông tin này từ người trong công ty.",
        },
      ),

      question("田中さんはどうして会社を休むようですか。", {
        options: [
          "旅行に行くから",
          "熱があるから",
          "仕事が忙しいから",
          "友達に会うから",
        ],
        answerIndex: 1,
        answer: "熱があるから",
        explanation:
          "田中さんは昨日から熱があるようです: Hình như anh Tanaka bị sốt từ hôm qua.",
      }),

      question("山田さんは昼休みにどこへ行きましたか。", {
        options: ["病院", "駅", "レストラン", "学校"],
        answerIndex: 2,
        answer: "レストラン",
        explanation:
          "山田さんはレストランへ行きました: Yamada đã đến nhà hàng.",
      }),

      question("隣の部屋から何がしましたか。", {
        options: [
          "いいにおい",
          "大きな音",
          "鳥の声",
          "雨の音",
        ],
        answerIndex: 1,
        answer: "大きな音",
        explanation:
          "隣の部屋から大きな音がしました: Có tiếng động lớn từ phòng bên cạnh.",
      }),

      question("料理はどんな味がしましたか。", {
        options: [
          "甘い味",
          "苦い味",
          "辛い味",
          "すっぱい味",
        ],
        answerIndex: 2,
        answer: "辛い味",
        explanation:
          "料理を食べると、とても辛い味がしました: Món ăn có vị rất cay.",
      }),

      question(
        "友達は明日の天気について何と言いましたか。",
        {
          options: [
            "晴れるそうです",
            "雨が降るそうです",
            "雪が降るそうです",
            "暑くなるそうです",
          ],
          answerIndex: 1,
          answer: "雨が降るそうです",
          explanation:
            "友達は「明日は雨が降るそうです」と言いました.",
        },
      ),

      question(
        "山田さんはどうして暖かい服を着るつもりですか。",
        {
          options: [
            "明日は寒くなるようだから",
            "今日は雨が降るから",
            "友達に会うから",
            "会社を休むから",
          ],
          answerIndex: 0,
          answer: "明日は寒くなるようだから",
          explanation:
            "天気予報を見て、明日は寒くなるようだと判断したため、暖かい服を着るつもりです。",
        },
      ),
    ],
    readingPassage,
  ),
];

const lesson: JlptContentLesson = {
  id: "47",
  level: "N5",
  category: "exercises",
  lessonNumber: 47,
  title: "Ngữ pháp bài 47 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
