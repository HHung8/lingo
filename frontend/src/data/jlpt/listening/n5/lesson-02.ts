import { JlptContentLesson } from "../../../../types";


const lesson: JlptContentLesson = {
  id: "2",
  level: "N5",
  category: "listening",
  lessonNumber: 2,
  title: "Luyện nghe: 4 dạng câu hỏi",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "母", ja: "たろう、スーパーで{牛乳|ぎゅうにゅう}を{買|か}ってきて。", vi: "Tarou, ra siêu thị mua sữa về nhé." },
          { speaker: "太郎", ja: "はい。たまごも{買|か}いますか。", vi: "Vâng. Có mua trứng không ạ?" },
          { speaker: "母", ja: "たまごは{昨日|きのう}{買|か}ったから、いりません。パンを{買|か}ってください。", vi: "Trứng hôm qua mua rồi nên không cần. Hãy mua bánh mì." },
          { speaker: "太郎", ja: "わかりました。", vi: "Con hiểu rồi." },
        ],
        question: "たろうさんは スーパーで なにを かいますか。",
        options: ["ぎゅうにゅうと たまご", "ぎゅうにゅうと パン", "たまごと パン", "パンだけ"],
        answerIndex: 1,
        explanation: "Mẹ bảo mua sữa và bánh mì, trứng đã mua hôm qua nên không cần.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "女", ja: "あした、なんじに あいますか。", vi: "Ngày mai mình gặp lúc mấy giờ?" },
          { speaker: "男", ja: "ええと、10{時|じ}は どうですか。", vi: "Ừm, 10 giờ thì sao?" },
          { speaker: "女", ja: "10{時|じ}は ちょっと…。11{時|じ}に しませんか。", vi: "10 giờ thì hơi... Hay là 11 giờ nhé?" },
          { speaker: "男", ja: "はい、11{時|じ}に{駅|えき}で あいましょう。", vi: "Vâng, 11 giờ gặp ở ga nhé." },
        ],
        question: "ふたりは あした なんじに あいますか。",
        options: ["10じ", "11じ", "12じ"],
        answerIndex: 1,
        explanation: "Người nữ từ chối 10 giờ và đề nghị 11 giờ, người nam đồng ý.",
      },
      {
        id: "q3",
        type: "utterance",
        situation: "Bạn muốn mượn bút của người ngồi bên cạnh. Bạn nói gì?",
        lines: [],
        options: ["ペンを かしてください。", "ペンを かりました。", "ペンを かえします。"],
        answerIndex: 0,
        explanation: "「かしてください」 là câu nhờ cho mượn.",
      },
      {
        id: "q4",
        type: "response",
        lines: [{ speaker: "男", ja: "すみません、おくれました。", vi: "Xin lỗi, tôi đến muộn." }],
        options: ["だいじょうぶですよ。", "どうぞ おさきに。", "いただきます。"],
        answerIndex: 0,
        explanation: "Người kia xin lỗi vì đến muộn, đáp lại tự nhiên là 「だいじょうぶですよ」.",
      },
    ],
  },
};

export default lesson;