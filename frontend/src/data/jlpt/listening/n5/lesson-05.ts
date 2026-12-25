import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "5",
  level: "N5",
  category: "listening",
  lessonNumber: 5,
  title: "Luyện nghe 4: Mua sắm và ăn uống",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "スーパーで{卵|たまご}と{牛乳|ぎゅうにゅう}を{買|か}ってきてください。", vi: "Anh ra siêu thị mua trứng và sữa nhé." },
          { speaker: "男", ja: "パンはいりますか。", vi: "Có cần bánh mì không?" },
          { speaker: "女", ja: "パンはまだあります。あ、{牛乳|ぎゅうにゅう}もありました。じゃ、{卵|たまご}とりんごをお{願|ねが}いします。", vi: "Bánh mì vẫn còn. À, sữa cũng còn. Vậy mua giúp em trứng và táo." },
        ],
        question: "おとこの ひとは なにを かいますか。",
        options: ["たまごと ぎゅうにゅう", "たまごと りんご", "パンと りんご", "ぎゅうにゅうと パン"],
        answerIndex: 1,
        explanation: "Người nữ đổi ý: sữa vẫn còn nên mua trứng và táo.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "すみません、カレーをください。", vi: "Cho tôi món cà ri." },
          { speaker: "女", ja: "すみません、カレーはもうありません。", vi: "Xin lỗi, cà ri hết rồi ạ." },
          { speaker: "男", ja: "じゃ、ラーメン……いや、{暑|あつ}いですから、そばにします。", vi: "Vậy thì mì ramen... à không, trời nóng nên tôi lấy soba." },
          { speaker: "女", ja: "お{飲|の}み{物|もの}は？", vi: "Anh uống gì ạ?" },
          { speaker: "男", ja: "コーヒー……やっぱり{水|みず}でいいです。", vi: "Cà phê... thôi, nước lọc là được." },
        ],
        question: "おとこの ひとは なにを ちゅうもんしましたか。",
        options: ["カレーと コーヒー", "ラーメンと みず", "そばと みず", "そばと コーヒー"],
        answerIndex: 2,
        explanation: "Chú ý hai lần đổi ý: chọn そば và 水.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "この{小|ちい}さいかばんはいくらですか。", vi: "Cái túi nhỏ này giá bao nhiêu?" },
          { speaker: "女", ja: "2000{円|えん}です。でも、きょうは500{円|えん}{安|やす}いです。", vi: "2000 yên ạ. Nhưng hôm nay được giảm 500 yên." },
          { speaker: "男", ja: "じゃ、これをください。", vi: "Vậy lấy cho tôi cái này." },
        ],
        question: "おとこの ひとは いくら はらいますか。",
        options: ["1500えん", "2000えん", "2500えん", "500えん"],
        answerIndex: 0,
        explanation: "2000 yên, giảm 500 yên, còn 1500 yên.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "女", ja: "りんごはいくつ{買|か}いますか。4つですか。", vi: "Mình mua mấy quả táo? 4 quả à?" },
          { speaker: "男", ja: "あした{友|とも}だちが{来|き}ますから、6つ{買|か}いましょう。", vi: "Ngày mai có bạn đến, nên mua 6 quả đi." },
          { speaker: "女", ja: "そうですね。そうしましょう。", vi: "Ừ nhỉ. Vậy đi." },
        ],
        question: "りんごを いくつ かいますか。",
        options: ["ふたつ", "よっつ", "いつつ", "むっつ"],
        answerIndex: 3,
        explanation: "Người nam đề nghị 6つ (むっつ), người nữ đồng ý.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Ở cửa hàng quần áo, bạn muốn mặc thử chiếc áo. Bạn nói gì?",
        lines: [],
        options: ["これを きて ください。", "これを きて みましたか。", "これを きて みても いいですか。"],
        answerIndex: 2,
        explanation: "「～てみてもいいですか」 dùng để xin phép làm thử.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Trước khi bắt đầu ăn cơm, bạn nói gì?",
        lines: [],
        options: ["ごちそうさまでした。", "いただきます。", "おやすみなさい。"],
        answerIndex: 1,
        explanation: "Trước khi ăn nói 「いただきます」, ăn xong nói 「ごちそうさまでした」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "コーヒー、もう{一杯|いっぱい}いかがですか。", vi: "Anh dùng thêm một ly cà phê nhé?" },
        ],
        options: ["いいえ、けっこうです。", "はい、いきます。", "どういたしまして。"],
        answerIndex: 0,
        explanation: "「いいえ、けっこうです」 là cách từ chối lịch sự.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "このケーキ、どうですか。", vi: "Cái bánh này thế nào?" },
        ],
        options: ["ケーキやへ いきます。", "とても おいしいです。", "はい、そうです。"],
        answerIndex: 1,
        explanation: "「どうですか」 hỏi cảm nhận, nên đáp bằng nhận xét.",
      },
    ],
  },
};

export default lesson;