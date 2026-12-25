import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "12",
  level: "N4",
  category: "listening",
  lessonNumber: 12,
  title: "Luyện nghe 12: Thủ tục và điện thoại",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "ごみは{何曜日|なんようび}に{出|だ}せばいいですか。このびんを{捨|す}てたいんですが。", vi: "Rác bỏ vào thứ mấy? Tôi muốn vứt mấy cái chai này." },
          { speaker: "男", ja: "びんは{水曜日|すいようび}です。{出|だ}す{前|まえ}に、{中|なか}を{洗|あら}ってください。", vi: "Chai thì thứ Tư. Trước khi bỏ, hãy rửa bên trong." },
        ],
        question: "おんなの ひとは はじめに なにを しますか。",
        options: ["びんを すてる", "びんを あらう", "びんを わる", "びんを かう"],
        answerIndex: 1,
        explanation: "Rửa trước khi bỏ.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "男", ja: "{引|ひ}っ{越|こ}しは{大変|たいへん}でしたか。", vi: "Chuyển nhà vất vả không?" },
          { speaker: "女", ja: "{荷物|にもつ}は{少|すく}なかったんですが、{手続|てつづ}きが{多|おお}くて{大変|たいへん}でした。", vi: "Đồ thì ít, nhưng thủ tục nhiều nên mệt." },
        ],
        question: "なにが たいへんでしたか。",
        options: ["にもつが おおかった こと", "へやが せまかった こと", "てつづきが おおかった こと", "おかねが かかった こと"],
        answerIndex: 2,
        explanation: "Thủ tục nhiều.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{田中|たなか}さんは{来|き}ていますか。", vi: "Anh Tanaka đến chưa?" },
          { speaker: "男", ja: "かばんがあるから、もう{来|き}ているはずですよ。{食堂|しょくどう}じゃないでしょうか。", vi: "Có cặp ở đây nên chắc đến rồi. Có lẽ ở nhà ăn." },
        ],
        question: "たなかさんは どこに いると おもわれますか。",
        options: ["いえ", "でんしゃの なか", "かいぎしつ", "しょくどう"],
        answerIndex: 3,
        explanation: "「食堂じゃないでしょうか」.",
      },
      {
        id: "q4",
        type: "task",
        lines: [
          { speaker: "男", ja: "{先輩|せんぱい}、{電話|でんわ}がありました。{山本|やまもと}さまからです。", vi: "Anh chị ơi, có điện thoại từ ngài Yamamoto." },
          { speaker: "女", ja: "ありがとう。あとでかけるから、{電話番号|でんわばんごう}を{机|つくえ}の{上|うえ}に{置|お}いておいて。", vi: "Cảm ơn. Lát chị gọi, em để số điện thoại trên bàn nhé." },
        ],
        question: "おとこの ひとは なにを しますか。",
        options: ["でんわばんごうを つくえに おく", "やまもとさんに でんわする", "せんぱいを よびに いく", "メールを おくる"],
        answerIndex: 0,
        explanation: "Để số trên bàn; người gọi lại là tiền bối.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn xin phép dùng máy tính của đồng nghiệp. Bạn nói gì?",
        lines: [],
        options: ["パソコンを つかわせて あげようか。", "パソコンを つかわせて もらえる？", "パソコンを つかって ほしい？"],
        answerIndex: 1,
        explanation: "「使わせてもらえる？」: cho mình dùng được không.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Khách đang xem thực đơn, bạn là nhân viên muốn hỏi khách đã chọn món chưa. Bạn nói gì?",
        lines: [],
        options: ["ごちゅうもんを いたしますか。", "ちゅうもんしては いけませんか。", "ごちゅうもんは おきまりですか。"],
        answerIndex: 2,
        explanation: "Câu nhân viên nhà hàng hay dùng.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "{熱|ねつ}があるんだったら、{帰|かえ}ったら？", vi: "Nếu sốt thì về đi?" },
        ],
        options: ["うん、そうさせてもらうよ。", "ううん、かえってきたところ。", "うん、ねつをあげるよ。"],
        answerIndex: 0,
        explanation: "Nhận lời khuyên.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "{日本語|にほんご}で{電話|でんわ}するのは、まだ{緊張|きんちょう}します。", vi: "Gọi điện bằng tiếng Nhật vẫn còn hồi hộp." },
        ],
        options: ["じゃ、でんわしてくれてありがとう。", "だんだんなれますよ。", "いいえ、きんちょうしてください。"],
        answerIndex: 1,
        explanation: "Động viên: dần sẽ quen.",
      },
    ],
  },
};

export default lesson;