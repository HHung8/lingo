import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "9",
  level: "N4",
  category: "listening",
  lessonNumber: 9,
  title: "Luyện nghe 9: Đời sống ở Nhật",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "ベランダの{窓|まど}、{開|あ}いたままだよ。{雨|あめ}が{降|ふ}りそうだから{閉|し}めて。", vi: "Cửa sổ ban công còn mở. Trời sắp mưa, anh đóng lại đi." },
          { speaker: "男", ja: "わかった。{洗濯物|せんたくもの}も{入|い}れようか。", vi: "Ừ. Anh lấy đồ phơi vào luôn nhé?" },
          { speaker: "女", ja: "それはもう{入|い}れたから、いいよ。", vi: "Cái đó em lấy vào rồi, không cần." },
        ],
        question: "おとこの ひとは これから なにを しますか。",
        options: ["せんたくものを いれる", "まどを しめる", "せんたくを する", "かさを もって いく"],
        answerIndex: 1,
        explanation: "Đồ đã lấy vào, chỉ cần đóng cửa sổ.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "{日本|にほん}の{会社|かいしゃ}の{面接|めんせつ}を{受|う}けるんです。", vi: "Em sắp phỏng vấn công ty Nhật." },
          { speaker: "女", ja: "{服|ふく}を{買|か}う{前|まえ}に、まず{会社|かいしゃ}のことを{調|しら}べておいたほうがいいですよ。", vi: "Trước khi mua quần áo, nên tìm hiểu công ty trước." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["ふくを かう", "めんせつを うける", "かいしゃの ことを しらべる", "しゃしんを とる"],
        answerIndex: 2,
        explanation: "Tìm hiểu công ty trước.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "どうして{日本語|にほんご}を{勉強|べんきょう}しているんですか。", vi: "Sao bạn học tiếng Nhật?" },
          { speaker: "男", ja: "{最初|さいしょ}はアニメが{好|す}きだったからですが、{今|いま}は{日本|にほん}で{働|はたら}きたいと{思|おも}っています。", vi: "Ban đầu vì thích anime, giờ thì muốn làm việc ở Nhật." },
        ],
        question: "おとこの ひとが いま べんきょうして いる りゆうは なんですか。",
        options: ["アニメが すきだから", "にほんを りょこうしたいから", "だいがくに はいりたいから", "にほんで はたらきたいから"],
        answerIndex: 3,
        explanation: "Câu hỏi về lý do hiện tại.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "この{薬|くすり}はいつ{飲|の}むんですか。", vi: "Thuốc này uống khi nào?" },
          { speaker: "女", ja: "{熱|ねつ}が{出|で}たときだけ{飲|の}んでください。", vi: "Chỉ uống khi bị sốt." },
        ],
        question: "くすりは いつ のみますか。",
        options: ["ねつが でた とき", "まいあさ", "ねる まえ", "ごはんの あと"],
        answerIndex: 0,
        explanation: "「熱が出たときだけ」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn xin phép về sớm để đi đón con. Bạn nói gì?",
        lines: [],
        options: ["はやく かえって くださいませんか。", "はやく かえっても よろしいでしょうか。", "はやく かえらなければ いけませんよ。"],
        answerIndex: 1,
        explanation: "Xin phép lịch sự: 「～てもよろしいでしょうか」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn được thầy giáo giúp viết thư giới thiệu. Bạn cảm ơn thế nào?",
        lines: [],
        options: ["かいて あげて、ありがとうございました。", "かかせて、ありがとうございました。", "かいて くださって、ありがとうございました。"],
        answerIndex: 2,
        explanation: "Người trên làm cho mình: 「～てくださって」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "{顔色|かおいろ}が{悪|わる}いけど、どうしたの？", vi: "Trông sắc mặt kém quá, sao thế?" },
        ],
        options: ["ゆうべ、あまりねられなかったんだ。", "うん、とてもげんきそうだね。", "かおをあらったところだよ。"],
        answerIndex: 0,
        explanation: "Giải thích lý do mệt.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "そろそろ{出|で}かけないと。", vi: "Sắp phải đi rồi." },
        ],
        options: ["いいえ、でませんでした。", "そうだね、いそごう。", "うん、おかえり。"],
        answerIndex: 1,
        explanation: "「そろそろ出かけないと」: phải đi thôi.",
      },
    ],
  },
};

export default lesson;