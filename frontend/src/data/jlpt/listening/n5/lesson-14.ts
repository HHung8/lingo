import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "14",
  level: "N5",
  category: "listening",
  lessonNumber: 14,
  title: "Luyện nghe 13: Đồ thất lạc và thời tiết",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "男", ja: "すみません、かばんを{忘|わす}れました。", vi: "Xin lỗi, tôi để quên cặp." },
          { speaker: "女", ja: "どんなかばんですか。まず、この{紙|かみ}に{電話番号|でんわばんごう}を{書|か}いてください。", vi: "Cặp thế nào ạ? Trước hết anh ghi số điện thoại vào giấy này." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["かばんを さがしに いく", "でんわを かける", "でんわばんごうを かく", "うちへ かえる"],
        answerIndex: 2,
        explanation: "「まず、電話番号を書いてください」.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "女", ja: "どんなかばんですか。", vi: "Cặp của anh thế nào?" },
          { speaker: "男", ja: "{黒|くろ}くて、{大|おお}きいかばんです。", vi: "Cặp to, màu đen." },
        ],
        question: "おとこの ひとの かばんは どれですか。",
        options: ["しろくて おおきい かばん", "くろくて ちいさい かばん", "しろくて ちいさい かばん", "くろくて おおきい かばん"],
        answerIndex: 3,
        explanation: "「黒くて、大きい」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "かぎはどこにありましたか。かばんの{中|なか}ですか。", vi: "Chìa khóa ở đâu vậy? Trong cặp à?" },
          { speaker: "女", ja: "いいえ、コートのポケットにありました。", vi: "Không, ở trong túi áo khoác." },
        ],
        question: "かぎは どこに ありましたか。",
        options: ["コートの ポケット", "かばんの なか", "つくえの うえ", "くるまの なか"],
        answerIndex: 0,
        explanation: "「コートのポケットにありました」.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "女", ja: "{一年|いちねん}でいつがいちばん{好|す}きですか。{夏|なつ}ですか。", vi: "Trong năm bạn thích mùa nào nhất? Mùa hè à?" },
          { speaker: "男", ja: "{夏|なつ}は{暑|あつ}いですから、あまり{好|す}きじゃありません。{秋|あき}がいちばん{好|す}きです。", vi: "Mùa hè nóng nên không thích lắm. Mình thích mùa thu nhất." },
        ],
        question: "おとこの ひとは いつが いちばん すきですか。",
        options: ["はる", "あき", "なつ", "ふゆ"],
        answerIndex: 1,
        explanation: "「秋がいちばん好きです」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn nhặt được chiếc ví và muốn hỏi người đi trước có phải của họ không. Bạn nói gì?",
        lines: [],
        options: ["これは あなたの さいふですか。", "これは どこの さいふですか。", "さいふを ください。"],
        answerIndex: 0,
        explanation: "Hỏi xác nhận chủ sở hữu.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Trời nóng, bạn muốn hỏi bạn mình có muốn mở cửa sổ không, để bạn mở giúp. Bạn nói gì?",
        lines: [],
        options: ["まどを あけて ください。", "まどを あけましょうか。", "まどが あいて いましたか。"],
        answerIndex: 1,
        explanation: "「～ましょうか」 dùng để đề nghị làm giúp.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "きょうは{寒|さむ}いですね。", vi: "Hôm nay lạnh nhỉ." },
        ],
        options: ["いいえ、つめたいみずです。", "はい、あついですね。", "ええ、ほんとうにさむいですね。"],
        answerIndex: 2,
        explanation: "Đồng tình với nhận xét về thời tiết.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "かさを{持|も}っていますか。", vi: "Bạn có mang ô không?" },
        ],
        options: ["はい、もっています。", "はい、まっています。", "いいえ、ありがとう。"],
        answerIndex: 0,
        explanation: "Phân biệt 持っています (đang mang) và 待っています (đang đợi).",
      },
    ],
  },
};

export default lesson;