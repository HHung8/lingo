import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "18",
  level: "N4",
  category: "listening",
  lessonNumber: 18,
  title: "Luyện nghe 18: Con người và thói quen",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{図書館|としょかん}へ{行|い}くなら、この{本|ほん}を{返|かえ}してきて。", vi: "Nếu đến thư viện thì trả giúp cuốn sách này." },
          { speaker: "男", ja: "いいよ。ついでに{何|なに}か{借|か}りてこようか。", vi: "Được. Tiện thể mượn gì cho em không?" },
          { speaker: "女", ja: "ううん、{今|いま}は{読|よ}む{時間|じかん}がないから、いい。", vi: "Không, giờ không có thời gian đọc." },
        ],
        question: "おとこの ひとは おんなの ひとの ために なにを しますか。",
        options: ["ほんを かりる", "ほんを かえす", "ほんを かう", "ほんを よむ"],
        answerIndex: 1,
        explanation: "Chỉ trả sách.",
      },
      {
        id: "q2",
        type: "point",
        lines: [
          { speaker: "男", ja: "{新|あたら}しい{先生|せんせい}はどんな{人|ひと}ですか。", vi: "Giáo viên mới thế nào?" },
          { speaker: "女", ja: "{厳|きび}しそうに{見|み}えますが、{実|じつ}はとてもやさしいですよ。", vi: "Trông nghiêm khắc nhưng thực ra rất hiền." },
        ],
        question: "あたらしい せんせいは ほんとうは どんな ひとですか。",
        options: ["きびしい ひと", "しずかな ひと", "やさしい ひと", "おもしろい ひと"],
        answerIndex: 2,
        explanation: "「実はとてもやさしい」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "たばこ、やめたんですか。", vi: "Bỏ thuốc rồi à?" },
          { speaker: "男", ja: "ええ。{子|こ}どもが{生|う}まれたのをきっかけに、やめました。", vi: "Ừ. Nhân dịp con ra đời nên bỏ." },
        ],
        question: "おとこの ひとは なにを きっかけに たばこを やめましたか。",
        options: ["びょうきに なった こと", "ねだんが あがった こと", "いしゃに いわれた こと", "こどもが うまれた こと"],
        answerIndex: 3,
        explanation: "Nhân dịp con ra đời.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn muốn mời khách dùng bánh một cách kính trọng. Bạn nói gì?",
        lines: [],
        options: ["どうぞ、めしあがって ください。", "どうぞ、いただいて ください。", "どうぞ、たべさせて ください。"],
        answerIndex: 0,
        explanation: "Kính ngữ của 食べる: 召し上がる.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn hỏi đồng nghiệp đã nghe tin chưa, bằng cách nói thân mật. Bạn nói gì?",
        lines: [],
        options: ["あの はなし、きかせて あげた？", "あの はなし、きいた？", "あの はなし、きいて ある？"],
        answerIndex: 1,
        explanation: "Thân mật: 「聞いた？」.",
      },
      {
        id: "q6",
        type: "response",
        lines: [
          { speaker: "女", ja: "お{誕生日|たんじょうび}に{何|なに}がほしい？", vi: "Sinh nhật muốn gì?" },
        ],
        options: ["らいげつだよ。", "ケーキをあげたよ。", "あたらしいかばんがほしいな。"],
        answerIndex: 2,
        explanation: "Hỏi muốn gì.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "バス、なかなか{来|こ}ないね。", vi: "Xe buýt mãi chưa đến nhỉ." },
        ],
        options: ["タクシーでいこうか。", "うん、もうのったね。", "いいえ、こなくてもよかった。"],
        answerIndex: 0,
        explanation: "Đề xuất phương án khác.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "お{先|さき}にどうぞ。", vi: "Mời anh trước." },
        ],
        options: ["いいえ、さきでした。", "あ、すみません。", "はい、いってらっしゃい。"],
        answerIndex: 1,
        explanation: "Được nhường: 「すみません」.",
      },
    ],
  },
};

export default lesson;