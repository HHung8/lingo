import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "2",
  level: "N4",
  category: "listening",
  lessonNumber: 2,
  title: "Luyện nghe 2: Sức khỏe và đời sống",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{熱|ねつ}はありませんが、のどが{赤|あか}いですね。きょうはおふろに{入|はい}ってもいいですが、お{酒|さけ}は{飲|の}まないようにしてください。", vi: "Anh không sốt nhưng họng đỏ. Hôm nay tắm được nhưng đừng uống rượu." },
          { speaker: "男", ja: "わかりました。", vi: "Vâng." },
        ],
        question: "おとこの ひとは きょう、なにを しては いけませんか。",
        options: ["おふろに はいる", "おさけを のむ", "ごはんを たべる", "しごとに いく"],
        answerIndex: 1,
        explanation: "「飲まないようにしてください」.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "{部長|ぶちょう}、この{書類|しょるい}はすぐ{送|おく}りますか。", vi: "Trưởng phòng, hồ sơ này gửi ngay không ạ?" },
          { speaker: "女", ja: "{送|おく}る{前|まえ}に、{田中|たなか}さんにチェックしてもらってください。", vi: "Trước khi gửi, nhờ Tanaka kiểm tra giúp." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["しょるいを おくる", "しょるいを コピーする", "たなかさんに しょるいを みて もらう", "ぶちょうに でんわする"],
        answerIndex: 2,
        explanation: "「送る前に、チェックしてもらって」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{新|あたら}しいアパートはどうですか。", vi: "Căn hộ mới thế nào?" },
          { speaker: "男", ja: "{駅|えき}から{遠|とお}くなったけど、{部屋|へや}が{広|ひろ}くなったので、{気|き}に{入|い}っています。", vi: "Xa ga hơn nhưng phòng rộng hơn nên mình thích." },
        ],
        question: "おとこの ひとは どうして アパートが きに いって いますか。",
        options: ["へやが ひろいから", "えきから ちかいから", "やちんが やすいから", "あたらしい みせが あるから"],
        answerIndex: 0,
        explanation: "Lý do trước 「ので」: phòng rộng.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "{日本語|にほんご}の{勉強|べんきょう}で、{何|なに}がいちばん{難|むずか}しいですか。", vi: "Học tiếng Nhật khó nhất là gì?" },
          { speaker: "女", ja: "{漢字|かんじ}は{覚|おぼ}えられるようになりましたが、{聞|き}くのはまだ{難|むずか}しいです。", vi: "Chữ Hán thì mình nhớ được rồi, nhưng nghe vẫn khó." },
        ],
        question: "おんなの ひとは いま なにが むずかしいですか。",
        options: ["かんじを おぼえる こと", "はなす こと", "ぶんを かく こと", "きく こと"],
        answerIndex: 3,
        explanation: "「聞くのはまだ難しい」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn thấy đàn anh đang xách nhiều đồ nặng. Bạn đề nghị giúp thế nào?",
        lines: [],
        options: ["おもちしましょうか。", "おもちになりますか。", "もっていただけますか。"],
        answerIndex: 0,
        explanation: "Khiêm nhường ngữ: 「お～しましょうか」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn mượn từ điển của bạn và lỡ làm bẩn. Bạn nói gì?",
        lines: [],
        options: ["じしょを よごして くれて、ありがとう。", "じしょを よごして しまって、ごめんね。", "じしょが よごれて いて、よかったね。"],
        answerIndex: 1,
        explanation: "「～てしまって」 thể hiện sự tiếc nuối.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "{雨|あめ}が{降|ふ}りそうですね。", vi: "Trời sắp mưa nhỉ." },
        ],
        options: ["ええ、きのうふりました。", "はい、ふってください。", "かさをもっていったほうがいいですね。"],
        answerIndex: 2,
        explanation: "「降りそう」 là trông có vẻ sắp mưa.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "{手伝|てつだ}ってくれて、ありがとう。", vi: "Cảm ơn đã giúp mình." },
        ],
        options: ["ううん、いつでもいって。", "うん、てつだってあげて。", "こちらこそ、ごめんください。"],
        answerIndex: 0,
        explanation: "Đáp thân mật: lúc nào cần cứ nói.",
      },
    ],
  },
};

export default lesson;