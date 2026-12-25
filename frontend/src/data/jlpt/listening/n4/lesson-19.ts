import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "19",
  level: "N4",
  category: "listening",
  lessonNumber: 19,
  title: "Luyện nghe 19: Nhà cửa và giải trí",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{金魚|きんぎょ}の{世話|せわ}、お{願|ねが}いね。えさは{朝|あさ}だけでいいから。", vi: "Nhờ anh chăm cá vàng nhé. Cho ăn buổi sáng là đủ." },
          { speaker: "男", ja: "{水|みず}は{替|か}えなくていい？", vi: "Không cần thay nước à?" },
          { speaker: "女", ja: "{昨日|きのう}{替|か}えたばかりだから、{大丈夫|だいじょうぶ}。", vi: "Mới thay hôm qua nên không sao." },
        ],
        question: "おとこの ひとは なにを しますか。",
        options: ["あさと よる えさを やる", "あさだけ えさを やる", "みずを かえる", "きんぎょを かう"],
        answerIndex: 1,
        explanation: "Chỉ cho ăn buổi sáng, không cần thay nước.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "男", ja: "この{写真|しゃしん}、どこで{撮|と}ったの？", vi: "Ảnh này chụp ở đâu?" },
          { speaker: "女", ja: "{北海道|ほっかいどう}に{行|い}ったときに、ホテルの{窓|まど}から{撮|と}ったの。", vi: "Chụp từ cửa sổ khách sạn khi đi Hokkaido." },
        ],
        question: "しゃしんは どこから とりましたか。",
        options: ["やまの うえ", "でんしゃの まど", "ホテルの まど", "ひこうきの まど"],
        answerIndex: 2,
        explanation: "Từ cửa sổ khách sạn.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "マラソン、どうだった？", vi: "Marathon thế nào?" },
          { speaker: "男", ja: "{足|あし}が{痛|いた}くなったけど、{最後|さいご}まで{走|はし}ることができたよ。", vi: "Chân đau nhưng mình chạy được đến cuối." },
        ],
        question: "おとこの ひとは マラソンで どうでしたか。",
        options: ["とちゅうで やめた", "はしらなかった", "いちばんに なった", "さいごまで はしれた"],
        answerIndex: 3,
        explanation: "Chạy được đến cuối.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn muốn nhờ bạn đánh thức lúc 7 giờ. Bạn nói gì?",
        lines: [],
        options: ["7じに おこして くれない？", "7じに おきて あげようか。", "7じに おこして あげない？"],
        answerIndex: 0,
        explanation: "起こす là đánh thức người khác.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn đến công ty khách hàng và muốn báo tên, xin gặp ông Mori. Bạn nói gì?",
        lines: [],
        options: ["もりさんに おあいに なりますか。", "もりさまに おめにかかりたいのですが。", "もりさんが あいに きますか。"],
        answerIndex: 1,
        explanation: "Khiêm nhường ngữ của 会う: お目にかかる.",
      },
      {
        id: "q6",
        type: "response",
        lines: [
          { speaker: "女", ja: "この{番組|ばんぐみ}、{見|み}たことある？", vi: "Xem chương trình này chưa?" },
        ],
        options: ["うん、みるつもりだ。", "ううん、みせてあげた。", "いや、いちどもないよ。"],
        answerIndex: 2,
        explanation: "Hỏi kinh nghiệm.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "もう{遅|おそ}いから、{送|おく}っていきますよ。", vi: "Muộn rồi, để tôi đưa về." },
        ],
        options: ["すみません、たすかります。", "いいえ、おくってあげます。", "はい、おくりました。"],
        answerIndex: 0,
        explanation: "Nhận sự giúp đỡ.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "テストの{結果|けっか}、どうだった？", vi: "Kết quả thi thế nào?" },
        ],
        options: ["これからうけたよ。", "おもったよりよかったよ。", "うん、テストにしよう。"],
        answerIndex: 1,
        explanation: "「思ったより」: hơn mình nghĩ.",
      },
    ],
  },
};

export default lesson;