import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "21",
  level: "N4",
  category: "listening",
  lessonNumber: 21,
  title: "Luyện nghe 21: Cuộc sống quanh ta",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{熱|あつ}いうちに{食|た}べてね。あ、その{前|まえ}に{子|こ}どもたちを{呼|よ}んできて。", vi: "Ăn lúc còn nóng nhé. À, trước đó gọi bọn trẻ giúp." },
          { speaker: "男", ja: "わかった。", vi: "Ừ." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["ごはんを たべる", "こどもたちを よぶ", "りょうりを あたためる", "テーブルを ふく"],
        answerIndex: 1,
        explanation: "Gọi bọn trẻ trước.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "男", ja: "{留学|りゅうがく}して、いちばんよかったことは{何|なん}ですか。", vi: "Điều tốt nhất khi du học là gì?" },
          { speaker: "女", ja: "{言葉|ことば}も{上手|じょうず}になりましたが、いろいろな{国|くに}の{友|とも}だちができたことです。", vi: "Tiếng cũng khá lên, nhưng nhất là kết được bạn nhiều nước." },
        ],
        question: "いちばん よかった ことは なんですか。",
        options: ["ことばが じょうずに なった こと", "りょこうが できた こと", "いろいろな くにの ともだちが できた こと", "しごとが みつかった こと"],
        answerIndex: 2,
        explanation: "Kết bạn nhiều nước.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{今朝|けさ}の{地震|じしん}、{気|き}がつきましたか。", vi: "Sáng nay động đất, bạn biết không?" },
          { speaker: "男", ja: "いいえ、ぐっすり{寝|ね}ていて、ニュースで{知|し}りました。", vi: "Không, mình ngủ say, xem tin mới biết." },
        ],
        question: "おとこの ひとは じしんを どうやって しりましたか。",
        options: ["ゆれて、おきた", "ともだちから きいた", "でんわが あった", "ニュースで しった"],
        answerIndex: 3,
        explanation: "Biết qua tin tức.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn muốn rủ bạn thân đi xem pháo hoa. Bạn nói gì?",
        lines: [],
        options: ["はなび、みに いかない？", "はなび、みに いったの？", "はなび、みに いっては だめ？"],
        answerIndex: 0,
        explanation: "Rủ thân mật: 「行かない？」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn không hiểu một từ trong cuộc họp và muốn hỏi nghĩa. Bạn nói gì?",
        lines: [],
        options: ["その ことばを いっても いいですか。", "その ことばは どういう いみでしょうか。", "その ことばを しって いますよ。"],
        answerIndex: 1,
        explanation: "Hỏi nghĩa: 「どういう意味」.",
      },
      {
        id: "q6",
        type: "response",
        lines: [
          { speaker: "女", ja: "どうぞお{上|あ}がりください。", vi: "Mời anh vào nhà." },
        ],
        options: ["はい、あげます。", "いいえ、おりてください。", "おじゃまします。"],
        answerIndex: 2,
        explanation: "Vào nhà: 「おじゃまします」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "{明日|あした}は{早|はや}いから、もう{寝|ね}るね。", vi: "Mai dậy sớm nên mình ngủ đây." },
        ],
        options: ["うん、おやすみ。", "うん、おはよう。", "いってらっしゃい、いま。"],
        answerIndex: 0,
        explanation: "Chúc ngủ ngon.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "{手伝|てつだ}ってもらったのに、お{礼|れい}も{言|い}わなくて……。", vi: "Được giúp mà mình chưa cảm ơn..." },
        ],
        options: ["いいえ、てつだってください。", "そんなこと、きにしないで。", "はい、おれいをあげます。"],
        answerIndex: 1,
        explanation: "「気にしないで」: đừng bận tâm.",
      },
    ],
  },
};

export default lesson;