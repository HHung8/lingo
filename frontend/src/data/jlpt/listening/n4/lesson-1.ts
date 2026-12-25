import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "1",
  level: "N4",
  category: "listening",
  lessonNumber: 1,
  title: "Luyện nghe 1: Công việc và chuẩn bị",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{午後|ごご}の{会議|かいぎ}の{準備|じゅんび}はどうですか。", vi: "Việc chuẩn bị họp buổi chiều thế nào rồi?" },
          { speaker: "男", ja: "{資料|しりょう}はコピーしておきました。これから{飲|の}み{物|もの}を{買|か}いに{行|い}こうと{思|おも}っています。", vi: "Tài liệu em photo sẵn rồi. Giờ em định đi mua đồ uống." },
          { speaker: "女", ja: "{飲|の}み{物|もの}は{佐藤|さとう}さんに{頼|たの}んであります。それより、いすが{足|た}りないので、{隣|となり}の{部屋|へや}から{持|も}ってきてください。", vi: "Đồ uống chị đã nhờ Sato rồi. Đang thiếu ghế, em mang từ phòng bên sang đi." },
        ],
        question: "おとこの ひとは これから なにを しますか。",
        options: ["しりょうを コピーする", "のみものを かいに いく", "いすを はこぶ", "さとうさんに たのむ"],
        answerIndex: 2,
        explanation: "Tài liệu đã photo, đồ uống đã nhờ người khác, nên người nam đi mang ghế.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "{旅行|りょこう}の{前|まえ}に、{何|なに}をしておけばいいですか。", vi: "Trước chuyến đi mình cần làm sẵn gì?" },
          { speaker: "女", ja: "ホテルはもう{予約|よやく}してあるから、{電車|でんしゃ}の{時間|じかん}を{調|しら}べておいて。", vi: "Khách sạn đặt sẵn rồi, anh tra giờ tàu đi." },
        ],
        question: "おとこの ひとは なにを しますか。",
        options: ["でんしゃの じかんを しらべる", "ホテルを よやくする", "きっぷを はらいもどす", "にもつを おくる"],
        answerIndex: 0,
        explanation: "「予約してある」 là đã đặt; 「調べておいて」 là tra sẵn.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "どうして{遅|おく}れたんですか。{寝坊|ねぼう}したんですか。", vi: "Sao bạn đến muộn? Ngủ quên à?" },
          { speaker: "男", ja: "いいえ。{家|いえ}は{早|はや}く{出|で}たんですが、{事故|じこ}で{電車|でんしゃ}が{止|と}まってしまったんです。", vi: "Không. Mình ra khỏi nhà sớm nhưng tàu dừng vì tai nạn." },
        ],
        question: "おとこの ひとは どうして おくれましたか。",
        options: ["ねぼうしたから", "でんしゃが とまったから", "いえを でるのが おそかったから", "みちを まちがえたから"],
        answerIndex: 1,
        explanation: "Lý do sau 「事故で電車が止まって」.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "その{時計|とけい}、{買|か}ったんですか。", vi: "Đồng hồ đó bạn mua à?" },
          { speaker: "女", ja: "いいえ、{就職|しゅうしょく}のお{祝|いわ}いに、{祖父|そふ}がくれたんです。", vi: "Không, ông tặng mình mừng đi làm." },
        ],
        question: "とけいは だれが くれましたか。",
        options: ["ちち", "あに", "かいしゃの ひと", "そふ"],
        answerIndex: 3,
        explanation: "「祖父がくれた」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn nhờ thầy giáo xem giúp bài văn. Bạn nói gì?",
        lines: [],
        options: ["さくぶんを みて いただけませんか。", "さくぶんを みて さしあげましょうか。", "さくぶんを はいけんしても いいですか。"],
        answerIndex: 0,
        explanation: "Nhờ lịch sự: 「～ていただけませんか」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn bị sốt và muốn xin về sớm. Bạn nói gì với cấp trên?",
        lines: [],
        options: ["かえって いただきたいですか。", "はやく かえらせて いただけませんか。", "はやく かえった ほうが いいですよ。"],
        answerIndex: 1,
        explanation: "Xin được làm: 「～させていただけませんか」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "この{本|ほん}、{借|か}りてもいい？", vi: "Mình mượn cuốn này được không?" },
        ],
        options: ["うん、かりたよ。", "ううん、かしてくれた。", "いいよ。らいしゅうかえしてね。"],
        answerIndex: 2,
        explanation: "Đồng ý cho mượn.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "{山田|やまだ}さんは{来週|らいしゅう}{引|ひ}っ{越|こ}すそうですよ。", vi: "Nghe nói tuần sau Yamada chuyển nhà đấy." },
        ],
        options: ["えっ、そうなんですか。", "ええ、ひっこしてください。", "いいえ、どういたしまして。"],
        answerIndex: 0,
        explanation: "「そうです」 truyền đạt tin nghe được; đáp bằng sự ngạc nhiên.",
      },
    ],
  },
};

export default lesson;