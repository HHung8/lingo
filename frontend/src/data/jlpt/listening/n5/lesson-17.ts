import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "17",
  level: "N5",
  category: "listening",
  lessonNumber: 17,
  title: "Luyện nghe 16: Đề ôn tổng hợp",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "これを{10枚|じゅうまい}コピーしてください。", vi: "Photo giúp chị cái này 10 bản." },
          { speaker: "男", ja: "はい。すぐしますか。", vi: "Vâng. Làm ngay ạ?" },
          { speaker: "女", ja: "いいえ、{先|さき}にこの{手紙|てがみ}を{出|だ}してきてください。", vi: "Không, đi gửi lá thư này trước đã." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["コピーを する", "てがみを だしに いく", "てがみを かく", "かみを かう"],
        answerIndex: 1,
        explanation: "「先にこの手紙を出してきてください」.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "{先生|せんせい}、{宿題|しゅくだい}は{何|なに}ですか。", vi: "Thưa cô, bài tập là gì ạ?" },
          { speaker: "女", ja: "{漢字|かんじ}を{書|か}いてください。{作文|さくぶん}は{来週|らいしゅう}でいいです。", vi: "Em viết chữ Hán. Bài văn để tuần sau cũng được." },
        ],
        question: "こんしゅうの しゅくだいは なんですか。",
        options: ["さくぶんを かく", "ほんを よむ", "かんじを かく", "テープを きく"],
        answerIndex: 2,
        explanation: "Bài văn để tuần sau, tuần này viết chữ Hán.",
      },
      {
        id: "q3",
        type: "task",
        lines: [
          { speaker: "女", ja: "{出|で}かけるまえに、{何|なに}か{食|た}べますか。", vi: "Trước khi đi anh ăn gì không?" },
          { speaker: "男", ja: "いいえ、{時間|じかん}がありませんから、コーヒーだけ{飲|の}みます。", vi: "Không, không có thời gian nên anh chỉ uống cà phê." },
        ],
        question: "おとこの ひとは でかける まえに なにを しますか。",
        options: ["ごはんを たべる", "パンを たべる", "おちゃを のむ", "コーヒーを のむ"],
        answerIndex: 3,
        explanation: "「コーヒーだけ飲みます」.",
      },
      {
        id: "q4",
        type: "task",
        lines: [
          { speaker: "男", ja: "この{部屋|へや}、ちょっと{暑|あつ}いですね。エアコンをつけましょうか。", vi: "Phòng hơi nóng nhỉ. Bật điều hòa nhé?" },
          { speaker: "女", ja: "エアコンはちょっと……。{窓|まど}を{開|あ}けてください。", vi: "Điều hòa thì hơi... Anh mở cửa sổ đi." },
        ],
        question: "おとこの ひとは なにを しますか。",
        options: ["まどを あける", "エアコンを つける", "まどを しめる", "でんきを けす"],
        answerIndex: 0,
        explanation: "「エアコンはちょっと」 là từ chối; mở cửa sổ.",
      },
      {
        id: "q5",
        type: "point",
        lines: [
          { speaker: "女", ja: "{毎朝|まいあさ}{何時|なんじ}に{起|お}きますか。", vi: "Sáng nào bạn dậy mấy giờ?" },
          { speaker: "男", ja: "いつもは6{時|じ}ですが、{日曜日|にちようび}は9{時|じ}です。", vi: "Thường là 6 giờ, nhưng Chủ nhật 9 giờ." },
        ],
        question: "おとこの ひとは にちようび なんじに おきますか。",
        options: ["6じ", "9じ", "7じ", "8じ"],
        answerIndex: 1,
        explanation: "Câu hỏi về Chủ nhật: 9 giờ.",
      },
      {
        id: "q6",
        type: "point",
        lines: [
          { speaker: "男", ja: "そのくつ、{新|あたら}しいですね。", vi: "Giày mới nhỉ." },
          { speaker: "女", ja: "ええ。{先週|せんしゅう}{姉|あね}にもらいました。", vi: "Ừ. Tuần trước chị cho." },
        ],
        question: "おんなの ひとは くつを どうしましたか。",
        options: ["じぶんで かいました", "ははに もらいました", "あねに もらいました", "あねに かしました"],
        answerIndex: 2,
        explanation: "「姉にもらいました」.",
      },
      {
        id: "q7",
        type: "point",
        lines: [
          { speaker: "女", ja: "パーティーに{何人|なんにん}{来|き}ましたか。", vi: "Có mấy người đến tiệc?" },
          { speaker: "男", ja: "{男|おとこ}の{人|ひと}が{三人|さんにん}と{女|おんな}の{人|ひと}が{四人|よにん}です。", vi: "3 nam và 4 nữ." },
        ],
        question: "ぜんぶで なんにん きましたか。",
        options: ["さんにん", "よにん", "ろくにん", "しちにん"],
        answerIndex: 3,
        explanation: "3 + 4 = 7 người.",
      },
      {
        id: "q8",
        type: "utterance",
        situation: "Bạn muốn vào phòng giáo viên. Trước khi vào, bạn nói gì?",
        lines: [],
        options: ["しつれいします。", "ごちそうさまでした。", "いってきます。"],
        answerIndex: 0,
        explanation: "Vào phòng người khác: 「失礼します」.",
      },
      {
        id: "q9",
        type: "utterance",
        situation: "Bạn không biết từ này đọc thế nào. Bạn hỏi thầy giáo thế nào?",
        lines: [],
        options: ["この かんじは だれのですか。", "この かんじは なんと よみますか。", "この かんじを よみましょうか。"],
        answerIndex: 1,
        explanation: "「なんと読みますか」: đọc là gì.",
      },
      {
        id: "q10",
        type: "response",
        lines: [
          { speaker: "男", ja: "いま、{時間|じかん}がありますか。", vi: "Bây giờ bạn có thời gian không?" },
        ],
        options: ["3じです。", "とけいがあります。", "ええ、すこしなら。"],
        answerIndex: 2,
        explanation: "Đáp: có, nếu chỉ một chút.",
      },
      {
        id: "q11",
        type: "response",
        lines: [
          { speaker: "女", ja: "{日本語|にほんご}が{上手|じょうず}ですね。", vi: "Bạn giỏi tiếng Nhật nhỉ." },
        ],
        options: ["いいえ、まだまだです。", "はい、どうぞ。", "いいえ、けっこうです。"],
        answerIndex: 0,
        explanation: "Được khen thì đáp khiêm tốn.",
      },
      {
        id: "q12",
        type: "response",
        lines: [
          { speaker: "男", ja: "{田中|たなか}さん、もう{帰|かえ}りましたか。", vi: "Anh Tanaka về chưa?" },
        ],
        options: ["はい、かえりません。", "いいえ、まだいます。", "いいえ、もうかえりました。"],
        answerIndex: 1,
        explanation: "Chưa về thì 「いいえ、まだいます」.",
      },
    ],
  },
};

export default lesson;