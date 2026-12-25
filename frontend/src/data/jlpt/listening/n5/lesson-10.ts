import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "10",
  level: "N5",
  category: "listening",
  lessonNumber: 10,
  title: "Luyện nghe 9: Sinh nhật và tiệc",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "あしたは{山田|やまだ}さんの{誕生日|たんじょうび}ですね。わたしはケーキを{買|か}います。", vi: "Mai là sinh nhật Yamada nhỉ. Mình sẽ mua bánh." },
          { speaker: "男", ja: "ぼくは{花|はな}を{買|か}いましょうか。", vi: "Mình mua hoa nhé?" },
          { speaker: "女", ja: "{花|はな}はもうありますから、ジュースをお{願|ねが}いします。", vi: "Hoa có rồi, bạn mua giúp nước ép nhé." },
        ],
        question: "おとこの ひとは なにを かいますか。",
        options: ["ケーキ", "はな", "ジュース", "プレゼント"],
        answerIndex: 2,
        explanation: "Hoa đã có, người nam mua nước ép.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "パーティーの{前|まえ}に、いすを{並|なら}べましょうか。", vi: "Trước bữa tiệc, mình xếp ghế nhé?" },
          { speaker: "女", ja: "いすはあとでいいです。{先|さき}にテーブルをふいてください。", vi: "Ghế để sau cũng được. Lau bàn trước giúp mình." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["テーブルを ふく", "いすを ならべる", "おさらを だす", "へやを でる"],
        answerIndex: 0,
        explanation: "「先にテーブルをふいてください」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "お{誕生日|たんじょうび}はいつですか。", vi: "Sinh nhật bạn là khi nào?" },
          { speaker: "女", ja: "4{月|がつ}{8日|ようか}です。", vi: "Ngày 8 tháng 4." },
        ],
        question: "おんなの ひとの たんじょうびは いつですか。",
        options: ["4がつ よっか", "4がつ ようか", "8がつ よっか", "8がつ ようか"],
        answerIndex: 1,
        explanation: "Chú ý phân biệt ようか (ngày 8) và よっか (ngày 4).",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "女", ja: "すてきな{時計|とけい}ですね。{自分|じぶん}で{買|か}いましたか。", vi: "Đồng hồ đẹp quá. Bạn tự mua à?" },
          { speaker: "男", ja: "いいえ、{父|ちち}にもらいました。", vi: "Không, bố cho mình." },
        ],
        question: "とけいは だれに もらいましたか。",
        options: ["はは", "あに", "ともだち", "ちち"],
        answerIndex: 3,
        explanation: "「父にもらいました」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Hôm nay là sinh nhật bạn mình. Bạn chúc thế nào?",
        lines: [],
        options: ["おたんじょうび おめでとう。", "おやすみなさい。", "おかえりなさい。"],
        answerIndex: 0,
        explanation: "Chúc mừng dùng 「おめでとう」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn tặng quà cho bạn mình. Khi đưa quà, bạn nói gì?",
        lines: [],
        options: ["これ、ください。", "これ、どうぞ。", "これ、どうも。"],
        answerIndex: 1,
        explanation: "Đưa đồ cho người khác dùng 「どうぞ」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "パーティーに{来|き}ませんか。", vi: "Bạn đến dự tiệc nhé?" },
        ],
        options: ["いいえ、きませんでした。", "はい、そうでした。", "ええ、ぜひ。"],
        answerIndex: 2,
        explanation: "Nhận lời mời: 「ええ、ぜひ」.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "プレゼント、ありがとうございます。", vi: "Cảm ơn bạn vì món quà." },
        ],
        options: ["いいえ、どういたしまして。", "はい、いただきます。", "こちらこそ、はじめまして。"],
        answerIndex: 0,
        explanation: "Được cảm ơn thì đáp 「どういたしまして」.",
      },
    ],
  },
};

export default lesson;