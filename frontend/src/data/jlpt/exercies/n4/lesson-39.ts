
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
昨日、わたしは友達と遊園地へ行きました。
朝から雨が降っていたので、少し心配でした。
でも、午後から天気がよくなって、安心しました。

遊園地はとても混んでいたので、乗り物に乗るまで長い時間待ちました。
ジェットコースターに乗ったとき、怖くて大きな声を出してしまいました。
友達はそれを見て笑っていました。

そのあと、おいしいレストランへ行きました。
レストランは人気があったので、席がありませんでした。
30分ぐらい待って、やっと食事をすることができました。

帰るとき、財布をレストランに忘れてしまいました。
すぐに店へ戻りましたが、財布は見つかりませんでした。
とても残念でした。

楽しかったのに、最後に財布をなくしてしまって、
少し悲しい一日になりました。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("昨日は雨が（　　　）、出かけませんでした。", {
      options: ["降って", "降るので", "降ったのに", "降ります"],
      answerIndex: 0,
      answer: "降って",
      explanation:
        "Vて diễn tả nguyên nhân, lý do dẫn đến kết quả: trời mưa nên tôi không ra ngoài.",
    }),
    question("ニュースを聞いて、（　　　）。", {
      options: ["びっくりしました", "びっくりしてです", "びっくりので", "びっくりのに"],
      answerIndex: 0,
      answer: "びっくりしました",
      explanation:
        "ニュースを聞いて、びっくりしました: nghe tin tức nên tôi đã rất ngạc nhiên.",
    }),
    question("病気な（　　　）、学校を休みました。", {
      options: ["ので", "のに", "からで", "て"],
      answerIndex: 0,
      answer: "ので",
      explanation:
        "Danh từ / tính từ な + なので: vì bị bệnh nên nghỉ học. 病気なので là cách nói đúng.",
    }),
    question("日曜日（　　　）、どこへも行きませんでした。", {
      options: ["ので", "なのに", "だから", "なの"],
      answerIndex: 1,
      answer: "なのに",
      explanation:
        "Danh từ + なのに: mặc dù là chủ nhật nhưng không đi đâu cả.",
    }),
    question("一生懸命勉強した（　　　）、試験に合格できませんでした。", {
      options: ["ので", "のに", "から", "て"],
      answerIndex: 1,
      answer: "のに",
      explanation:
        "～のに diễn tả sự trái ngược với mong đợi: mặc dù đã học chăm chỉ nhưng không đỗ.",
    }),
    question("道が（　　　）、約束の時間に遅れました。", {
      options: ["混んで", "混むので", "混んだのに", "混みます"],
      answerIndex: 0,
      answer: "混んで",
      explanation:
        "道が混んで: vì đường đông nên đến muộn. Tính từ động từ được nối bằng thể て.",
    }),
    question("この町は（　　　）、住みやすいです。", {
      options: ["静かで", "静かなのに", "静かので", "静かて"],
      answerIndex: 0,
      answer: "静かで",
      explanation:
        "Tính từ な + で diễn tả nguyên nhân hoặc nối hai đặc điểm: yên tĩnh nên dễ sống.",
    }),
    question("約束した（　　　）、彼は来ませんでした。", {
      options: ["ので", "のに", "から", "て"],
      answerIndex: 1,
      answer: "のに",
      explanation:
        "約束したのに: mặc dù đã hứa nhưng anh ấy không đến.",
    }),
    question("電車が遅れた（　　　）、会議に間に合いませんでした。", {
      options: ["ので", "のに", "ても", "ながら"],
      answerIndex: 0,
      answer: "ので",
      explanation:
        "～ので diễn tả nguyên nhân: vì tàu bị trễ nên không kịp cuộc họp.",
    }),
    question("プレゼントをもらって、とても（　　　）。", {
      options: ["うれしいです", "うれしくてです", "うれしいので", "うれしいのに"],
      answerIndex: 0,
      answer: "うれしいです",
      explanation:
        "プレゼントをもらって、とてもうれしいです: nhận được quà nên tôi rất vui. Vて nối nguyên nhân với cảm xúc.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("頭が痛く＿＿＿＿、会社を休みました。", {
      answer: "て",
      acceptedAnswers: ["て"],
      explanation:
        "頭が痛くて: vì đau đầu nên nghỉ làm. Tính từ い bỏ い và thêm くて.",
    }),
    question("この店は有名な＿＿＿＿、いつも人が多いです。", {
      answer: "ので",
      acceptedAnswers: ["ので"],
      explanation:
        "有名なので: vì nổi tiếng nên lúc nào cũng đông người.",
    }),
    question("日曜日な＿＿＿＿、仕事をしなければなりません。", {
      answer: "のに",
      acceptedAnswers: ["のに"],
      explanation:
        "日曜日なのに: mặc dù là chủ nhật nhưng vẫn phải làm việc.",
    }),
    question("財布をなくし＿＿＿＿、困っています。", {
      answer: "て",
      acceptedAnswers: ["て"],
      explanation:
        "財布をなくして: vì mất ví nên đang gặp khó khăn.",
    }),
    question("雨が降っている＿＿＿＿、出かけません。", {
      answer: "ので",
      acceptedAnswers: ["ので"],
      explanation:
        "雨が降っているので: vì trời đang mưa nên không ra ngoài.",
    }),
    question("たくさん勉強した＿＿＿＿、試験に落ちました。", {
      answer: "のに",
      acceptedAnswers: ["のに"],
      explanation:
        "勉強したのに: mặc dù đã học nhiều nhưng vẫn trượt kỳ thi.",
    }),
    question("この町は静か＿＿＿＿、とても住みやすいです。", {
      answer: "で",
      acceptedAnswers: ["で"],
      explanation:
        "静かで: tính từ な bỏ な và thêm で để nối nguyên nhân hoặc đặc điểm.",
    }),
    question("事故があっ＿＿＿＿、道が混んでいます。", {
      answer: "て",
      acceptedAnswers: ["て"],
      explanation:
        "事故があって: vì có tai nạn nên đường đông.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp: Vì trời mưa nên tôi không ra ngoài.", {
      tokens: ["雨が", "降って", "出かけませんでした。"],
      answer: "雨が降って出かけませんでした。",
      explanation:
        "Vて nối nguyên nhân và kết quả: trời mưa nên không ra ngoài.",
    }),
    question("Sắp xếp: Vì bị cảm nên tôi nghỉ học.", {
      tokens: ["風邪を", "ひいたので", "学校を", "休みました。"],
      answer: "風邪をひいたので学校を休みました。",
      explanation:
        "～ので diễn tả nguyên nhân dẫn đến hành động nghỉ học.",
    }),
    question("Sắp xếp: Mặc dù đã mua vé nhưng tôi không thể đi.", {
      tokens: ["切符を", "買ったのに", "行けませんでした。"],
      answer: "切符を買ったのに行けませんでした。",
      explanation:
        "～のに diễn tả kết quả trái với mong đợi.",
    }),
    question("Sắp xếp: Vì đường đông nên tôi đến muộn.", {
      tokens: ["道が", "混んで", "遅れました。"],
      answer: "道が混んで遅れました。",
      explanation:
        "混んで là thể て của 混む, dùng để nối nguyên nhân với kết quả.",
    }),
    question("Sắp xếp: Vì bài kiểm tra khó nên tôi rất lo lắng.", {
      tokens: ["試験が", "難しくて", "心配です。"],
      answer: "試験が難しくて心配です。",
      explanation:
        "Tính từ い chuyển sang thể くて: 難しい → 難しくて.",
    }),
    question("Sắp xếp: Mặc dù đã hứa nhưng anh ấy không đến.", {
      tokens: ["約束したのに", "彼は", "来ませんでした。"],
      answer: "約束したのに彼は来ませんでした。",
      explanation:
        "約束したのに: mặc dù đã hứa nhưng...",
    }),
    question("Sắp xếp: Vì nhận được thư của bạn nên tôi rất vui.", {
      tokens: ["友達から", "手紙をもらって", "うれしかったです。"],
      answer: "友達から手紙をもらってうれしかったです。",
      explanation:
        "Vて có thể nối nguyên nhân với cảm xúc: nhận được thư nên rất vui.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Vì trời mưa nên tôi không đi chơi.", {
      answer: "雨が降って、遊びに行きませんでした。",
      acceptedAnswers: [
        "雨が降って遊びに行きませんでした。",
        "雨が降ったので遊びに行きませんでした。",
        "雨が降ったので、遊びに行きませんでした。",
      ],
      explanation:
        "雨が降って: vì trời mưa. Có thể dùng 雨が降ったので để diễn đạt cùng nguyên nhân.",
    }),
    question("Vì bị đau đầu nên tôi đã nghỉ làm.", {
      answer: "頭が痛くて、会社を休みました。",
      acceptedAnswers: [
        "頭が痛くて会社を休みました。",
        "頭が痛かったので会社を休みました。",
        "頭が痛くて、会社を休みました。",
      ],
      explanation:
        "痛い → 痛くて. Tính từ い chuyển sang くて để diễn tả nguyên nhân.",
    }),
    question("Mặc dù đã mua quà nhưng tôi quên mang theo.", {
      answer: "プレゼントを買ったのに、持って行くのを忘れました。",
      acceptedAnswers: [
        "プレゼントを買ったのに持って行くのを忘れました。",
        "プレゼントを買ったのに、持って行くのを忘れました。",
      ],
      explanation:
        "～のに: mặc dù đã mua quà nhưng lại quên mang theo.",
    }),
    question("Vì cửa hàng nổi tiếng nên lúc nào cũng đông khách.", {
      answer: "店は有名なので、いつも人が多いです。",
      acceptedAnswers: [
        "店は有名なのでいつも人が多いです。",
        "店は有名なので、いつも人が多いです。",
      ],
      explanation:
        "Danh từ / tính từ な + なので: vì nổi tiếng nên...",
    }),
    question("Vì nhận được tin tốt nên tôi rất vui.", {
      answer: "いい知らせをもらって、とてもうれしかったです。",
      acceptedAnswers: [
        "いい知らせをもらってとてもうれしかったです。",
        "いい知らせをもらって、とてもうれしかったです。",
        "いいニュースを聞いて、とてもうれしかったです。",
      ],
      explanation:
        "もらって: vì nhận được. Vて có thể diễn tả nguyên nhân dẫn đến cảm xúc.",
    }),
    question("Mặc dù trời lạnh nhưng tôi vẫn đi dạo.", {
      answer: "寒いのに、散歩に行きました。",
      acceptedAnswers: [
        "寒いのに散歩に行きました。",
        "寒いのに、散歩に行きました。",
      ],
      explanation:
        "Tính từ い + のに: mặc dù lạnh nhưng vẫn đi dạo.",
    }),
    question("Vì có tai nạn nên tàu điện đã bị trễ.", {
      answer: "事故があって、電車が遅れました。",
      acceptedAnswers: [
        "事故があって電車が遅れました。",
        "事故があったので電車が遅れました。",
        "事故があって、電車が遅れました。",
      ],
      explanation:
        "事故があって: vì có tai nạn nên tàu bị trễ.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("筆者は誰と遊園地へ行きましたか。", {
      options: ["家族", "先生", "友達", "一人"],
      answerIndex: 2,
      answer: "友達",
      explanation:
        "Bài đọc viết: 友達と遊園地へ行きました – tác giả đi công viên giải trí cùng bạn.",
    }),
    question("朝、筆者はどうして心配でしたか。", {
      options: [
        "お金がなかったから",
        "雨が降っていたから",
        "友達が来なかったから",
        "遊園地が休みだったから",
      ],
      answerIndex: 1,
      answer: "雨が降っていたから",
      explanation:
        "Buổi sáng trời mưa nên tác giả cảm thấy lo lắng.",
    }),
    question("ジェットコースターに乗ったとき、筆者はどうしましたか。", {
      options: [
        "寝てしまいました。",
        "泣いてしまいました。",
        "大きな声を出してしまいました。",
        "友達を呼びました。",
      ],
      answerIndex: 2,
      answer: "大きな声を出してしまいました。",
      explanation:
        "Tác giả sợ nên đã hét lên khi đi tàu lượn siêu tốc.",
    }),
    question("レストランでどうして長い時間待ちましたか。", {
      options: [
        "料理がなかったから",
        "店が閉まっていたから",
        "レストランが人気で、席がなかったから",
        "友達が遅れたから",
      ],
      answerIndex: 2,
      answer: "レストランが人気で、席がなかったから",
      explanation:
        "Nhà hàng nổi tiếng nên không còn chỗ ngồi.",
    }),
    question("筆者は帰るとき、何を忘れましたか。", {
      options: ["かばん", "財布", "携帯電話", "傘"],
      answerIndex: 1,
      answer: "財布",
      explanation:
        "Tác giả đã quên ví ở nhà hàng.",
    }),
    question("筆者は財布を探すために、どうしましたか。", {
      options: [
        "警察へ行きました。",
        "友達に電話しました。",
        "すぐに店へ戻りました。",
        "新しい財布を買いました。",
      ],
      answerIndex: 2,
      answer: "すぐに店へ戻りました。",
      explanation:
        "Tác giả lập tức quay lại nhà hàng để tìm ví.",
    }),
    question("この日の筆者の気持ちはどうでしたか。", {
      options: [
        "最初から最後まで悲しかったです。",
        "楽しかったですが、最後は少し悲しかったです。",
        "ずっと怒っていました。",
        "全然楽しくありませんでした。",
      ],
      answerIndex: 1,
      answer: "楽しかったですが、最後は少し悲しかったです。",
      explanation:
        "Buổi đi chơi vui nhưng cuối cùng tác giả bị mất ví nên cảm thấy buồn.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "39",
  level: "N5",
  category: "exercises",
  lessonNumber: 39,
  title: "Ngữ pháp bài 39 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
