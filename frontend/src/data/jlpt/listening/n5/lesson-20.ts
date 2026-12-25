import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "20",
  level: "N5",
  category: "listening",
  lessonNumber: 20,
  title: "Luyện nghe 19: Một ngày ở công ty",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{会議|かいぎ}の{資料|しりょう}はできましたか。", vi: "Tài liệu họp xong chưa?" },
          { speaker: "男", ja: "はい、できました。コピーしましょうか。", vi: "Rồi ạ. Em photo nhé?" },
          { speaker: "女", ja: "コピーの{前|まえ}に、{一度|いちど}{見|み}せてください。", vi: "Trước khi photo, cho chị xem qua đã." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["しりょうを コピーする", "しりょうを みせる", "しりょうを つくる", "かいぎを する"],
        answerIndex: 1,
        explanation: "「コピーの前に、一度見せてください」.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "{昼|ひる}ご{飯|はん}を{買|か}いに{行|い}きますが、{何|なに}か{要|い}りますか。", vi: "Em đi mua cơm trưa, chị cần gì không?" },
          { speaker: "女", ja: "お{弁当|べんとう}はありますから、お{茶|ちゃ}をお{願|ねが}いします。", vi: "Chị có cơm hộp rồi, mua giúp chị trà." },
        ],
        question: "おとこの ひとは おんなの ひとに なにを かいますか。",
        options: ["おべんとう", "パン", "おちゃ", "コーヒー"],
        answerIndex: 2,
        explanation: "Đã có cơm hộp nên mua trà.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{会議|かいぎ}は{何階|なんがい}ですか。", vi: "Họp ở tầng mấy?" },
          { speaker: "男", ja: "いつもは2{階|かい}ですが、きょうは5{階|かい}です。", vi: "Thường ở tầng 2, nhưng hôm nay tầng 5." },
        ],
        question: "きょうの かいぎは なんがいですか。",
        options: ["にかい", "さんがい", "よんかい", "ごかい"],
        answerIndex: 3,
        explanation: "Hôm nay họp ở tầng 5.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "{佐藤|さとう}さんはどの{人|ひと}ですか。", vi: "Chị Sato là người nào?" },
          { speaker: "女", ja: "あの{眼鏡|めがね}をかけている{人|ひと}です。", vi: "Là người đang đeo kính kia." },
        ],
        question: "さとうさんは どの ひとですか。",
        options: ["めがねを かけている ひと", "ぼうしを かぶっている ひと", "でんわを している ひと", "コーヒーを のんでいる ひと"],
        answerIndex: 0,
        explanation: "「眼鏡をかけている人」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn gặp khách hàng lần đầu tiên. Bạn nói gì?",
        lines: [],
        options: ["おひさしぶりです。", "はじめまして。", "いってきます。"],
        answerIndex: 1,
        explanation: "Gặp lần đầu: 「はじめまして」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn muốn xin về sớm vì không khỏe. Bạn nói gì với cấp trên?",
        lines: [],
        options: ["かえって ください。", "かえりましょうか。", "かえっても いいですか。"],
        answerIndex: 2,
        explanation: "Xin phép: 「～てもいいですか」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "この{漢字|かんじ}の{読|よ}み{方|かた}を{教|おし}えてください。", vi: "Chỉ em cách đọc chữ Hán này." },
        ],
        options: ["いいですよ。", "はい、おしえてください。", "いいえ、よみました。"],
        answerIndex: 0,
        explanation: "Đồng ý giúp: 「いいですよ」.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "じゃ、お{先|さき}に{失礼|しつれい}します。", vi: "Vậy tôi xin phép về trước." },
        ],
        options: ["いらっしゃいませ。", "おつかれさまでした。", "ただいま。"],
        answerIndex: 1,
        explanation: "Chào đồng nghiệp ra về: 「お疲れさまでした」.",
      },
    ],
  },
};

export default lesson;