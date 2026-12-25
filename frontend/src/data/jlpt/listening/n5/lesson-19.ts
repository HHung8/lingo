import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "19",
  level: "N5",
  category: "listening",
  lessonNumber: 19,
  title: "Luyện nghe 18: Đề ôn tổng hợp 3",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{机|つくえ}を{四|よっ}つ{並|なら}べてください。", vi: "Xếp giúp chị 4 cái bàn." },
          { speaker: "男", ja: "はい。いすも{並|なら}べますか。", vi: "Vâng. Xếp cả ghế nữa ạ?" },
          { speaker: "女", ja: "いすはわたしがします。", vi: "Ghế để chị làm." },
        ],
        question: "おとこの ひとは なにを しますか。",
        options: ["いすを ならべる", "つくえを ならべる", "つくえと いすを ならべる", "いすを かたづける"],
        answerIndex: 1,
        explanation: "Người nam xếp bàn, ghế do người nữ làm.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "{駅|えき}で{切符|きっぷ}を{買|か}いましょうか。", vi: "Mình mua vé ở ga nhé?" },
          { speaker: "女", ja: "{切符|きっぷ}はもう{買|か}いました。それより、お{弁当|べんとう}を{買|か}ってきてください。", vi: "Vé mua rồi. Anh đi mua cơm hộp đi." },
        ],
        question: "おとこの ひとは これから なにを かいますか。",
        options: ["きっぷ", "のみもの", "おべんとう", "しんぶん"],
        answerIndex: 2,
        explanation: "Vé đã mua, giờ mua cơm hộp.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{授業|じゅぎょう}は{何時|なんじ}に{終|お}わりますか。", vi: "Mấy giờ tan học?" },
          { speaker: "男", ja: "いつもは4{時|じ}ですが、きょうは3{時|じ}に{終|お}わります。", vi: "Thường là 4 giờ, nhưng hôm nay 3 giờ tan." },
        ],
        question: "きょうの じゅぎょうは なんじに おわりますか。",
        options: ["4じ", "2じ", "5じ", "3じ"],
        answerIndex: 3,
        explanation: "Hôm nay tan lúc 3 giờ.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "{旅行|りょこう}は{何日|なんにち}からですか。{三日|みっか}ですか。", vi: "Du lịch bắt đầu từ ngày mấy? Ngày 3 à?" },
          { speaker: "女", ja: "いいえ、{六日|むいか}からです。", vi: "Không, từ ngày 6." },
        ],
        question: "りょこうは なんにちからですか。",
        options: ["むいか", "みっか", "ようか", "いつか"],
        answerIndex: 0,
        explanation: "「六日（むいか）から」. Phân biệt với みっか.",
      },
      {
        id: "q5",
        type: "point",
        lines: [
          { speaker: "女", ja: "このパンとジュースでいくらですか。", vi: "Bánh mì và nước ép này hết bao nhiêu?" },
          { speaker: "男", ja: "パンは150{円|えん}、ジュースは100{円|えん}です。", vi: "Bánh mì 150 yên, nước ép 100 yên." },
        ],
        question: "ぜんぶで いくらですか。",
        options: ["150えん", "250えん", "100えん", "350えん"],
        answerIndex: 1,
        explanation: "150 + 100 = 250 yên.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn đến văn phòng vào buổi sáng và gặp đồng nghiệp. Bạn chào thế nào?",
        lines: [],
        options: ["おはようございます。", "おやすみなさい。", "さようなら。"],
        answerIndex: 0,
        explanation: "Chào buổi sáng.",
      },
      {
        id: "q7",
        type: "utterance",
        situation: "Bạn là nhân viên cửa hàng, khách vừa bước vào. Bạn nói gì?",
        lines: [],
        options: ["おじゃまします。", "いらっしゃいませ。", "いってらっしゃい。"],
        answerIndex: 1,
        explanation: "Chào khách: 「いらっしゃいませ」.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "どれがあなたの かさですか。", vi: "Cái ô nào của bạn?" },
        ],
        options: ["はい、そうです。", "かさはべんりです。", "あのあかいのです。"],
        answerIndex: 2,
        explanation: "どれ hỏi cái nào.",
      },
      {
        id: "q9",
        type: "response",
        lines: [
          { speaker: "男", ja: "もう{昼|ひる}ご{飯|はん}を{食|た}べましたか。", vi: "Bạn ăn trưa chưa?" },
        ],
        options: ["いいえ、まだです。", "はい、たべたいです。", "いいえ、たべます。ごちそうさま。"],
        answerIndex: 0,
        explanation: "Chưa ăn: 「いいえ、まだです」.",
      },
      {
        id: "q10",
        type: "response",
        lines: [
          { speaker: "女", ja: "すみません、{塩|しお}を{取|と}ってください。", vi: "Lấy giúp mình lọ muối." },
        ],
        options: ["いいえ、しおじゃありません。", "はい、どうぞ。", "はい、いただきます。"],
        answerIndex: 1,
        explanation: "Đưa đồ: 「はい、どうぞ」.",
      },
    ],
  },
};

export default lesson;