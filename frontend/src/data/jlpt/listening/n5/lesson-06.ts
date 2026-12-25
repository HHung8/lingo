import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "6",
  level: "N5",
  category: "listening",
  lessonNumber: 6,
  title: "Luyện nghe 5: Đi lại, giờ giấc, thời tiết",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "男", ja: "じゃ、{出|で}かけましょう。まどは{閉|し}めましたか。", vi: "Mình đi thôi. Em đóng cửa sổ chưa?" },
          { speaker: "女", ja: "はい、{閉|し}めました。", vi: "Rồi ạ." },
          { speaker: "男", ja: "{電気|でんき}は？", vi: "Còn điện?" },
          { speaker: "女", ja: "あ、まだです。すぐ{消|け}します。", vi: "À, chưa. Em tắt ngay." },
          { speaker: "男", ja: "かさはわたしが{持|も}っていきます。", vi: "Ô thì để anh mang." },
        ],
        question: "おんなの ひとは これから なにを しますか。",
        options: ["まどを しめる", "でんきを けす", "かさを もつ", "かさを かう"],
        answerIndex: 1,
        explanation: "Cửa sổ đã đóng, ô do người nam mang, nên người nữ đi tắt điện.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "すみません、{大学|だいがく}へ{行|い}きたいです。5{番|ばん}のバスですか。", vi: "Xin lỗi, tôi muốn đến trường đại học. Đi xe buýt số 5 phải không?" },
          { speaker: "女", ja: "5{番|ばん}も{行|い}きますが、3{番|ばん}のほうが{早|はや}いですよ。", vi: "Xe số 5 cũng đến, nhưng xe số 3 nhanh hơn đấy." },
          { speaker: "男", ja: "じゃ、そうします。ありがとうございます。", vi: "Vậy tôi đi theo cách đó. Cảm ơn chị." },
        ],
        question: "おとこの ひとは なんばんの バスに のりますか。",
        options: ["5ばん", "1ばん", "3ばん", "8ばん"],
        answerIndex: 2,
        explanation: "「3番のほうが早い」 và người nam đồng ý: 「そうします」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "あした10{時半|じはん}に{駅|えき}で{会|あ}いませんか。", vi: "Mai 10 rưỡi gặp nhau ở ga nhé?" },
          { speaker: "男", ja: "{映画|えいが}は11{時|じ}からですね。{人|ひと}が{多|おお}いですから、10{時|じ}にしましょう。", vi: "Phim chiếu lúc 11 giờ. Vì đông người nên hẹn 10 giờ đi." },
          { speaker: "女", ja: "ええ、いいですよ。", vi: "Ừ, được." },
        ],
        question: "ふたりは なんじに あいますか。",
        options: ["9じはん", "10じはん", "11じ", "10じ"],
        answerIndex: 3,
        explanation: "Đề xuất 10 rưỡi được đổi thành 10 giờ. 11 giờ là giờ chiếu phim.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "女", ja: "あしたの{天気|てんき}はどうですか。", vi: "Thời tiết ngày mai thế nào?" },
          { speaker: "男", ja: "{午前|ごぜん}は{晴|は}れですが、{午後|ごご}は{雨|あめ}です。{夜|よる}は{雪|ゆき}ですよ。", vi: "Buổi sáng nắng, nhưng buổi chiều mưa. Tối thì có tuyết đấy." },
        ],
        question: "あしたの ごごの てんきは どうですか。",
        options: ["はれ", "くもり", "あめ", "ゆき"],
        answerIndex: 2,
        explanation: "Câu hỏi về buổi chiều (午後): trời mưa.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Buổi sáng, bạn ra khỏi nhà đi học. Bạn nói gì với mẹ?",
        lines: [],
        options: ["いってきます。", "いってらっしゃい。", "ただいま。"],
        answerIndex: 0,
        explanation: "Người đi nói 「いってきます」, người ở nhà đáp 「いってらっしゃい」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn muốn hỏi một người đi đường xem nhà ga ở đâu. Bạn nói gì?",
        lines: [],
        options: ["えきは ここです。どうぞ。", "えきへ いきましょうか。", "すみません、えきは どこですか。"],
        answerIndex: 2,
        explanation: "Mở đầu bằng 「すみません」 rồi hỏi 「～はどこですか」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "うちから{学校|がっこう}までどのぐらいかかりますか。", vi: "Từ nhà đến trường mất bao lâu?" },
        ],
        options: ["バスで いきます。", "20ぷんぐらいです。", "8じからです。"],
        answerIndex: 1,
        explanation: "「どのぐらいかかりますか」 hỏi khoảng thời gian.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "きょうはいい{天気|てんき}ですね。", vi: "Hôm nay trời đẹp nhỉ." },
        ],
        options: ["そうですね。あたたかいですね。", "はい、かさを かしましょうか。", "いいえ、まだ きません。"],
        answerIndex: 0,
        explanation: "Đồng tình bằng 「そうですね」.",
      },
    ],
  },
};

export default lesson;