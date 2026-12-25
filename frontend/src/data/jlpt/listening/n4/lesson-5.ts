import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "5",
  level: "N4",
  category: "listening",
  lessonNumber: 5,
  title: "Luyện nghe 5: Sinh hoạt và lịch trình",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "お{客|きゃく}さんが{来|く}る{前|まえ}に、{掃除|そうじ}をしなくちゃ。", vi: "Trước khi khách đến phải dọn dẹp thôi." },
          { speaker: "男", ja: "{掃除|そうじ}は{僕|ぼく}がするよ。", vi: "Để anh dọn." },
          { speaker: "女", ja: "じゃ、わたしは{料理|りょうり}を{始|はじ}めるね。", vi: "Vậy em bắt đầu nấu ăn." },
        ],
        question: "おんなの ひとは これから なにを しますか。",
        options: ["そうじを する", "かいものに いく", "りょうりを する", "おきゃくさんを むかえに いく"],
        answerIndex: 2,
        explanation: "Người nam dọn dẹp, người nữ nấu ăn.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "パソコンが{動|うご}かないんですが。", vi: "Máy tính của em không chạy." },
          { speaker: "女", ja: "{一度|いちど}{電源|でんげん}を{切|き}って、もう{一度|いちど}つけてみてください。それでもだめなら、{係|かかり}の{人|ひと}を{呼|よ}びます。", vi: "Tắt nguồn rồi bật lại thử xem. Nếu vẫn không được thì chị gọi người phụ trách." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["でんげんを いれなおす", "かかりの ひとを よぶ", "あたらしい パソコンを かう", "パソコンを しゅうりに だす"],
        answerIndex: 0,
        explanation: "Trước tiên tắt rồi bật lại.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{最近|さいきん}、{早|はや}く{起|お}きていますね。", vi: "Dạo này bạn dậy sớm nhỉ." },
          { speaker: "男", ja: "ええ、{健康|けんこう}のために、{毎朝|まいあさ}{走|はし}ることにしたんです。", vi: "Ừ, vì sức khỏe nên mình quyết định sáng nào cũng chạy." },
        ],
        question: "おとこの ひとは どうして はやく おきて いますか。",
        options: ["しごとが いそがしいから", "まいあさ はしるから", "べんきょうするから", "いぬの さんぽを するから"],
        answerIndex: 1,
        explanation: "「毎朝走ることにした」.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "{旅行|りょこう}はどうして{中止|ちゅうし}になったんですか。", vi: "Sao chuyến đi bị hủy vậy?" },
          { speaker: "女", ja: "{台風|たいふう}が{来|く}るそうなので、やめることになりました。", vi: "Nghe nói bão đến nên quyết định hoãn." },
        ],
        question: "りょこうは どうして ちゅうしに なりましたか。",
        options: ["びょうきに なったから", "おかねが ないから", "しごとが はいったから", "たいふうが くるから"],
        answerIndex: 3,
        explanation: "「台風が来るそうなので」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn đến trễ cuộc hẹn, bạn bè đã đợi. Bạn nói gì?",
        lines: [],
        options: ["またせて ごめんね。", "まって くれる？", "またなくても いいよ。"],
        answerIndex: 0,
        explanation: "「待たせてごめん」: xin lỗi để bạn đợi.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn không nghe rõ tên khách qua điện thoại. Bạn nói gì?",
        lines: [],
        options: ["おなまえを およびします。", "もういちど おなまえを おねがいできますか。", "なまえを いっては いけません。"],
        answerIndex: 1,
        explanation: "Nhờ nhắc lại một cách lịch sự.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "この{仕事|しごと}、{今日|きょう}{中|じゅう}にできる？", vi: "Việc này làm xong trong hôm nay được không?" },
        ],
        options: ["うん、きのうできたよ。", "ううん、してもいいよ。", "ちょっとむずかしいかもしれません。"],
        answerIndex: 2,
        explanation: "「かもしれません」: có lẽ khó.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "{先|さき}に{帰|かえ}ってもいいですよ。", vi: "Bạn cứ về trước cũng được." },
        ],
        options: ["じゃ、おさきにしつれいします。", "いいえ、かえってください。", "はい、おかえりなさい。"],
        answerIndex: 0,
        explanation: "Được cho phép về thì chào ra về.",
      },
    ],
  },
};

export default lesson;