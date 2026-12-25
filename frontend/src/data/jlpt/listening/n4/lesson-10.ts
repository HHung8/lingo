import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "10",
  level: "N4",
  category: "listening",
  lessonNumber: 10,
  title: "Luyện nghe 10: Chuẩn bị và trải nghiệm",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "ホテルの{予約|よやく}はしてくれた？", vi: "Anh đặt khách sạn chưa?" },
          { speaker: "男", ja: "うん、したよ。あとは{新幹線|しんかんせん}の{切符|きっぷ}だね。", vi: "Đặt rồi. Còn lại là vé Shinkansen." },
          { speaker: "女", ja: "{切符|きっぷ}はわたしが{買|か}うから、{地図|ちず}を{印刷|いんさつ}しておいて。", vi: "Vé để em mua, anh in bản đồ sẵn đi." },
        ],
        question: "おとこの ひとは これから なにを しますか。",
        options: ["ホテルを よやくする", "ちずを いんさつする", "きっぷを かう", "ちずを かう"],
        answerIndex: 1,
        explanation: "Khách sạn đã đặt, vé do người nữ mua.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "男", ja: "その{傘|かさ}、{新|あたら}しいですね。", vi: "Ô mới nhỉ." },
          { speaker: "女", ja: "いいえ、{友|とも}だちに{借|か}りたんです。{自分|じぶん}のは{電車|でんしゃ}に{忘|わす}れてしまって。", vi: "Không, mình mượn bạn. Ô của mình để quên trên tàu." },
        ],
        question: "おんなの ひとの かさは どうなりましたか。",
        options: ["ともだちに かした", "こわれて しまった", "でんしゃに わすれた", "いえに おいて きた"],
        answerIndex: 2,
        explanation: "「電車に忘れてしまって」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{料理教室|りょうりきょうしつ}はどうですか。", vi: "Lớp nấu ăn thế nào?" },
          { speaker: "男", ja: "{楽|たの}しいです。{前|まえ}は{何|なに}も{作|つく}れませんでしたが、{今|いま}はてんぷらも{作|つく}れるようになりました。", vi: "Vui lắm. Trước đây mình không nấu được gì, giờ làm được cả tempura." },
        ],
        question: "おとこの ひとは いま どうですか。",
        options: ["なにも つくれない", "てんぷらが きらいに なった", "りょうりを おしえて いる", "てんぷらが つくれるように なった"],
        answerIndex: 3,
        explanation: "Đã làm được tempura.",
      },
      {
        id: "q4",
        type: "task",
        lines: [
          { speaker: "男", ja: "{明日|あした}の{会議|かいぎ}、{部屋|へや}は{予約|よやく}してありますか。", vi: "Phòng họp ngày mai đặt chưa ạ?" },
          { speaker: "女", ja: "ええ。でも{人数|にんずう}が{増|ふ}えたので、もっと{大|おお}きい{部屋|へや}に{変|か}えてもらえますか。", vi: "Rồi. Nhưng số người tăng, em đổi sang phòng lớn hơn được không?" },
        ],
        question: "おとこの ひとは なにを しますか。",
        options: ["へやを かえる", "にんずうを しらべる", "しりょうを つくる", "いすを ならべる"],
        answerIndex: 0,
        explanation: "Đổi sang phòng lớn hơn.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn nhờ người bên cạnh trông hành lý một lát. Bạn nói gì?",
        lines: [],
        options: ["この にもつを みて あげましょうか。", "この にもつを ちょっと みていて もらえませんか。", "この にもつを みても いいですか。"],
        answerIndex: 1,
        explanation: "「見ていてもらえませんか」: nhờ trông giúp.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn gặp lại thầy giáo cũ sau nhiều năm. Bạn nói gì?",
        lines: [],
        options: ["はじめまして。", "いって まいります。", "ごぶさたして おります。"],
        answerIndex: 2,
        explanation: "Lâu không gặp (lịch sự).",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "パーティー、{来|こ}られそう？", vi: "Bạn có vẻ đến dự tiệc được không?" },
        ],
        options: ["うん、いけるとおもう。", "うん、いったほうがよかった。", "ううん、きてもいいよ。"],
        answerIndex: 0,
        explanation: "Trả lời khả năng đến.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "コピー{機|き}、また{壊|こわ}れたみたいですよ。", vi: "Hình như máy photo lại hỏng." },
        ],
        options: ["よかったですね。", "えっ、こまりましたね。", "ええ、こわしてください。"],
        answerIndex: 1,
        explanation: "「困りましたね」: phiền thật.",
      },
    ],
  },
};

export default lesson;