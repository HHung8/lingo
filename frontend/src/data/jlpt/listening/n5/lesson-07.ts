import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "7",
  level: "N5",
  category: "listening",
  lessonNumber: 7,
  title: "Luyện nghe 6: Gia đình và nhà cửa",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "ちょっと{手伝|てつだ}ってください。", vi: "Giúp em một chút với." },
          { speaker: "男", ja: "いいですよ。お{皿|さら}を{洗|あら}いましょうか。", vi: "Được thôi. Anh rửa bát nhé?" },
          { speaker: "女", ja: "お{皿|さら}はもう{洗|あら}いました。{花|はな}に{水|みず}をあげてください。", vi: "Bát em rửa rồi. Anh tưới hoa giúp em." },
          { speaker: "男", ja: "ごみは？", vi: "Còn rác?" },
          { speaker: "女", ja: "ごみはあしたの{朝|あさ}{出|だ}します。", vi: "Rác thì sáng mai mới đem đổ." },
        ],
        question: "おとこの ひとは これから なにを しますか。",
        options: ["おさらを あらう", "はなに みずを あげる", "ごみを だす", "せんたくを する"],
        answerIndex: 1,
        explanation: "Bát đã rửa, rác để sáng mai, nên bây giờ tưới hoa.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "この{本|ほん}は{机|つくえ}の{上|うえ}に{置|お}きますか。", vi: "Cuốn sách này để trên bàn à?" },
          { speaker: "女", ja: "いいえ、{机|つくえ}の{上|うえ}にはパソコンを{置|お}きますから、{本棚|ほんだな}に{入|い}れてください。", vi: "Không, trên bàn để máy tính, nên anh cất vào giá sách nhé." },
          { speaker: "男", ja: "はい、わかりました。", vi: "Vâng, anh hiểu rồi." },
        ],
        question: "おとこの ひとは ほんを どこに おきますか。",
        options: ["つくえの うえ", "いすの した", "ほんだなの なか", "ベッドの よこ"],
        answerIndex: 2,
        explanation: "「本棚に入れてください」: cất vào giá sách.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "ご{家族|かぞく}は5{人|にん}ですか。", vi: "Gia đình bạn có 5 người à?" },
          { speaker: "女", ja: "いいえ。{父|ちち}と{母|はは}と{兄|あに}と{妹|いもうと}{二人|ふたり}と、わたしです。", vi: "Không. Có bố, mẹ, anh trai, hai em gái và mình." },
          { speaker: "男", ja: "じゃ、6{人|にん}ですね。", vi: "Vậy là 6 người nhỉ." },
        ],
        question: "おんなの ひとの かぞくは なんにんですか。",
        options: ["6にん", "4にん", "5にん", "7にん"],
        answerIndex: 0,
        explanation: "Bố, mẹ, anh, 2 em gái và bản thân: 6 người.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "この{写真|しゃしん}の{人|ひと}は、お{姉|ねえ}さんですか。", vi: "Người trong ảnh này là chị bạn à?" },
          { speaker: "女", ja: "いいえ、{母|はは}です。", vi: "Không, là mẹ mình." },
          { speaker: "男", ja: "えっ、お{母|かあ}さんですか。{若|わか}いですね。", vi: "Ồ, mẹ bạn à. Trẻ quá." },
        ],
        question: "しゃしんの ひとは だれですか。",
        options: ["おんなの ひとの あね", "おんなの ひとの いもうと", "おんなの ひとの おば", "おんなの ひとの はは"],
        answerIndex: 3,
        explanation: "「いいえ、母です」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Người nhà đi làm về và nói 「ただいま」. Bạn đáp thế nào?",
        lines: [],
        options: ["いってきます。", "おかえりなさい。", "いってらっしゃい。"],
        answerIndex: 1,
        explanation: "Đáp lại 「ただいま」 là 「おかえりなさい」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn đến nhà bạn bè chơi. Khi bước vào nhà, bạn nói gì?",
        lines: [],
        options: ["いってらっしゃい。", "しつれいしました。", "おじゃまします。"],
        answerIndex: 2,
        explanation: "Vào nhà người khác nói 「おじゃまします」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "ご{兄弟|きょうだい}はいますか。", vi: "Bạn có anh chị em không?" },
        ],
        options: ["はい、おとうとがひとりいます。", "はい、きょうだいがあります。", "いいえ、ひとりください。"],
        answerIndex: 0,
        explanation: "Người thì dùng 「います」, không dùng 「あります」.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "お{茶|ちゃ}をどうぞ。", vi: "Mời bạn dùng trà." },
        ],
        options: ["どういたしまして。", "ごめんください。", "ありがとうございます。"],
        answerIndex: 2,
        explanation: "Được mời trà thì cảm ơn.",
      },
    ],
  },
};

export default lesson;