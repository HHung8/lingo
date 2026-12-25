import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "7",
  level: "N4",
  category: "listening",
  lessonNumber: 7,
  title: "Luyện nghe 7: Ra ngoài và giao tiếp",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{明日|あした}の{見学|けんがく}ですが、{何|なに}か{持|も}っていくものはありますか。", vi: "Buổi tham quan ngày mai có cần mang gì không ạ?" },
          { speaker: "男", ja: "お{弁当|べんとう}は{会社|かいしゃ}が{用意|ようい}してくれます。ノートは{忘|わす}れないようにしてください。", vi: "Cơm hộp công ty chuẩn bị. Nhớ đừng quên sổ ghi chép." },
        ],
        question: "おんなの ひとは なにを もって いきますか。",
        options: ["おべんとう", "ノート", "カメラ", "のみもの"],
        answerIndex: 1,
        explanation: "Cơm hộp đã được chuẩn bị, cần mang sổ.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "この{荷物|にもつ}、すぐ{運|はこ}びましょうか。", vi: "Em chuyển số hàng này ngay nhé?" },
          { speaker: "女", ja: "{運|はこ}ぶ{前|まえ}に、{数|かず}を{調|しら}べておいてください。", vi: "Trước khi chuyển, kiểm số lượng trước đã." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["にもつを はこぶ", "にもつを あける", "にもつの かずを しらべる", "でんわを かける"],
        answerIndex: 2,
        explanation: "「運ぶ前に、数を調べて」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{昨日|きのう}のパーティー、どうして{来|こ}なかったの？", vi: "Sao hôm qua không đến tiệc?" },
          { speaker: "男", ja: "{行|い}くつもりだったんだけど、{急|きゅう}に{子|こ}どもが{熱|ねつ}を{出|だ}してね。", vi: "Mình định đi, nhưng con đột nhiên bị sốt." },
        ],
        question: "おとこの ひとは どうして パーティーに いきませんでしたか。",
        options: ["しごとが あったから", "じぶんが びょうきに なったから", "パーティーを わすれて いたから", "こどもが ねつを だしたから"],
        answerIndex: 3,
        explanation: "Con bị sốt, không phải bản thân.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "この{町|まち}は{昔|むかし}と{比|くら}べて、どう{変|か}わりましたか。", vi: "Thị trấn này thay đổi thế nào so với xưa?" },
          { speaker: "女", ja: "{店|みせ}は{増|ふ}えましたが、{緑|みどり}が{少|すく}なくなりました。", vi: "Cửa hàng nhiều lên nhưng cây xanh ít đi." },
        ],
        question: "この まちは どう なりましたか。",
        options: ["みせが ふえて、みどりが へった", "みせが へって、みどりが ふえた", "みせも みどりも ふえた", "みせも みどりも へった"],
        answerIndex: 0,
        explanation: "Cửa hàng tăng, cây xanh giảm.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn hỏi nhân viên nhà ga cách đi đến bảo tàng. Bạn nói gì?",
        lines: [],
        options: ["びじゅつかんへ いったことが ありますか。", "びじゅつかんへは どう いけば いいですか。", "びじゅつかんへ いかなくても いいですか。"],
        answerIndex: 1,
        explanation: "Hỏi đường: 「どう行けばいいですか」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn đến thăm người ốm ở bệnh viện, lúc ra về bạn nói gì?",
        lines: [],
        options: ["おまちして います。", "おかげさまで。", "どうぞ おだいじに。"],
        answerIndex: 2,
        explanation: "Chúc mau khỏe.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "この{料理|りょうり}、{自分|じぶん}で{作|つく}ったんですか。", vi: "Món này bạn tự nấu à?" },
        ],
        options: ["ええ、ははにおしえてもらったんです。", "ええ、ははにおしえてあげたんです。", "いいえ、つくってください。"],
        answerIndex: 0,
        explanation: "Được mẹ dạy: 「教えてもらった」.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "{会議|かいぎ}は3{時|じ}からだったよね？", vi: "Họp từ 3 giờ đúng không?" },
        ],
        options: ["うん、3じだったらかえって。", "ううん、2じにかわったよ。", "うん、かいぎをしてもいい。"],
        answerIndex: 1,
        explanation: "Xác nhận hoặc đính chính giờ họp.",
      },
    ],
  },
};

export default lesson;