import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "6",
  level: "N4",
  category: "listening",
  lessonNumber: 6,
  title: "Luyện nghe 6: Thay đổi trong cuộc sống",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "この{花|はな}、{枯|か}れそうですね。", vi: "Hoa này sắp héo rồi." },
          { speaker: "男", ja: "{水|みず}は{朝|あさ}やりました。{日|ひ}が{強|つよ}すぎるのかもしれません。", vi: "Sáng em tưới rồi. Có lẽ nắng gắt quá." },
          { speaker: "女", ja: "じゃ、{部屋|へや}の{中|なか}に{入|い}れてください。", vi: "Vậy em mang vào trong phòng đi." },
        ],
        question: "おとこの ひとは これから なにを しますか。",
        options: ["はなに みずを やる", "はなを へやに いれる", "はなを すてる", "はなを かいに いく"],
        answerIndex: 1,
        explanation: "Đã tưới, giờ mang hoa vào phòng.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "{来週|らいしゅう}の{発表|はっぴょう}の{準備|じゅんび}、{何|なに}からすればいいでしょうか。", vi: "Chuẩn bị thuyết trình tuần sau nên bắt đầu từ đâu ạ?" },
          { speaker: "女", ja: "{資料|しりょう}を{作|つく}る{前|まえ}に、まずテーマを{決|き}めたほうがいいですよ。", vi: "Trước khi làm tài liệu, nên chọn đề tài trước." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["しりょうを つくる", "はっぴょうの れんしゅうを する", "テーマを きめる", "しりょうを くばる"],
        answerIndex: 2,
        explanation: "「まずテーマを決めたほうがいい」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "お{子|こ}さん、{大|おお}きくなりましたね。", vi: "Con anh lớn quá nhỉ." },
          { speaker: "男", ja: "ええ。{先月|せんげつ}から{一人|ひとり}で{歩|ある}けるようになりました。", vi: "Vâng. Từ tháng trước cháu tự đi được rồi." },
        ],
        question: "こどもは せんげつから なにが できるように なりましたか。",
        options: ["ひとりで たべること", "はなすこと", "およぐこと", "ひとりで あるくこと"],
        answerIndex: 3,
        explanation: "「一人で歩けるようになりました」.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "{新|あたら}しい{仕事|しごと}はどうですか。", vi: "Công việc mới thế nào?" },
          { speaker: "女", ja: "{給料|きゅうりょう}は{前|まえ}と{同|おな}じですが、{残業|ざんぎょう}が{少|すく}なくなったので、うれしいです。", vi: "Lương như cũ nhưng ít tăng ca hơn nên mình vui." },
        ],
        question: "おんなの ひとは なにが うれしいですか。",
        options: ["ざんぎょうが すくなくなった こと", "きゅうりょうが ふえた こと", "かいしゃが ちかくなった こと", "やすみが ながくなった こと"],
        answerIndex: 0,
        explanation: "Ít tăng ca; lương không đổi.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn mượn ô của đàn anh. Bạn nói gì?",
        lines: [],
        options: ["かさを おかししましょうか。", "かさを かして いただけませんか。", "かさを かりて くださいませんか。"],
        answerIndex: 1,
        explanation: "Nhờ cho mượn: 「貸していただけませんか」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn định mở cửa sổ trên xe buýt, hỏi người bên cạnh. Bạn nói gì?",
        lines: [],
        options: ["まどを あけて あげました。", "まどを あけて ありますか。", "まどを あけても いいですか。"],
        answerIndex: 2,
        explanation: "Xin phép: 「～てもいいですか」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "{日本|にほん}の{生活|せいかつ}には{慣|な}れましたか。", vi: "Bạn quen với cuộc sống ở Nhật chưa?" },
        ],
        options: ["ええ、だいぶなれました。", "ええ、なれてください。", "いいえ、なれてもいいです。"],
        answerIndex: 0,
        explanation: "Trả lời mức độ đã quen.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "もしよかったら、これ{使|つか}ってください。", vi: "Nếu được thì bạn dùng cái này." },
        ],
        options: ["いいえ、つかってあげます。", "え、いいんですか。ありがとうございます。", "はい、よくなかったです。"],
        answerIndex: 1,
        explanation: "Nhận đồ lịch sự.",
      },
    ],
  },
};

export default lesson;