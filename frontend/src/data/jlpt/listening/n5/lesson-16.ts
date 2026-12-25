import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "16",
  level: "N5",
  category: "listening",
  lessonNumber: 16,
  title: "Luyện nghe 15: Nấu ăn",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "カレーを{作|つく}りましょう。まず、{手|て}を{洗|あら}ってください。それから{野菜|やさい}を{切|き}ります。", vi: "Mình nấu cà ri nhé. Trước tiên rửa tay. Sau đó cắt rau." },
          { speaker: "男", ja: "はい。", vi: "Vâng." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["やさいを きる", "てを あらう", "にくを やく", "おさらを だす"],
        answerIndex: 1,
        explanation: "「まず、手を洗ってください」.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "男", ja: "{砂糖|さとう}を{入|い}れますか。", vi: "Cho đường vào không?" },
          { speaker: "女", ja: "いいえ、{砂糖|さとう}じゃなくて、{塩|しお}を{少|すこ}し{入|い}れてください。", vi: "Không, không phải đường, cho một ít muối vào." },
        ],
        question: "なにを いれますか。",
        options: ["さとう", "しょうゆ", "しお", "みず"],
        answerIndex: 2,
        explanation: "「砂糖じゃなくて、塩」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{卵|たまご}はいくつありますか。", vi: "Có mấy quả trứng?" },
          { speaker: "男", ja: "{五|いつ}つありましたが、{朝|あさ}{二|ふた}つ{食|た}べました。", vi: "Có 5 quả, nhưng sáng nay anh ăn 2 quả rồi." },
        ],
        question: "たまごは いま いくつ ありますか。",
        options: ["ふたつ", "いつつ", "ななつ", "みっつ"],
        answerIndex: 3,
        explanation: "5 trừ 2 còn 3 quả.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "{料理|りょうり}は{上手|じょうず}ですか。", vi: "Bạn nấu ăn giỏi không?" },
          { speaker: "女", ja: "いいえ、{上手|じょうず}じゃありません。でも、{好|す}きです。", vi: "Không giỏi. Nhưng mình thích." },
        ],
        question: "おんなの ひとは りょうりが どうですか。",
        options: ["すきですが、じょうずじゃない", "じょうずですが、すきじゃない", "じょうずで、すき", "すきじゃないし、じょうずじゃない"],
        answerIndex: 0,
        explanation: "Không giỏi nhưng thích.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn hỏi xin công thức: hỏi bạn mình món này làm thế nào. Bạn nói gì?",
        lines: [],
        options: ["これは だれが たべますか。", "これは どうやって つくりますか。", "これは いつ たべましたか。"],
        answerIndex: 1,
        explanation: "「どうやって」 hỏi cách làm.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn đã no, người ta mời ăn thêm. Bạn nói gì?",
        lines: [],
        options: ["おなかが すきました。", "いただきます。", "もう けっこうです。"],
        answerIndex: 2,
        explanation: "「もうけっこうです」: tôi đủ rồi.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "{味|あじ}はどうですか。", vi: "Vị thế nào?" },
        ],
        options: ["ちょっとからいです。", "ちょっとたかいです。", "ちょっととおいです。"],
        answerIndex: 0,
        explanation: "Hỏi về vị: 辛い là cay.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "{手伝|てつだ}いましょうか。", vi: "Để anh giúp nhé?" },
        ],
        options: ["いいえ、てつだいました。", "ええ、おねがいします。", "はい、どういたしまして。"],
        answerIndex: 1,
        explanation: "Nhận lời giúp: 「ええ、お願いします」.",
      },
    ],
  },
};

export default lesson;