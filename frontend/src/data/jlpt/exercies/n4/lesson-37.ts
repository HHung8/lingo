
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
日本では多くの人が毎日電車を利用しています。
電車の中では、携帯電話で話さないように注意されています。
また、お年寄りや体の不自由な人のために、特別な席が用意されています。

わたしは先週、電車の中で財布を盗まれました。
駅に着いてから、財布がないことに気がつきました。
すぐに駅員に知らせましたが、財布は見つかりませんでした。

その日、友達にこのことを話したら、
「警察に届けたほうがいいよ」と言われました。
それで、交番へ行って警察に届けました。

日本では、いろいろな物が外国から輸入されています。
また、日本の車や電気製品は世界中で使われています。
日本の車は多くの国の人に知られています。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("わたしは先生に（　　　）。", {
      options: ["ほめました", "ほめられました", "ほめさせました", "ほめています"],
      answerIndex: 1,
      answer: "ほめられました",
      explanation:
        "ほめる → ほめられる. Thể bị động diễn tả tôi được giáo viên khen.",
    }),
    question("この本は多くの人に（　　　）います。", {
      options: ["読んで", "読ませて", "読まれて", "読みて"],
      answerIndex: 2,
      answer: "読まれて",
      explanation:
        "読む → 読まれる. Cấu trúc ～に V bị động: được ai đó thực hiện hành động.",
    }),
    question("わたしは弟にケーキを（　　　）。", {
      options: ["食べました", "食べられました", "食べさせました", "食べています"],
      answerIndex: 1,
      answer: "食べられました",
      explanation:
        "食べる → 食べられる. Câu này diễn tả tôi bị em trai ăn mất bánh.",
    }),
    question("この車は日本で（　　　）。", {
      options: ["作ります", "作られます", "作らせます", "作っています"],
      answerIndex: 1,
      answer: "作られます",
      explanation:
        "作る → 作られる. Xe này được sản xuất tại Nhật Bản.",
    }),
    question("わたしは電車の中で足を（　　　）。", {
      options: ["踏みました", "踏ませました", "踏まれました", "踏んでいます"],
      answerIndex: 2,
      answer: "踏まれました",
      explanation:
        "踏む → 踏まれる. Tôi bị ai đó giẫm lên chân.",
    }),
    question("この建物は有名な建築家（　　　）建てられました。", {
      options: ["に", "を", "で", "によって"],
      answerIndex: 3,
      answer: "によって",
      explanation:
        "～によって thường dùng trong câu bị động để chỉ tác giả hoặc người thực hiện, đặc biệt với tác phẩm và công trình.",
    }),
    question("わたしは母に部屋を（　　　）。", {
      options: ["掃除しました", "掃除されました", "掃除させました", "掃除しています"],
      answerIndex: 1,
      answer: "掃除されました",
      explanation:
        "掃除する → 掃除される. Tôi bị mẹ dọn phòng (phòng của tôi bị mẹ dọn).",
    }),
    question("昨日、雨に（　　　）。", {
      options: ["降りました", "降られました", "降らせました", "降っています"],
      answerIndex: 1,
      answer: "降られました",
      explanation:
        "降る → 降られる. 雨に降られる diễn tả việc bị mắc mưa.",
    }),
    question("この歌は世界中の人に（　　　）います。", {
      options: ["知られて", "知って", "知らせて", "知りて"],
      answerIndex: 0,
      answer: "知られて",
      explanation:
        "知る → 知られる. Bài hát này được mọi người trên thế giới biết đến.",
    }),
    question("わたしは友達に写真を（　　　）。", {
      options: ["見ました", "見せました", "見られました", "見ています"],
      answerIndex: 2,
      answer: "見られました",
      explanation:
        "見る → 見られる. Tôi bị bạn xem ảnh (ảnh của tôi bị bạn xem).",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("先生に名前を呼ばれ＿＿＿＿。", {
      answer: "ました",
      acceptedAnswers: ["ました"],
      explanation: "呼ぶ → 呼ばれる. 呼ばれました: đã được gọi tên.",
    }),
    question("この小説は夏目漱石＿＿＿＿書かれました。", {
      answer: "によって",
      acceptedAnswers: ["によって"],
      explanation: "によって chỉ người tạo ra tác phẩm trong câu bị động.",
    }),
    question("わたしは犬に手をかま＿＿＿＿。", {
      answer: "れました",
      acceptedAnswers: ["れました"],
      explanation: "かむ → かまれる. Tôi bị chó cắn vào tay.",
    }),
    question("この寺は 100 年前に建て＿＿＿＿ました。", {
      answer: "られ",
      acceptedAnswers: ["られ"],
      explanation: "建てる → 建てられる. Ngôi chùa này được xây dựng cách đây 100 năm.",
    }),
    question("弟は母にしから＿＿＿＿ました。", {
      answer: "れ",
      acceptedAnswers: ["れ"],
      explanation: "しかる → しかられる. Em trai bị mẹ mắng.",
    }),
    question("わたしは友達に傘を持って行か＿＿＿＿。", {
      answer: "れました",
      acceptedAnswers: ["れました"],
      explanation: "持って行く → 持って行かれる. Tôi bị bạn cầm mất ô.",
    }),
    question("この歌は世界中で歌わ＿＿＿＿います。", {
      answer: "れて",
      acceptedAnswers: ["れて"],
      explanation: "歌う → 歌われる. Bài hát này được hát trên khắp thế giới.",
    }),
    question("わたしは電車の中で財布を盗ま＿＿＿＿。", {
      answer: "れました",
      acceptedAnswers: ["れました"],
      explanation: "盗む → 盗まれる. Tôi bị trộm mất ví trên tàu điện.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp: Tôi được giáo viên khen.", {
      tokens: ["わたしは", "先生に", "ほめられました。"],
      answer: "わたしは先生にほめられました。",
      explanation: "N1 は N2 に V bị động: N1 được/bị N2 thực hiện hành động.",
    }),
    question("Sắp xếp: Chiếc xe này được sản xuất tại Nhật Bản.", {
      tokens: ["この車は", "日本で", "作られました。"],
      answer: "この車は日本で作られました。",
      explanation: "作る → 作られる. Dùng thể bị động để diễn tả sản phẩm được sản xuất.",
    }),
    question("Sắp xếp: Tôi bị em trai ăn mất bánh.", {
      tokens: ["わたしは", "弟に", "ケーキを", "食べられました。"],
      answer: "わたしは弟にケーキを食べられました。",
      explanation: "N1 は N2 に N3 を V bị động: N1 bị N2 làm ảnh hưởng đến N3.",
    }),
    question("Sắp xếp: Tôi bị mắc mưa.", {
      tokens: ["わたしは", "雨に", "降られました。"],
      answer: "わたしは雨に降られました。",
      explanation: "雨に降られる là cách nói bị động diễn tả việc bị mắc mưa.",
    }),
    question("Sắp xếp: Ngôi chùa này được xây dựng bởi một kiến trúc sư nổi tiếng.", {
      tokens: ["この寺は", "有名な建築家によって", "建てられました。"],
      answer: "この寺は有名な建築家によって建てられました。",
      explanation: "～によって được dùng để chỉ người thực hiện trong câu bị động.",
    }),
    question("Sắp xếp: Tôi bị bạn xem mất ảnh.", {
      tokens: ["わたしは", "友達に", "写真を", "見られました。"],
      answer: "わたしは友達に写真を見られました。",
      explanation: "見る → 見られる. Cấu trúc bị động với tân ngữ を.",
    }),
    question("Sắp xếp: Cuốn sách này được nhiều người đọc.", {
      tokens: ["この本は", "多くの人に", "読まれています。"],
      answer: "この本は多くの人に読まれています。",
      explanation: "読まれています diễn tả trạng thái hoặc việc thường xuyên được đọc.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Tôi được giáo viên khen.", {
      answer: "わたしは先生にほめられました。",
      acceptedAnswers: [
        "わたしは先生にほめられました。",
        "私は先生にほめられました。",
        "私は先生にほめられました",
      ],
      explanation: "ほめる → ほめられる: được khen.",
    }),
    question("Tôi bị chó cắn vào tay.", {
      answer: "わたしは犬に手をかまれました。",
      acceptedAnswers: [
        "わたしは犬に手をかまれました。",
        "私は犬に手をかまれました。",
        "私は犬に手をかまれました",
      ],
      explanation: "かむ → かまれる: bị cắn. Dùng cấu trúc N1 は N2 に N3 を V bị động.",
    }),
    question("Chiếc xe này được sản xuất tại Nhật Bản.", {
      answer: "この車は日本で作られました。",
      acceptedAnswers: [
        "この車は日本で作られました。",
        "この車は日本で作られました",
      ],
      explanation: "作る → 作られる: được sản xuất.",
    }),
    question("Tôi bị em trai ăn mất bánh.", {
      answer: "わたしは弟にケーキを食べられました。",
      acceptedAnswers: [
        "わたしは弟にケーキを食べられました。",
        "私は弟にケーキを食べられました。",
        "私は弟にケーキを食べられました",
      ],
      explanation: "食べる → 食べられる: bị ăn mất.",
    }),
    question("Ngôi chùa này được xây dựng bởi một kiến trúc sư nổi tiếng.", {
      answer: "この寺は有名な建築家によって建てられました。",
      acceptedAnswers: [
        "この寺は有名な建築家によって建てられました。",
        "この寺は有名な建築家によって建てられました",
      ],
      explanation: "～によって chỉ người thực hiện hành động trong câu bị động.",
    }),
    question("Tôi bị mắc mưa ngày hôm qua.", {
      answer: "昨日、雨に降られました。",
      acceptedAnswers: [
        "昨日雨に降られました。",
        "昨日、雨に降られました。",
        "昨日雨に降られました",
      ],
      explanation: "雨に降られる: bị mắc mưa.",
    }),
    question("Bài hát này được nhiều người trên thế giới biết đến.", {
      answer: "この歌は世界中の人に知られています。",
      acceptedAnswers: [
        "この歌は世界中の人に知られています。",
        "この歌は世界中の人に知られています",
      ],
      explanation: "知る → 知られる: được biết đến.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("日本では、多くの人が何を利用していますか。", {
      options: ["バス", "電車", "自転車", "タクシー"],
      answerIndex: 1,
      answer: "電車",
      explanation: "Bài đọc có câu: 多くの人が毎日電車を利用しています – nhiều người sử dụng tàu điện mỗi ngày.",
    }),
    question("電車の中では、何をしないように注意されていますか。", {
      options: [
        "本を読むこと",
        "音楽を聞くこと",
        "携帯電話で話すこと",
        "友達と座ること",
      ],
      answerIndex: 2,
      answer: "携帯電話で話すこと",
      explanation: "Bài đọc nói hành khách được nhắc nhở không nói chuyện điện thoại trên tàu.",
    }),
    question("筆者は先週、何をされましたか。", {
      options: [
        "財布を盗まれました。",
        "かばんを買われました。",
        "友達に会われました。",
        "電車を止められました。",
      ],
      answerIndex: 0,
      answer: "財布を盗まれました。",
      explanation: "筆者は電車の中で財布を盗まれました – tác giả bị mất trộm ví trên tàu.",
    }),
    question("筆者は財布がないことに気がついてから、どうしましたか。", {
      options: [
        "すぐに家へ帰りました。",
        "友達に財布を買ってもらいました。",
        "駅員に知らせました。",
        "新しい財布を買いました。",
      ],
      answerIndex: 2,
      answer: "駅員に知らせました。",
      explanation: "Tác giả lập tức báo cho nhân viên nhà ga.",
    }),
    question("友達は筆者に何と言いましたか。", {
      options: [
        "駅へ戻ったほうがいいよ。",
        "警察に届けたほうがいいよ。",
        "新しい財布を買ったほうがいいよ。",
        "電車に乗らないほうがいいよ。",
      ],
      answerIndex: 1,
      answer: "警察に届けたほうがいいよ。",
      explanation: "Bạn của tác giả khuyên nên trình báo cảnh sát.",
    }),
    question("日本では、いろいろな物がどこから輸入されていますか。", {
      options: [
        "日本から",
        "外国から",
        "駅から",
        "学校から",
      ],
      answerIndex: 1,
      answer: "外国から",
      explanation: "Bài đọc viết: いろいろな物が外国から輸入されています – nhiều thứ được nhập khẩu từ nước ngoài.",
    }),
    question("日本の車や電気製品について、正しいものはどれですか。", {
      options: [
        "日本でしか使われていません。",
        "外国では知られていません。",
        "世界中で使われています。",
        "全部外国で作られています。",
      ],
      answerIndex: 2,
      answer: "世界中で使われています。",
      explanation: "Bài đọc có câu: 日本の車や電気製品は世界中で使われています.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "37",
  level: "N5",
  category: "exercises",
  lessonNumber: 37,
  title: "Ngữ pháp bài 37 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
