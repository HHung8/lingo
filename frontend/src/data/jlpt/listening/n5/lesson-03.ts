import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "3",
  level: "N5",
  category: "listening",
  lessonNumber: 3,
  title: "Luyện nghe 2: Cuộc sống hằng ngày",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "パーティーの{準備|じゅんび}をしましょう。わたしは{料理|りょうり}を{作|つく}ります。", vi: "Chúng ta chuẩn bị cho bữa tiệc nhé. Em sẽ nấu ăn." },
          { speaker: "男", ja: "ぼくは{何|なに}をしますか。", vi: "Anh làm gì đây?" },
          { speaker: "女", ja: "まず、{部屋|へや}を{掃除|そうじ}してください。それから、のみものを{買|か}いに{行|い}ってください。", vi: "Trước tiên anh hãy dọn phòng. Sau đó đi mua đồ uống." },
          { speaker: "男", ja: "ふくろはいりますか。", vi: "Có cần túi không?" },
          { speaker: "女", ja: "いいえ、ふくろはあります。", vi: "Không, túi có sẵn rồi." },
        ],
        question: "おとこの ひとは さいしょに なにを しますか。",
        options: ["りょうりを つくる", "へやを そうじする", "のみものを かいに いく", "ふくろを かう"],
        answerIndex: 1,
        explanation: "Người nữ nói 「まず、へやをそうじしてください」. Việc đầu tiên là dọn phòng, sau đó mới đi mua đồ uống.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "すみません、{駅|えき}はどこですか。", vi: "Xin lỗi, nhà ga ở đâu vậy ạ?" },
          { speaker: "女", ja: "この{道|みち}をまっすぐ{行|い}って、2つ{目|め}のしんごうを{右|みぎ}に{曲|ま}がってください。", vi: "Anh đi thẳng con đường này, đến đèn tín hiệu thứ hai thì rẽ phải." },
          { speaker: "男", ja: "2つ{目|め}ですね。", vi: "Là cái thứ hai nhỉ." },
          { speaker: "女", ja: "はい。ぎんこうのまえにあります。", vi: "Vâng. Nó ở trước ngân hàng." },
        ],
        question: "えきへ いく とき、どう いきますか。",
        options: [
          "まっすぐ いって、1つめを みぎに まがる",
          "まっすぐ いって、2つめを みぎに まがる",
          "まっすぐ いって、2つめを ひだりに まがる",
          "みぎに まがって、まっすぐ いく",
        ],
        answerIndex: 1,
        explanation: "Đi thẳng, đến đèn tín hiệu thứ hai thì rẽ phải (2つめのしんごうを右に曲がる).",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "えいがは{何時|なんじ}からですか。", vi: "Phim bắt đầu từ mấy giờ vậy?" },
          { speaker: "男", ja: "{午後|ごご}2{時|じ}と4{時|じ}と6{時|じ}です。", vi: "Là 2 giờ, 4 giờ và 6 giờ chiều." },
          { speaker: "女", ja: "しごとが4{時|じ}までですから、6{時|じ}のを{見|み}ましょう。", vi: "Em làm việc đến 4 giờ nên mình xem suất 6 giờ nhé." },
          { speaker: "男", ja: "わかりました。", vi: "Anh hiểu rồi." },
        ],
        question: "ふたりは なんじの えいがを みますか。",
        options: ["2じ", "4じ", "6じ"],
        answerIndex: 2,
        explanation: "Người nữ làm việc đến 4 giờ nên chọn suất 6 giờ, người nam đồng ý.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn đang ở nhà hàng và muốn xin một ly nước. Bạn nói gì với nhân viên?",
        lines: [],
        options: ["おみずを ください。", "おみずを どうぞ。", "おみずは いりません。"],
        answerIndex: 0,
        explanation: "「～をください」 là mẫu câu dùng để xin hoặc yêu cầu cái gì đó.",
      },
      {
        id: "q5",
        type: "response",
        lines: [{ speaker: "男", ja: "これ、おみやげです。どうぞ。", vi: "Đây là quà lưu niệm. Xin mời nhận ạ." }],
        options: ["ありがとうございます。いただきます。", "いってきます。", "しつれいします。"],
        answerIndex: 0,
        explanation: "Khi được tặng quà, câu đáp tự nhiên là cảm ơn và nhận: 「ありがとうございます。いただきます」.",
      },
    ],
  },
};

export default lesson;