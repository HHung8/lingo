import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "3",
  level: "N4",
  category: "listening",
  lessonNumber: 3,
  title: "Luyện nghe 3: Kế hoạch và sinh hoạt",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "ごみを{出|だ}しておいてくれた？", vi: "Anh đổ rác giúp em chưa?" },
          { speaker: "男", ja: "うん、{出|だ}したよ。{洗濯|せんたく}もしようか。", vi: "Rồi. Anh giặt đồ luôn nhé?" },
          { speaker: "女", ja: "{洗濯|せんたく}は{夜|よる}するから、{牛乳|ぎゅうにゅう}を{買|か}ってきてくれない？", vi: "Giặt để tối em làm, anh đi mua sữa được không?" },
        ],
        question: "おとこの ひとは これから なにを しますか。",
        options: ["ごみを だす", "せんたくを する", "ぎゅうにゅうを かいに いく", "そうじを する"],
        answerIndex: 2,
        explanation: "Rác đã đổ, giặt để tối, nên đi mua sữa.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "パーティーの{店|みせ}は{予約|よやく}しましたか。", vi: "Đặt quán cho buổi tiệc chưa?" },
          { speaker: "女", ja: "まだです。{何人|なんにん}{来|く}るかわからないので、まずみんなに{聞|き}いてみます。", vi: "Chưa. Chưa biết mấy người đến nên mình hỏi mọi người trước đã." },
        ],
        question: "おんなの ひとは はじめに なにを しますか。",
        options: ["みせを よやくする", "みんなに くるか どうか きく", "りょうりを ちゅうもんする", "みせへ いって みる"],
        answerIndex: 1,
        explanation: "「まずみんなに聞いてみます」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "テニス、まだ{続|つづ}けていますか。", vi: "Bạn còn chơi tennis không?" },
          { speaker: "男", ja: "いいえ。けがをしてから、{水泳|すいえい}をするようになりました。", vi: "Không. Từ khi bị chấn thương mình chuyển sang bơi." },
        ],
        question: "おとこの ひとは いま なにを して いますか。",
        options: ["すいえい", "テニス", "ジョギング", "なにも して いない"],
        answerIndex: 0,
        explanation: "「水泳をするようになりました」.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "{図書館|としょかん}の{本|ほん}はいつまでに{返|かえ}さなければなりませんか。", vi: "Sách thư viện phải trả trước khi nào?" },
          { speaker: "女", ja: "{普通|ふつう}は{二週間|にしゅうかん}ですが、{新|あたら}しい{本|ほん}は{一週間|いっしゅうかん}です。", vi: "Thường là 2 tuần, sách mới thì 1 tuần." },
        ],
        question: "あたらしい ほんは いつまで かりられますか。",
        options: ["みっか", "にしゅうかん", "いっかげつ", "いっしゅうかん"],
        answerIndex: 3,
        explanation: "Sách mới: 1 tuần.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Khách đến công ty, bạn mời khách ngồi. Bạn nói gì?",
        lines: [],
        options: ["こちらに おかけ ください。", "こちらに すわらせて ください。", "こちらに すわっても いいですか。"],
        answerIndex: 0,
        explanation: "Kính ngữ mời ngồi: 「おかけください」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn muốn hỏi bạn mình đã từng đến Kyoto chưa. Bạn hỏi thế nào?",
        lines: [],
        options: ["きょうとへ いく つもり？", "きょうとへ いった ことが ある？", "きょうとへ いった ほうが いい？"],
        answerIndex: 1,
        explanation: "Kinh nghiệm: 「～たことがある」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "{駅|えき}に{着|つ}いたら、{電話|でんわ}してね。", vi: "Đến ga thì gọi mình nhé." },
        ],
        options: ["うん、でんわしてくれてありがとう。", "ううん、まだつかなかった。", "わかった。そうするよ。"],
        answerIndex: 2,
        explanation: "Nhận lời nhờ.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "この{漢字|かんじ}、{読|よ}める？", vi: "Chữ Hán này đọc được không?" },
        ],
        options: ["いや、よめないなあ。", "うん、よませてください。", "ううん、よんでもいいよ。"],
        answerIndex: 0,
        explanation: "Hỏi khả năng, đáp bằng thể khả năng.",
      },
    ],
  },
};

export default lesson;