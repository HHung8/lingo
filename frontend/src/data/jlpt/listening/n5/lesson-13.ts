import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "13",
  level: "N5",
  category: "listening",
  lessonNumber: 13,
  title: "Luyện nghe 12: Bưu điện và ngân hàng",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "男", ja: "この{荷物|にもつ}をアメリカに{送|おく}りたいです。", vi: "Tôi muốn gửi kiện hàng này đi Mỹ." },
          { speaker: "女", ja: "では、この{紙|かみ}に{名前|なまえ}と{住所|じゅうしょ}を{書|か}いてください。お{金|かね}はそのあとです。", vi: "Vậy anh ghi tên và địa chỉ vào tờ giấy này. Tiền thì trả sau." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["おかねを はらう", "かみに なまえと じゅうしょを かく", "きってを かう", "にもつを あける"],
        answerIndex: 1,
        explanation: "Ghi giấy trước, trả tiền sau.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "女", ja: "このはがきを{出|だ}してきてください。", vi: "Anh đi gửi tấm bưu thiếp này giúp em." },
          { speaker: "男", ja: "{切手|きって}は？", vi: "Còn tem?" },
          { speaker: "女", ja: "もうはってあります。ポストに{入|い}れてください。", vi: "Dán sẵn rồi. Anh bỏ vào hòm thư là được." },
        ],
        question: "おとこの ひとは なにを しますか。",
        options: ["きってを かう", "きってを はる", "はがきを ポストに いれる", "はがきを かく"],
        answerIndex: 2,
        explanation: "Tem đã dán, chỉ cần bỏ vào hòm thư.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "80{円|えん}の{切手|きって}を5{枚|まい}ください。", vi: "Cho tôi 5 con tem loại 80 yên." },
          { speaker: "女", ja: "はい。400{円|えん}です。", vi: "Vâng. Hết 400 yên." },
        ],
        question: "おとこの ひとは きってを なんまい かいますか。",
        options: ["3まい", "4まい", "8まい", "5まい"],
        answerIndex: 3,
        explanation: "「5枚ください」.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "女", ja: "{銀行|ぎんこう}は{何時|なんじ}までですか。", vi: "Ngân hàng mở đến mấy giờ?" },
          { speaker: "男", ja: "3{時|じ}までです。", vi: "Đến 3 giờ." },
          { speaker: "女", ja: "{今|いま}2{時半|じはん}ですね。{急|いそ}ぎましょう。", vi: "Giờ 2 rưỡi rồi. Mình nhanh lên." },
        ],
        question: "ぎんこうは なんじまでですか。",
        options: ["3じ", "2じ", "2じはん", "4じ"],
        answerIndex: 0,
        explanation: "Ngân hàng đến 3 giờ; 2 rưỡi là giờ hiện tại.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Ở bưu điện, bạn muốn mua tem. Bạn nói gì?",
        lines: [],
        options: ["きってを うりませんか。", "きってを ください。", "きってを どうぞ。"],
        answerIndex: 1,
        explanation: "Mua đồ dùng 「～をください」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn muốn mượn bút của nhân viên ngân hàng. Bạn nói gì?",
        lines: [],
        options: ["ペンを かしましょうか。", "ペンを かりましたか。", "ペンを かして ください。"],
        answerIndex: 2,
        explanation: "「貸してください」: cho tôi mượn.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "お{名前|なまえ}を{書|か}いてください。", vi: "Xin hãy ghi tên." },
        ],
        options: ["ここですか。", "いいえ、かきました。", "はい、どうもかきません。"],
        answerIndex: 0,
        explanation: "Hỏi lại chỗ cần ghi là phản hồi tự nhiên.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "これ、{何日|なんにち}ぐらいかかりますか。", vi: "Cái này mất khoảng mấy ngày?" },
        ],
        options: ["500えんです。", "いっしゅうかんぐらいです。", "げつようびでした。"],
        answerIndex: 1,
        explanation: "Hỏi thời gian bao lâu.",
      },
    ],
  },
};

export default lesson;