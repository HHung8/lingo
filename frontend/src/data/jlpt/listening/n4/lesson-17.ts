import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "17",
  level: "N4",
  category: "listening",
  lessonNumber: 17,
  title: "Luyện nghe 17: Công tác và đời sống",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "男", ja: "{来週|らいしゅう}の{出張|しゅっちょう}の{準備|じゅんび}、{手伝|てつだ}いましょうか。", vi: "Em giúp chuẩn bị chuyến công tác tuần sau nhé?" },
          { speaker: "女", ja: "じゃ、{新幹線|しんかんせん}の{時間|じかん}を{調|しら}べてくれる？ホテルは{自分|じぶん}で{予約|よやく}するから。", vi: "Vậy em tra giờ Shinkansen giúp. Khách sạn chị tự đặt." },
        ],
        question: "おとこの ひとは なにを しますか。",
        options: ["ホテルを よやくする", "しんかんせんの じかんを しらべる", "しゅっちょうに いく", "しりょうを コピーする"],
        answerIndex: 1,
        explanation: "Khách sạn người nữ tự đặt.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "女", ja: "{日本|にほん}の{夏|なつ}はどうですか。", vi: "Mùa hè Nhật thế nào?" },
          { speaker: "男", ja: "{国|くに}も{暑|あつ}いですが、{日本|にほん}は{蒸|む}し{暑|あつ}いので{大変|たいへん}です。", vi: "Nước mình cũng nóng, nhưng Nhật nóng ẩm nên khổ." },
        ],
        question: "おとこの ひとは どうして たいへんだと いって いますか。",
        options: ["くにより あめが おおいから", "エアコンが ないから", "むしあついから", "なつが ながいから"],
        answerIndex: 2,
        explanation: "Vì nóng ẩm.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "{鈴木|すずき}さん、うれしそうですね。", vi: "Suzuki trông vui thế." },
          { speaker: "女", ja: "ええ。なくしたと{思|おも}っていた{指輪|ゆびわ}が{見|み}つかったんです。", vi: "Vâng. Chiếc nhẫn tưởng mất đã tìm thấy." },
        ],
        question: "おんなの ひとは どうして うれしいですか。",
        options: ["ゆびわを もらったから", "ゆびわを かったから", "しけんに ごうかくしたから", "ゆびわが みつかったから"],
        answerIndex: 3,
        explanation: "Tìm lại được nhẫn.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn định ra ngoài ăn trưa và báo với đồng nghiệp. Bạn nói gì?",
        lines: [],
        options: ["ちょっと しょくじに いってきます。", "ちょっと しょくじに いってらっしゃい。", "ちょっと しょくじに いってください。"],
        answerIndex: 0,
        explanation: "Đi rồi quay lại: 「行ってきます」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn hỏi ý kiến đàn anh về bài viết của mình. Bạn nói gì?",
        lines: [],
        options: ["この ぶんを なおして あげましょうか。", "この ぶん、どう おもわれますか。", "この ぶんを よんだ ことが ありますよ。"],
        answerIndex: 1,
        explanation: "Hỏi ý kiến lịch sự.",
      },
      {
        id: "q6",
        type: "response",
        lines: [
          { speaker: "女", ja: "{明日|あした}の{会議|かいぎ}、{中止|ちゅうし}だって。", vi: "Nghe nói mai hủy họp." },
        ],
        options: ["じゃ、かいぎにいってきた。", "ええ、ちゅうししてください。", "え、どうしてだろう。"],
        answerIndex: 2,
        explanation: "Phản ứng với tin.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "{手伝|てつだ}うことがあれば、{言|い}ってください。", vi: "Có gì cần giúp cứ nói." },
        ],
        options: ["ありがとうございます。そのときはおねがいします。", "いいえ、てつだってあげます。", "はい、いってもらいました。"],
        answerIndex: 0,
        explanation: "Cảm ơn lời đề nghị.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "そんなに{無理|むり}をしないほうがいいよ。", vi: "Đừng cố quá." },
        ],
        options: ["うん、むりをしてほしい。", "ありがとう。すこしやすむよ。", "ううん、むりをしてくれた。"],
        answerIndex: 1,
        explanation: "Cảm ơn lời quan tâm.",
      },
    ],
  },
};

export default lesson;