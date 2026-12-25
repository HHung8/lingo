import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "15",
  level: "N5",
  category: "listening",
  lessonNumber: 15,
  title: "Luyện nghe 14: Khu phố và đường đi",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "男", ja: "{銀行|ぎんこう}へ{行|い}きたいです。", vi: "Tôi muốn đến ngân hàng." },
          { speaker: "女", ja: "あの{橋|はし}を{渡|わた}って、すぐ{左|ひだり}に{曲|ま}がってください。", vi: "Anh qua cây cầu kia rồi rẽ trái ngay." },
        ],
        question: "おとこの ひとは はしを わたって、どうしますか。",
        options: ["みぎに まがる", "ひだりに まがる", "まっすぐ いく", "はしを もどる"],
        answerIndex: 1,
        explanation: "「橋を渡って、すぐ左に曲がって」.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "女", ja: "{郵便局|ゆうびんきょく}はどこですか。", vi: "Bưu điện ở đâu ạ?" },
          { speaker: "男", ja: "{本屋|ほんや}と{花屋|はなや}の{間|あいだ}にあります。", vi: "Ở giữa hiệu sách và tiệm hoa." },
        ],
        question: "ゆうびんきょくは どこに ありますか。",
        options: ["ほんやの うしろ", "はなやの まえ", "ほんやと はなやの あいだ", "はなやの うえ"],
        answerIndex: 2,
        explanation: "「間」 nghĩa là ở giữa.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "{駅|えき}まで{遠|とお}いですか。", vi: "Đến ga có xa không?" },
          { speaker: "女", ja: "{歩|ある}いて15{分|ふん}です。{自転車|じてんしゃ}なら5{分|ふん}です。", vi: "Đi bộ 15 phút. Đi xe đạp thì 5 phút." },
        ],
        question: "えきまで あるいて なんぷん かかりますか。",
        options: ["5ふん", "10ぷん", "50ぷん", "15ふん"],
        answerIndex: 3,
        explanation: "Đi bộ 15 phút; 5 phút là đi xe đạp.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "女", ja: "この{町|まち}はどうですか。", vi: "Khu phố này thế nào?" },
          { speaker: "男", ja: "{静|しず}かですが、ちょっと{不便|ふべん}です。", vi: "Yên tĩnh nhưng hơi bất tiện." },
        ],
        question: "この まちは どんな まちですか。",
        options: ["しずかですが、ふべんな まち", "にぎやかで、べんりな まち", "しずかで、べんりな まち", "にぎやかですが、ふべんな まち"],
        answerIndex: 0,
        explanation: "「静かですが、ちょっと不便です」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn hỏi gần đây có cửa hàng tiện lợi không. Bạn nói gì?",
        lines: [],
        options: ["コンビニへ いきましたか。", "この ちかくに コンビニは ありますか。", "コンビニは いくらですか。"],
        answerIndex: 1,
        explanation: "Hỏi sự tồn tại dùng 「ありますか」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn đang đi taxi và muốn dừng ở đây. Bạn nói gì với tài xế?",
        lines: [],
        options: ["ここに とまりましたか。", "ここで まちましょうか。", "ここで とめて ください。"],
        answerIndex: 2,
        explanation: "「とめてください」: xin dừng xe.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "{道|みち}がわかりますか。", vi: "Bạn biết đường không?" },
        ],
        options: ["いいえ、よくわかりません。", "はい、みちがあります。", "いいえ、わけません。"],
        answerIndex: 0,
        explanation: "Phủ định của わかります là わかりません.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "いっしょに{駅|えき}まで{行|い}きましょうか。", vi: "Để tôi đi cùng bạn đến ga nhé?" },
        ],
        options: ["いいえ、きませんでした。", "ありがとうございます。おねがいします。", "はい、いきました。"],
        answerIndex: 1,
        explanation: "Nhận sự giúp đỡ: cảm ơn và nhờ.",
      },
    ],
  },
};

export default lesson;