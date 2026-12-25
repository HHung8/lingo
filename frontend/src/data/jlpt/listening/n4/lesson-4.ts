import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "4",
  level: "N4",
  category: "listening",
  lessonNumber: 4,
  title: "Luyện nghe 4: Trường lớp và công việc",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "男", ja: "{引|ひ}っ{越|こ}しの{前|まえ}に、{本|ほん}を{箱|はこ}に{入|い}れておきましょうか。", vi: "Trước khi chuyển nhà, anh xếp sách vào thùng nhé?" },
          { speaker: "女", ja: "{本|ほん}はもう{入|い}れてあるの。それより、{古|ふる}い{新聞|しんぶん}を{捨|す}ててきてくれる？", vi: "Sách em xếp rồi. Anh đem báo cũ đi bỏ giúp em được không?" },
          { speaker: "男", ja: "わかった。", vi: "Được." },
        ],
        question: "おとこの ひとは これから なにを しますか。",
        options: ["ほんを はこに いれる", "しんぶんを すてる", "はこを かう", "しんぶんを よむ"],
        answerIndex: 1,
        explanation: "Sách đã xếp; việc còn lại là bỏ báo cũ.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "女", ja: "{先生|せんせい}、レポートができました。", vi: "Thưa thầy, em làm xong báo cáo rồi." },
          { speaker: "男", ja: "グラフがありませんね。グラフを{入|い}れてから、メールで{送|おく}ってください。", vi: "Chưa có biểu đồ nhỉ. Em thêm biểu đồ rồi gửi qua email." },
        ],
        question: "おんなの ひとは はじめに なにを しますか。",
        options: ["レポートを メールで おくる", "レポートを いんさつする", "グラフを いれる", "せんせいに でんわする"],
        answerIndex: 2,
        explanation: "「グラフを入れてから、送って」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "どうしてその{店|みせ}によく{行|い}くんですか。{安|やす}いからですか。", vi: "Sao bạn hay đến quán đó? Vì rẻ à?" },
          { speaker: "男", ja: "{値段|ねだん}はちょっと{高|たか}いんですが、{店|みせ}の{人|ひと}が{親切|しんせつ}なんです。", vi: "Giá hơi đắt nhưng nhân viên tốt bụng." },
        ],
        question: "おとこの ひとは どうして その みせへ いきますか。",
        options: ["ねだんが やすいから", "えきから ちかいから", "りょうが おおいから", "みせの ひとが しんせつだから"],
        answerIndex: 3,
        explanation: "Lý do: nhân viên tốt bụng.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "{試験|しけん}の{日|ひ}は、{何時|なんじ}までに{来|こ}なければなりませんか。", vi: "Ngày thi phải đến trước mấy giờ?" },
          { speaker: "女", ja: "{試験|しけん}は10{時|じ}からですが、30{分|ぷん}{前|まえ}までに{来|き}てください。", vi: "Thi từ 10 giờ, nhưng hãy đến trước 30 phút." },
        ],
        question: "なんじまでに こなければ なりませんか。",
        options: ["9じはん", "10じ", "10じはん", "9じ"],
        answerIndex: 0,
        explanation: "10 giờ trừ 30 phút là 9 rưỡi.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn xin phép cấp trên cho nghỉ ngày mai. Bạn nói gì?",
        lines: [],
        options: ["あした やすんで いただけませんか。", "あした やすませて いただけませんか。", "あした やすんで さしあげましょうか。"],
        answerIndex: 1,
        explanation: "「休ませて」 là xin cho mình được nghỉ.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn của bạn vừa đỗ kỳ thi. Bạn nói gì?",
        lines: [],
        options: ["おだいじに。", "おまたせしました。", "ごうかく、おめでとう。"],
        answerIndex: 2,
        explanation: "Chúc mừng: 「おめでとう」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "すみません、{今|いま}ちょっといいですか。", vi: "Xin lỗi, giờ tiện một chút không?" },
        ],
        options: ["ええ、なんでしょうか。", "ええ、よかったですね。", "いいえ、ちょっとではありません。"],
        answerIndex: 0,
        explanation: "Sẵn sàng nghe: 「何でしょうか」.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "{宿題|しゅくだい}、{忘|わす}れちゃった。", vi: "Mình quên bài tập mất rồi." },
        ],
        options: ["よかったね。", "え、だいじょうぶ？", "わすれないでくれてありがとう。"],
        answerIndex: 1,
        explanation: "「忘れちゃった」 là quên mất; đáp bằng sự lo lắng.",
      },
    ],
  },
};

export default lesson;