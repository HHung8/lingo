import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "8",
  level: "N4",
  category: "listening",
  lessonNumber: 8,
  title: "Luyện nghe 8: Công việc và học tập",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{旅行|りょこう}のお{土産|みやげ}、みんなに{配|くば}ってくれる？", vi: "Phát quà du lịch cho mọi người giúp chị." },
          { speaker: "男", ja: "はい。{今|いま}すぐですか。", vi: "Vâng. Ngay bây giờ ạ?" },
          { speaker: "女", ja: "{今|いま}は{会議中|かいぎちゅう}だから、{先|さき}にお{茶|ちゃ}を{入|い}れておいて。", vi: "Giờ mọi người đang họp, em pha trà trước đi." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["おみやげを くばる", "おちゃを いれる", "かいぎに でる", "おみやげを かう"],
        answerIndex: 1,
        explanation: "Đang họp nên pha trà trước.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "{図書館|としょかん}で{本|ほん}を{借|か}りたいんですが。", vi: "Tôi muốn mượn sách ở thư viện." },
          { speaker: "女", ja: "{初|はじ}めての{方|かた}ですね。まず、こちらでカードを{作|つく}ってください。", vi: "Anh đến lần đầu nhỉ. Trước tiên làm thẻ ở đây." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["ほんを さがす", "ほんを かりる", "カードを つくる", "ほんを かえす"],
        answerIndex: 2,
        explanation: "「まずカードを作ってください」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "アルバイト、やめるんですか。", vi: "Bạn nghỉ làm thêm à?" },
          { speaker: "男", ja: "はい。{仕事|しごと}は{楽|たの}しいんですが、{試験|しけん}の{勉強|べんきょう}をしなければならないので。", vi: "Vâng. Công việc vui, nhưng mình phải học thi." },
        ],
        question: "おとこの ひとは どうして アルバイトを やめますか。",
        options: ["しごとが つまらないから", "きゅうりょうが やすいから", "みせが とおいから", "しけんの べんきょうを するから"],
        answerIndex: 3,
        explanation: "Lý do: phải học thi.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "{週末|しゅうまつ}は{何|なに}をしていましたか。", vi: "Cuối tuần bạn làm gì?" },
          { speaker: "女", ja: "{映画|えいが}に{行|い}こうと{思|おも}っていたんですが、{友|とも}だちが{来|き}たので、うちでゲームをしました。", vi: "Định đi xem phim nhưng bạn đến nên ở nhà chơi game." },
        ],
        question: "おんなの ひとは しゅうまつに なにを しましたか。",
        options: ["うちで ゲームを した", "えいがを みた", "ともだちの うちへ いった", "かいものを した"],
        answerIndex: 0,
        explanation: "Dự định xem phim nhưng cuối cùng chơi game.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn hỏi bạn cùng lớp cho chép lại vở. Bạn nói gì?",
        lines: [],
        options: ["ノートを みせて あげる？", "ノートを みせて くれない？", "ノートを みても あげない？"],
        answerIndex: 1,
        explanation: "Nhờ thân mật: 「見せてくれない？」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn là nhân viên, muốn mời khách đợi một chút. Bạn nói gì?",
        lines: [],
        options: ["すこし おまちしますか。", "すこし またせて くださいました。", "しょうしょう おまち ください。"],
        answerIndex: 2,
        explanation: "Kính ngữ mời đợi.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "その{仕事|しごと}、{手伝|てつだ}おうか。", vi: "Để mình giúp việc đó nhé?" },
        ],
        options: ["ありがとう。たすかるよ。", "ありがとう。てつだってあげるよ。", "ううん、てつだってくれたよ。"],
        answerIndex: 0,
        explanation: "「助かる」: đỡ quá.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "{遅|おそ}くなるときは、{連絡|れんらく}してください。", vi: "Khi nào về muộn thì báo nhé." },
        ],
        options: ["はい、おそくなりました。", "はい、かならずします。", "いいえ、どうぞよろしく。"],
        answerIndex: 1,
        explanation: "Nhận lời: chắc chắn sẽ báo.",
      },
    ],
  },
};

export default lesson;