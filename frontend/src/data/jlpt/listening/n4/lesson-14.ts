import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "14",
  level: "N4",
  category: "listening",
  lessonNumber: 14,
  title: "Luyện nghe 14: Đề ôn tổng hợp 2",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "男", ja: "{部屋|へや}を{借|か}りるには、{何|なに}が{必要|ひつよう}ですか。", vi: "Thuê phòng cần gì ạ?" },
          { speaker: "女", ja: "いろいろありますが、きょうはまず、この{紙|かみ}に{希望|きぼう}を{書|か}いてください。それから{部屋|へや}を{見|み}に{行|い}きましょう。", vi: "Nhiều thứ, nhưng hôm nay trước tiên ghi mong muốn vào giấy này. Rồi đi xem phòng." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["へやを みに いく", "きぼうを かく", "おかねを はらう", "にもつを はこぶ"],
        answerIndex: 1,
        explanation: "「まず希望を書いて」.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "女", ja: "{山|やま}{登|のぼ}りはどうでしたか。", vi: "Leo núi thế nào?" },
          { speaker: "男", ja: "{雨|あめ}で{途中|とちゅう}までしか{登|のぼ}れませんでした。", vi: "Vì mưa nên chỉ leo được giữa đường." },
        ],
        question: "おとこの ひとは どうでしたか。",
        options: ["うえまで のぼれた", "やまへ いかなかった", "とちゅうまでしか のぼれなかった", "みちに まよった"],
        answerIndex: 2,
        explanation: "「途中までしか登れませんでした」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "{最近|さいきん}、{料理|りょうり}をしていますか。", vi: "Dạo này có nấu ăn không?" },
          { speaker: "女", ja: "{忙|いそが}しくて、{外|そと}で{食|た}べてばかりです。", vi: "Bận quá, toàn ăn ngoài." },
        ],
        question: "おんなの ひとは さいきん どうして いますか。",
        options: ["まいにち りょうりを している", "あまり たべて いない", "りょうりを ならって いる", "そとで たべて ばかり いる"],
        answerIndex: 3,
        explanation: "「食べてばかり」: toàn ăn ngoài.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn muốn hỏi thầy giáo khi nào thầy rảnh để hỏi bài. Bạn nói gì?",
        lines: [],
        options: ["せんせい、いつ おじかんが ありますか。", "せんせい、なんじに おきますか。", "せんせい、じかんを さしあげますか。"],
        answerIndex: 0,
        explanation: "Hỏi thời gian rảnh.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn làm đổ cà phê lên bàn của đồng nghiệp. Bạn nói gì?",
        lines: [],
        options: ["こぼれて よかったです。", "すみません、すぐ ふきます。", "どうぞ、こぼして ください。"],
        answerIndex: 1,
        explanation: "Xin lỗi và lau ngay.",
      },
      {
        id: "q6",
        type: "response",
        lines: [
          { speaker: "女", ja: "{荷物|にもつ}、{重|おも}そうですね。{持|も}ちましょうか。", vi: "Đồ trông nặng nhỉ. Để tôi xách nhé?" },
        ],
        options: ["いいえ、おもくてください。", "はい、もちましょう。", "すみません、おねがいします。"],
        answerIndex: 2,
        explanation: "Nhận giúp đỡ.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "あした、{晴|は}れるといいですね。", vi: "Mong ngày mai nắng nhỉ." },
        ],
        options: ["ほんとうにそうですね。", "はい、はれました。", "いいえ、よくないですね、きのうは。"],
        answerIndex: 0,
        explanation: "Đồng tình với mong muốn.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "レポート、{出|だ}し{忘|わす}れないでね。", vi: "Đừng quên nộp báo cáo nhé." },
        ],
        options: ["うん、わすれてしまった。", "うん、きをつける。", "ううん、ださなくてありがとう。"],
        answerIndex: 1,
        explanation: "Nhận lời nhắc.",
      },
    ],
  },
};

export default lesson;