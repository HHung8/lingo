import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "20",
  level: "N4",
  category: "listening",
  lessonNumber: 20,
  title: "Luyện nghe 20: Công ty và lớp học",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "男", ja: "{歓迎会|かんげいかい}の{店|みせ}、{決|き}まりましたか。", vi: "Chọn quán cho tiệc chào mừng chưa?" },
          { speaker: "女", ja: "ええ、{予約|よやく}もしました。{佐藤|さとう}さんは、{地図|ちず}をみんなにメールしてもらえますか。", vi: "Rồi, đặt luôn rồi. Sato gửi bản đồ cho mọi người qua email nhé." },
        ],
        question: "おとこの ひとは なにを しますか。",
        options: ["みせを よやくする", "ちずを メールで おくる", "みせを きめる", "ちずを かく"],
        answerIndex: 1,
        explanation: "Quán đã đặt; chỉ cần gửi bản đồ.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "女", ja: "{眠|ねむ}そうですね。", vi: "Trông buồn ngủ thế." },
          { speaker: "男", ja: "{隣|となり}の{部屋|へや}の{人|ひと}が{夜中|よなか}まで{騒|さわ}いでいたんです。", vi: "Người phòng bên ồn đến nửa đêm." },
        ],
        question: "おとこの ひとは どうして ねむいですか。",
        options: ["しごとを して いたから", "ゲームを して いたから", "となりが うるさかったから", "びょうきだったから"],
        answerIndex: 2,
        explanation: "Phòng bên ồn.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "{英語|えいご}の{先生|せんせい}に{何|なに}をするように{言|い}われましたか。", vi: "Giáo viên tiếng Anh bảo làm gì?" },
          { speaker: "女", ja: "{毎日|まいにち}ニュースを{聞|き}くようにと{言|い}われました。", vi: "Bảo ngày nào cũng nghe tin tức." },
        ],
        question: "おんなの ひとは なにを するように いわれましたか。",
        options: ["まいにち ほんを よむ", "まいにち にっきを かく", "まいにち たんごを おぼえる", "まいにち ニュースを きく"],
        answerIndex: 3,
        explanation: "「ニュースを聞くように」.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn muốn xin phép giáo viên đi vệ sinh giữa giờ. Bạn nói gì?",
        lines: [],
        options: ["おてあらいに いっても いいですか。", "おてあらいに いって くださいますか。", "おてあらいに いきなさいませんか。"],
        answerIndex: 0,
        explanation: "Xin phép.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn cảm ơn đàn anh vì hôm qua đã đãi ăn. Bạn nói gì?",
        lines: [],
        options: ["きのうは ごちそうして あげました。", "きのうは ごちそうさまでした。", "きのうは いただいて ください。"],
        answerIndex: 1,
        explanation: "Cảm ơn vì được đãi.",
      },
      {
        id: "q6",
        type: "response",
        lines: [
          { speaker: "女", ja: "{引|ひ}っ{越|こ}し、{手伝|てつだ}いに{行|い}こうか。", vi: "Chuyển nhà mình đến giúp nhé?" },
        ],
        options: ["ううん、ひっこしてあげる。", "うん、てつだいにいくね。", "えっ、いいの？たすかる。"],
        answerIndex: 2,
        explanation: "Người chuyển nhà nhận giúp.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "この{書類|しょるい}、まちがっているみたいですよ。", vi: "Hồ sơ này hình như sai." },
        ],
        options: ["すみません、すぐなおします。", "よかったです、まちがえて。", "いいえ、なおってください。"],
        answerIndex: 0,
        explanation: "Xin lỗi và sửa.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "{雨|あめ}なのに、{出|で}かけるの？", vi: "Mưa mà cũng đi à?" },
        ],
        options: ["うん、はれだからね。", "うん、やくそくがあるんだ。", "ううん、でかけるよ。"],
        answerIndex: 1,
        explanation: "Giải thích lý do vẫn đi.",
      },
    ],
  },
};

export default lesson;