import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "11",
  level: "N4",
  category: "listening",
  lessonNumber: 11,
  title: "Luyện nghe 11: Trường học và mua sắm",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "この{漢字|かんじ}の{宿題|しゅくだい}、{明日|あした}まで？", vi: "Bài chữ Hán này hạn ngày mai à?" },
          { speaker: "男", ja: "ううん、{金曜日|きんようび}までだよ。{明日|あした}は{作文|さくぶん}を{出|だ}さなきゃ。", vi: "Không, hạn thứ Sáu. Ngày mai phải nộp bài văn." },
          { speaker: "女", ja: "じゃ、{今晩|こんばん}は{作文|さくぶん}を{書|か}こう。", vi: "Vậy tối nay mình viết văn." },
        ],
        question: "おんなの ひとは こんばん なにを しますか。",
        options: ["かんじを べんきょうする", "さくぶんを かく", "しゅくだいを だす", "テレビを みる"],
        answerIndex: 1,
        explanation: "Bài văn phải nộp ngày mai.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "男", ja: "どうして{自転車|じてんしゃ}で{通|かよ}うことにしたんですか。", vi: "Sao bạn quyết định đi làm bằng xe đạp?" },
          { speaker: "女", ja: "{電車|でんしゃ}がいつも{込|こ}んでいるからです。{運動|うんどう}にもなりますし。", vi: "Vì tàu lúc nào cũng đông. Lại còn được vận động." },
        ],
        question: "おんなの ひとが じてんしゃに した いちばんの りゆうは なんですか。",
        options: ["でんしゃが たかいから", "えきが とおいから", "でんしゃが こんで いるから", "じてんしゃを もらったから"],
        answerIndex: 2,
        explanation: "Lý do chính: tàu đông.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{先生|せんせい}は{何|なん}とおっしゃいましたか。", vi: "Thầy đã nói gì?" },
          { speaker: "男", ja: "{試験|しけん}の{部屋|へや}が{変|か}わったと{言|い}っていました。{時間|じかん}は{同|おな}じです。", vi: "Thầy nói phòng thi đổi. Giờ vẫn thế." },
        ],
        question: "なにが かわりましたか。",
        options: ["しけんの じかん", "しけんの ひ", "せんせい", "しけんの へや"],
        answerIndex: 3,
        explanation: "Đổi phòng, giờ giữ nguyên.",
      },
      {
        id: "q4",
        type: "task",
        lines: [
          { speaker: "男", ja: "{母|はは}の{日|ひ}に{何|なに}をあげるの？", vi: "Ngày của Mẹ bạn tặng gì?" },
          { speaker: "女", ja: "{花|はな}にしようと{思|おも}ったけど、{母|はは}はお{菓子|かし}のほうが{喜|よろこ}ぶから、ケーキを{焼|や}くつもり。", vi: "Định tặng hoa, nhưng mẹ thích đồ ngọt hơn nên mình định nướng bánh." },
        ],
        question: "おんなの ひとは なにを しますか。",
        options: ["ケーキを やく", "はなを かう", "おかしを かう", "はなを そだてる"],
        answerIndex: 0,
        explanation: "Cuối cùng chọn nướng bánh.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn khuyên bạn đang bị cảm nên nghỉ sớm. Bạn nói gì?",
        lines: [],
        options: ["はやく ねたことが あるよ。", "はやく ねたほうが いいよ。", "はやく ねても かまわない？"],
        answerIndex: 1,
        explanation: "Khuyên: 「～たほうがいい」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Ở tiệm, bạn muốn hỏi có cỡ nhỏ hơn không. Bạn nói gì?",
        lines: [],
        options: ["ちいさく しても いいですか。", "ちいさいのを きたことが ありますか。", "もう すこし ちいさいのは ありますか。"],
        answerIndex: 2,
        explanation: "Hỏi cỡ khác.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "お{忙|いそが}しいところ、すみません。", vi: "Xin lỗi làm phiền lúc anh đang bận." },
        ],
        options: ["いいえ、だいじょうぶですよ。", "はい、いそがしくなかったです。", "いいえ、ごちそうさまでした。"],
        answerIndex: 0,
        explanation: "Đáp: không sao.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "{駅前|えきまえ}に{新|あたら}しいパン{屋|や}ができたの、{知|し}ってる？", vi: "Biết trước ga mới có tiệm bánh chưa?" },
        ],
        options: ["ううん、つくったことがない。", "へえ、しらなかった。", "うん、しらせてください。"],
        answerIndex: 1,
        explanation: "Phản ứng với tin mới.",
      },
    ],
  },
};

export default lesson;