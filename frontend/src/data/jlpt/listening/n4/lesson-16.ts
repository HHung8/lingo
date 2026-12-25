import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "16",
  level: "N4",
  category: "listening",
  lessonNumber: 16,
  title: "Luyện nghe 16: Sự cố và xử lý",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{非常口|ひじょうぐち}の{前|まえ}に{箱|はこ}が{置|お}いてありますね。", vi: "Có thùng hàng để trước cửa thoát hiểm kìa." },
          { speaker: "男", ja: "すみません。{後|あと}で{倉庫|そうこ}に{持|も}っていくつもりでした。", vi: "Xin lỗi. Em định lát mang vào kho." },
          { speaker: "女", ja: "{危|あぶ}ないから、{今|いま}すぐ{動|うご}かしてください。", vi: "Nguy hiểm, em chuyển ngay đi." },
        ],
        question: "おとこの ひとは これから なにを しますか。",
        options: ["そうこを そうじする", "はこを うごかす", "はこを あける", "ひじょうぐちを しめる"],
        answerIndex: 1,
        explanation: "Phải chuyển thùng ngay.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "男", ja: "{工場|こうじょう}の{見学|けんがく}はどうでしたか。", vi: "Tham quan nhà máy thế nào?" },
          { speaker: "女", ja: "ロボットが{車|くるま}を{作|つく}っているのを{見|み}て、びっくりしました。", vi: "Mình ngạc nhiên khi thấy robot lắp ráp ô tô." },
        ],
        question: "おんなの ひとは なにに びっくりしましたか。",
        options: ["こうじょうが ふるい こと", "ひとが おおい こと", "ロボットが くるまを つくって いる こと", "くるまが たかい こと"],
        answerIndex: 2,
        explanation: "Ngạc nhiên vì robot làm xe.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "この{自動販売機|じどうはんばいき}、お{金|かね}を{入|い}れても{何|なに}も{出|で}ないんです。", vi: "Máy bán hàng này bỏ tiền vào mà không ra gì." },
          { speaker: "男", ja: "ああ、{故障|こしょう}しているようですね。ここに{書|か}いてある{番号|ばんごう}に{電話|でんわ}するといいですよ。", vi: "À, hình như hỏng rồi. Chị nên gọi số ghi ở đây." },
        ],
        question: "おんなの ひとは どうすれば いいですか。",
        options: ["もう いちど おかねを いれる", "きかいを たたく", "ほかの みせへ いく", "かいて ある ばんごうに でんわする"],
        answerIndex: 3,
        explanation: "Gọi số ghi trên máy.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn muốn nhờ nhân viên đổi áo sang cỡ khác. Bạn nói gì?",
        lines: [],
        options: ["サイズを とりかえて いただけますか。", "サイズを とりかえて さしあげますか。", "サイズを とりかえても かまいませんよ。"],
        answerIndex: 0,
        explanation: "Nhờ đổi hàng lịch sự.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn vào phòng khám và nói mình bị ho từ hôm qua. Bạn nói gì?",
        lines: [],
        options: ["きのうから せきを させます。", "きのうから せきが でるんです。", "きのうまで せきを しませんでした。"],
        answerIndex: 1,
        explanation: "「せきが出る」: bị ho.",
      },
      {
        id: "q6",
        type: "response",
        lines: [
          { speaker: "女", ja: "この{資料|しりょう}、{誰|だれ}が{作|つく}ったんですか。", vi: "Tài liệu này ai làm vậy?" },
        ],
        options: ["かいぎでつかいます。", "きのうつくりました。", "さとうさんだとおもいます。"],
        answerIndex: 2,
        explanation: "「誰」 hỏi người.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "{昼|ひる}ご{飯|はん}、まだなら、いっしょにどう？", vi: "Chưa ăn trưa thì đi cùng không?" },
        ],
        options: ["いいね。いこう。", "うん、もうたべたら？", "ううん、どうぞよろしく。"],
        answerIndex: 0,
        explanation: "Nhận lời mời.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "ここに{車|くるま}を{止|と}めてはいけないんですよ。", vi: "Ở đây không được đỗ xe đâu." },
        ],
        options: ["いいえ、とめてください。", "すみません、すぐうごかします。", "はい、とめてもよかったです。"],
        answerIndex: 1,
        explanation: "Xin lỗi và chuyển xe.",
      },
    ],
  },
};

export default lesson;