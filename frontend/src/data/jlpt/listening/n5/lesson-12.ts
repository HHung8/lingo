import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "12",
  level: "N5",
  category: "listening",
  lessonNumber: 12,
  title: "Luyện nghe 11: Du lịch và khách sạn",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "ホテルに{着|つ}きましたね。すぐご{飯|はん}を{食|た}べますか。", vi: "Đến khách sạn rồi. Ăn cơm luôn không?" },
          { speaker: "男", ja: "その{前|まえ}に、シャワーを{浴|あ}びたいです。", vi: "Trước đó mình muốn tắm đã." },
          { speaker: "女", ja: "じゃ、そうしてください。", vi: "Vậy bạn cứ tắm đi." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["ごはんを たべる", "シャワーを あびる", "さんぽする", "ねる"],
        answerIndex: 1,
        explanation: "「その前に、シャワーを浴びたいです」.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "男", ja: "{朝|あさ}ご{飯|はん}は{何時|なんじ}から{何時|なんじ}までですか。", vi: "Bữa sáng từ mấy giờ đến mấy giờ?" },
          { speaker: "女", ja: "7{時|じ}から9{時半|じはん}までです。", vi: "Từ 7 giờ đến 9 rưỡi." },
        ],
        question: "あさごはんは なんじまでですか。",
        options: ["7じ", "9じ", "9じはん", "10じ"],
        answerIndex: 2,
        explanation: "「9時半まで」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{京都|きょうと}まで{何|なに}で{行|い}きましたか。{新幹線|しんかんせん}ですか。", vi: "Bạn đi Kyoto bằng gì? Shinkansen à?" },
          { speaker: "男", ja: "{新幹線|しんかんせん}は{高|たか}いですから、バスで{行|い}きました。", vi: "Shinkansen đắt nên mình đi xe buýt." },
        ],
        question: "おとこの ひとは なにで きょうとへ いきましたか。",
        options: ["しんかんせん", "ひこうき", "くるま", "バス"],
        answerIndex: 3,
        explanation: "Vì Shinkansen đắt nên đi xe buýt.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "{旅行|りょこう}はどうでしたか。", vi: "Chuyến du lịch thế nào?" },
          { speaker: "女", ja: "{食|た}べ{物|もの}はおいしかったです。でも、{人|ひと}が{多|おお}くて{大変|たいへん}でした。", vi: "Đồ ăn ngon. Nhưng đông người nên mệt." },
        ],
        question: "なにが たいへんでしたか。",
        options: ["ひとが おおかったこと", "たべものが まずかったこと", "ホテルが とおかったこと", "てんきが わるかったこと"],
        answerIndex: 0,
        explanation: "「人が多くて大変でした」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Ở khách sạn, bạn muốn gửi hành lý. Bạn nói gì?",
        lines: [],
        options: ["この にもつを もちましょうか。", "この にもつを あずけても いいですか。", "この にもつは だれのですか。"],
        answerIndex: 1,
        explanation: "あずける là gửi đồ; xin phép dùng 「～てもいいですか」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn muốn nhờ người khác chụp ảnh giúp mình. Bạn nói gì?",
        lines: [],
        options: ["しゃしんを とりましょうか。", "しゃしんを とっても いいですか。", "すみません、しゃしんを とって ください。"],
        answerIndex: 2,
        explanation: "Nhờ người khác làm: 「～てください」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "{日本|にほん}は{初|はじ}めてですか。", vi: "Đây là lần đầu bạn đến Nhật à?" },
        ],
        options: ["いいえ、2かいめです。", "はい、はじめまして。", "いいえ、にほんじゃありません。"],
        answerIndex: 0,
        explanation: "Hỏi lần đầu hay không, đáp bằng số lần.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "お{疲|つか}れですか。{少|すこ}し{休|やす}みましょうか。", vi: "Bạn mệt à? Mình nghỉ chút nhé?" },
        ],
        options: ["いいえ、やすみでした。", "ええ、そうしましょう。", "はい、つかれませんか。"],
        answerIndex: 1,
        explanation: "Đồng ý đề nghị: 「ええ、そうしましょう」.",
      },
    ],
  },
};

export default lesson;