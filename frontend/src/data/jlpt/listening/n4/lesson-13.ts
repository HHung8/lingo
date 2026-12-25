import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "13",
  level: "N4",
  category: "listening",
  lessonNumber: 13,
  title: "Luyện nghe 13: Đề ôn tổng hợp 1",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{会議|かいぎ}の{前|まえ}に、エアコンをつけておいてくれる？", vi: "Trước cuộc họp, bật điều hòa sẵn giúp chị nhé?" },
          { speaker: "男", ja: "もうつけてあります。お{茶|ちゃ}も{出|だ}しましょうか。", vi: "Em bật sẵn rồi ạ. Em mang trà ra luôn nhé?" },
          { speaker: "女", ja: "お{茶|ちゃ}はお{客|きゃく}さんが{来|き}てからでいいから、{名札|なふだ}を{並|なら}べて。", vi: "Trà thì khách đến rồi mang, em xếp bảng tên đi." },
        ],
        question: "おとこの ひとは これから なにを しますか。",
        options: ["エアコンを つける", "なふだを ならべる", "おちゃを だす", "おきゃくさんを むかえる"],
        answerIndex: 1,
        explanation: "Điều hòa đã bật, trà để sau.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "男", ja: "{昨日|きのう}のサッカー、{見|み}た？", vi: "Hôm qua xem bóng đá không?" },
          { speaker: "女", ja: "{見|み}たかったんだけど、テレビが{壊|こわ}れちゃって。", vi: "Muốn xem lắm nhưng tivi bị hỏng." },
        ],
        question: "おんなの ひとは どうして サッカーを みませんでしたか。",
        options: ["しごとが あったから", "ねて しまったから", "テレビが こわれたから", "サッカーが きらいだから"],
        answerIndex: 2,
        explanation: "Tivi hỏng.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "{来年|らいねん}はどうするつもりですか。", vi: "Năm sau bạn định làm gì?" },
          { speaker: "男", ja: "{国|くに}へ{帰|かえ}るかどうか{迷|まよ}っていましたが、{日本|にほん}の{大学院|だいがくいん}に{進|すす}むことにしました。", vi: "Mình đã phân vân có về nước không, nhưng quyết định học cao học ở Nhật." },
        ],
        question: "おとこの ひとは らいねん どうしますか。",
        options: ["くにへ かえる", "にほんで はたらく", "くにの だいがくに はいる", "にほんの だいがくいんに すすむ"],
        answerIndex: 3,
        explanation: "Đã quyết định học cao học ở Nhật.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn muốn nhờ đồng nghiệp đổi ca làm. Bạn nói gì?",
        lines: [],
        options: ["シフトを かわって もらえませんか。", "シフトを かわって あげましょうか。", "シフトを かわっても いいですよ。"],
        answerIndex: 0,
        explanation: "Nhờ đổi ca: 「代わってもらえませんか」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn nhận được quà từ cấp trên. Bạn nói gì?",
        lines: [],
        options: ["つまらない ものですが。", "ありがとうございます。たいせつに します。", "どうぞ めしあがって ください。"],
        answerIndex: 1,
        explanation: "Nhận quà: cảm ơn và hứa giữ gìn.",
      },
      {
        id: "q6",
        type: "response",
        lines: [
          { speaker: "女", ja: "この{本|ほん}、もう{読|よ}み{終|お}わった？", vi: "Đọc xong cuốn này chưa?" },
        ],
        options: ["うん、よみたいな。", "ううん、かしてあげた。", "ううん、まだはんぶんぐらい。"],
        answerIndex: 2,
        explanation: "Chưa xong, mới một nửa.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "{道|みち}が{込|こ}んでいて、10{分|ぷん}ぐらい{遅|おく}れそうです。", vi: "Đường đông, chắc muộn khoảng 10 phút." },
        ],
        options: ["わかりました。きをつけてきてください。", "はい、はやくつきましたね。", "いいえ、おくれてください。"],
        answerIndex: 0,
        explanation: "Thông cảm và dặn đi cẩn thận.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "お{茶|ちゃ}、もう{一杯|いっぱい}いかがですか。", vi: "Mời thêm chén trà nhé?" },
        ],
        options: ["はい、いかがでした。", "いえ、もうじゅうぶんいただきました。", "どうぞ、めしあがります。"],
        answerIndex: 1,
        explanation: "Từ chối lịch sự.",
      },
    ],
  },
};

export default lesson;