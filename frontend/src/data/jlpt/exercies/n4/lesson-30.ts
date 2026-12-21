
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

const readingPassage = `旅行の準備

来週、友達と京都へ旅行に行きます。
旅行の前に、ホテルを予約しておきました。
新幹線の切符も買っておきました。

旅行の日は朝早く出発しますから、今晩荷物を準備しておきます。
地図を机の上に置いてあります。
旅行の予定もノートに書いてあります。

部屋はこのままにしておいてください。
帰ってから掃除します。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("机の上に本が置い（　）。", {
      options: ["てあります", "ています", "ておきます", "てしまいます"],
      answerIndex: 0,
      explanation: "Vてあります diễn tả trạng thái kết quả của hành động có chủ ý: quyển sách đã được đặt sẵn trên bàn.",
    }),
    question("旅行の前にホテルを予約し（　）。", {
      options: ["てあります", "ておきます", "ています", "てしまいます"],
      answerIndex: 1,
      explanation: "Vておきます: làm trước để chuẩn bị cho một việc trong tương lai.",
    }),
    question("会議の資料をコピーし（　）ください。", {
      options: ["てあります", "ておいて", "ています", "てしまって"],
      answerIndex: 1,
      explanation: "Vておいてください: hãy làm trước việc gì đó.",
    }),
    question("窓が開け（　）。", {
      options: ["てあります", "ています", "ておきます", "てしまいます"],
      answerIndex: 0,
      explanation: "開ける là tha động từ. 開けてあります diễn tả cửa sổ đã được ai đó mở sẵn.",
    }),
    question("暑いですから、エアコンをつけ（　）。", {
      options: ["てあります", "ておきます", "ています", "てしまいます"],
      answerIndex: 1,
      explanation: "つけておきます: bật điều hòa trước / bật sẵn để chuẩn bị.",
    }),
    question("この資料はそのままにし（　）ください。", {
      options: ["ておいて", "ています", "てあります", "てしまって"],
      answerIndex: 0,
      explanation: "そのままにしておいてください: hãy cứ để nguyên như vậy.",
    }),
    question("壁にカレンダーが掛け（　）。", {
      options: ["ています", "てあります", "ておきます", "てしまいます"],
      answerIndex: 1,
      explanation: "掛けてあります: lịch đã được treo sẵn trên tường.",
    }),
    question("パーティーの前に料理を作っ（　）。", {
      options: ["ておきます", "ています", "てあります", "てしまいます"],
      answerIndex: 0,
      explanation: "作っておきます: chuẩn bị đồ ăn trước bữa tiệc.",
    }),
    question("「窓を閉めておいてください」はどんな意味ですか。", {
      options: [
        "Hãy mở cửa sổ",
        "Hãy đóng cửa sổ trước / đóng sẵn giúp tôi",
        "Cửa sổ đang đóng",
        "Cửa sổ đã được đóng",
      ],
      answerIndex: 1,
      explanation: "Vておいてください: yêu cầu ai đó làm trước hoặc giữ một trạng thái.",
    }),
    question("「てあります」と一緒によく使う動詞はどれですか。", {
      options: [
        "自動詞",
        "他動詞",
        "形容詞だけ",
        "名詞だけ",
      ],
      answerIndex: 1,
      explanation: "～てあります thường dùng với tha động từ để diễn tả trạng thái kết quả của hành động có chủ ý.",
    }),
  ]),

  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("机の上に資料が置い（_____）。", {
      answer: "てあります",
      explanation: "置いてあります: tài liệu đã được đặt sẵn trên bàn.",
    }),
    question("旅行の前にホテルを予約し（_____）。", {
      answer: "ておきます",
      explanation: "予約しておきます: đặt trước khách sạn.",
    }),
    question("会議の前に資料をコピーし（_____）ください。", {
      answer: "ておいて",
      explanation: "コピーしておいてください: hãy photo tài liệu trước.",
    }),
    question("壁に写真が掛け（_____）。", {
      answer: "てあります",
      explanation: "掛けてあります: ảnh đã được treo sẵn trên tường.",
    }),
    question("明日の朝早いですから、今晩準備し（_____）。", {
      answer: "ておきます",
      explanation: "準備しておきます: chuẩn bị trước từ tối nay.",
    }),
    question("この部屋はそのままにし（_____）ください。", {
      answer: "ておいて",
      explanation: "そのままにしておいてください: hãy cứ để nguyên căn phòng.",
    }),
    question("「買います」のておきます形は「買っ（_____）」です。", {
      answer: "ておきます",
      explanation: "買います → 買っておきます.",
    }),
    question("「書きます」のておきます形は「書い（_____）」です。", {
      answer: "ておきます",
      explanation: "書きます → 書いておきます.",
    }),
  ]),

  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "机の上に本が置いてあります",
      tokens: ["置いてあります", "机", "本", "上", "に", "の", "が"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "旅行の前にホテルを予約しておきます",
      tokens: ["予約しておきます", "ホテル", "旅行", "前", "に", "を", "の"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "会議の資料をコピーしておいてください",
      tokens: ["コピーしておいてください", "会議", "資料", "を", "の"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "壁にカレンダーが掛けてあります",
      tokens: ["掛けてあります", "壁", "カレンダー", "に", "が"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "明日のために食べ物を買っておきます",
      tokens: ["買っておきます", "食べ物", "明日", "ため", "を", "の", "に"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "このままにしておいてください",
      tokens: ["このまま", "しておいてください", "に"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "旅行の予定をノートに書いてあります",
      tokens: ["書いてあります", "旅行", "予定", "ノート", "に", "を", "の"],
    }),
  ]),

  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Quyển sách đã được đặt sẵn trên bàn.", {
      answer: "机の上に本が置いてあります。",
      acceptedAnswers: [
        "机の上に本が置いてあります",
      ],
    }),
    question("Tôi sẽ đặt khách sạn trước chuyến du lịch.", {
      answer: "旅行の前にホテルを予約しておきます。",
      acceptedAnswers: [
        "旅行の前にホテルを予約しておきます",
      ],
    }),
    question("Hãy photo tài liệu cuộc họp trước giúp tôi.", {
      answer: "会議の資料をコピーしておいてください。",
      acceptedAnswers: [
        "会議の資料をコピーしておいてください",
      ],
      explanation: "Vておいてください: hãy làm trước việc gì đó.",
    }),
    question("Trên tường đã được treo sẵn một bức ảnh.", {
      answer: "壁に写真が掛けてあります。",
      acceptedAnswers: [
        "壁に写真が掛けてあります",
      ],
    }),
    question("Vì ngày mai phải dậy sớm nên tối nay tôi sẽ chuẩn bị trước.", {
      answer: "明日は早いですから、今晩準備しておきます。",
      acceptedAnswers: [
        "明日は早いですから今晩準備しておきます。",
        "明日の朝早いですから、今晩準備しておきます。",
      ],
    }),
    question("Hãy cứ để nguyên căn phòng này như vậy.", {
      answer: "この部屋はそのままにしておいてください。",
      acceptedAnswers: [
        "この部屋はそのままにしておいてください",
      ],
    }),
    question("Tôi đã viết sẵn kế hoạch du lịch vào vở.", {
      answer: "旅行の予定をノートに書いてあります。",
      acceptedAnswers: [
        "旅行の予定をノートに書いてあります",
      ],
    }),
  ]),

  section("reading", "Dạng 5 · Đọc hiểu", [
    question("この人はどこへ旅行に行きますか。", {
      options: ["大阪", "東京", "京都", "北海道"],
      answerIndex: 2,
      explanation: "Đoạn văn nói: 友達と京都へ旅行に行きます。",
    }),
    question("ホテルはどうしましたか。", {
      options: [
        "まだ予約していません",
        "予約しておきました",
        "キャンセルしました",
        "友達に頼みました",
      ],
      answerIndex: 1,
      explanation: "ホテルを予約しておきました: Đã đặt khách sạn trước.",
    }),
    question("新幹線の切符はどうしましたか。", {
      options: [
        "買っておきました",
        "まだ買っていません",
        "なくしました",
        "友達にあげました",
      ],
      answerIndex: 0,
      explanation: "Đoạn văn nói: 新幹線の切符も買っておきました。",
    }),
    question("今晩、何をしますか。", {
      options: [
        "友達に会います",
        "荷物を準備しておきます",
        "ホテルを探します",
        "京都へ行きます",
      ],
      answerIndex: 1,
      explanation: "今晩荷物を準備しておきます: Tối nay sẽ chuẩn bị hành lý.",
    }),
    question("地図はどこに置いてありますか。", {
      options: [
        "かばんの中",
        "机の上",
        "ホテルの中",
        "駅の前",
      ],
      answerIndex: 1,
      explanation: "地図を机の上に置いてあります。",
    }),
    question("旅行から帰ったら何をしますか。", {
      options: [
        "料理をします",
        "買い物をします",
        "掃除します",
        "仕事をします",
      ],
      answerIndex: 2,
      explanation: "帰ってから掃除します: Sau khi trở về sẽ dọn dẹp.",
    }),
    question("「予約しておきました」はどんな意味ですか。", {
      options: [
        "Đang đặt trước",
        "Đã đặt trước để chuẩn bị",
        "Quên đặt phòng",
        "Muốn đặt phòng",
      ],
      answerIndex: 1,
      explanation: "Vておきます diễn tả hành động chuẩn bị trước cho một việc trong tương lai.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "30",
  level: "N5",
  category: "exercises",
  lessonNumber: 30,
  title: "Ngữ pháp bài 30 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;
