import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "15",
  level: "N4",
  category: "listening",
  lessonNumber: 15,
  title: "Luyện nghe 15: Đề ôn tổng hợp 3",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "パーティーの{後片|あとかた}づけ、{手伝|てつだ}って。", vi: "Dọn sau tiệc giúp em." },
          { speaker: "男", ja: "いいよ。お{皿|さら}を{洗|あら}おうか。", vi: "Được. Anh rửa bát nhé?" },
          { speaker: "女", ja: "お{皿|さら}は{後|あと}でいいから、{先|さき}に{残|のこ}った{料理|りょうり}を{冷蔵庫|れいぞうこ}に{入|い}れて。", vi: "Bát để sau, cất đồ ăn thừa vào tủ lạnh trước." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["おさらを あらう", "りょうりを れいぞうこに いれる", "ごみを すてる", "りょうりを つくる"],
        answerIndex: 1,
        explanation: "Cất đồ ăn trước.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "男", ja: "その{仕事|しごと}、いつまでにすればいいですか。", vi: "Việc này làm xong trước khi nào ạ?" },
          { speaker: "女", ja: "{金曜日|きんようび}と{言|い}いましたが、{木曜日|もくようび}までにお{願|ねが}いします。", vi: "Chị nói thứ Sáu, nhưng làm trước thứ Năm nhé." },
        ],
        question: "しごとは いつまでに しますか。",
        options: ["きんようび", "すいようび", "もくようび", "げつようび"],
        answerIndex: 2,
        explanation: "Hạn đổi sang thứ Năm.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "ピアノを{習|なら}っているそうですね。", vi: "Nghe nói bạn học piano." },
          { speaker: "男", ja: "ええ。{子|こ}どものとき、{母|はは}に{習|なら}わされたんですが、{今|いま}は{自分|じぶん}から{習|なら}っています。", vi: "Vâng. Hồi nhỏ bị mẹ bắt học, giờ thì tự nguyện học." },
        ],
        question: "おとこの ひとは いま どうして ピアノを ならって いますか。",
        options: ["ははに いわれたから", "しごとで ひつようだから", "ともだちに さそわれたから", "じぶんが ならいたいから"],
        answerIndex: 3,
        explanation: "Hiện giờ tự muốn học.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn muốn rủ đàn anh đi ăn trưa một cách lịch sự. Bạn nói gì?",
        lines: [],
        options: ["よかったら、おひるを ごいっしょしませんか。", "おひるを たべなさい。", "おひるに つれて いって あげます。"],
        answerIndex: 0,
        explanation: "「ご一緒しませんか」: rủ lịch sự.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn chuyển đến nhà mới và chào hàng xóm. Bạn nói gì?",
        lines: [],
        options: ["おじゃま しました。", "となりに ひっこして きました。よろしく おねがいします。", "おさきに しつれいします。"],
        answerIndex: 1,
        explanation: "Chào hàng xóm mới.",
      },
      {
        id: "q6",
        type: "response",
        lines: [
          { speaker: "女", ja: "{風邪|かぜ}はもう{治|なお}りましたか。", vi: "Khỏi cảm chưa?" },
        ],
        options: ["いいえ、どういたしまして。", "はい、なおしてください。", "ええ、おかげさまで。"],
        answerIndex: 2,
        explanation: "「おかげさまで」: nhờ trời khỏi rồi.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "この{店|みせ}、{予約|よやく}しなくても{入|はい}れるかな。", vi: "Quán này không đặt trước có vào được không nhỉ." },
        ],
        options: ["でんわしてきいてみようか。", "うん、よやくしてくれてありがとう。", "ううん、はいってはいけた。"],
        answerIndex: 0,
        explanation: "Đề nghị gọi hỏi.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "{手伝|てつだ}ってもらえて、{本当|ほんとう}に{助|たす}かりました。", vi: "Được giúp thật đỡ quá." },
        ],
        options: ["いいえ、てつだってください。", "いえいえ、またなにかあったらいってください。", "はい、たすけてもらいました。"],
        answerIndex: 1,
        explanation: "Đáp lại lời cảm ơn.",
      },
    ],
  },
};

export default lesson;