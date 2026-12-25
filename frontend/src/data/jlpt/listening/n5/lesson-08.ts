import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "8",
  level: "N5",
  category: "listening",
  lessonNumber: 8,
  title: "Luyện nghe 7: Sức khỏe",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "この{薬|くすり}は{晩|ばん}ご{飯|はん}のあとで{飲|の}んでください。きょうはおふろに{入|はい}らないでください。", vi: "Thuốc này uống sau bữa tối. Hôm nay đừng tắm bồn nhé." },
          { speaker: "男", ja: "シャワーもだめですか。", vi: "Tắm vòi sen cũng không được ạ?" },
          { speaker: "女", ja: "シャワーはいいですよ。", vi: "Tắm vòi sen thì được." },
        ],
        question: "おとこの ひとが きょう しては いけない ことは なんですか。",
        options: ["シャワーを あびる", "くすりを のむ", "ばんごはんを たべる", "おふろに はいる"],
        answerIndex: 3,
        explanation: "「おふろに入らないでください」; vòi sen thì được.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "{頭|あたま}が{痛|いた}いですから、{病院|びょういん}へ{行|い}きます。", vi: "Tôi đau đầu nên sẽ đi bệnh viện." },
          { speaker: "女", ja: "きょうは{日曜日|にちようび}ですから、{病院|びょういん}は{休|やす}みですよ。うちへ{帰|かえ}って{寝|ね}てください。", vi: "Hôm nay Chủ nhật nên bệnh viện nghỉ. Anh về nhà ngủ đi." },
          { speaker: "男", ja: "そうですね。そうします。", vi: "Ừ nhỉ. Tôi sẽ làm vậy." },
        ],
        question: "おとこの ひとは これから どうしますか。",
        options: ["びょういんへ いく", "うちで ねる", "くすりを かいに いく", "しごとを する"],
        answerIndex: 1,
        explanation: "Bệnh viện nghỉ, anh ấy đồng ý về nhà ngủ.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "この{薬|くすり}は{朝|あさ}と{夜|よる}、{飲|の}んでください。{一回|いっかい}に{二|ふた}つです。", vi: "Thuốc này uống sáng và tối. Mỗi lần 2 viên." },
          { speaker: "男", ja: "{朝|あさ}と{夜|よる}、{二|ふた}つずつですね。", vi: "Sáng và tối, mỗi lần 2 viên ạ." },
          { speaker: "女", ja: "はい、そうです。", vi: "Vâng, đúng rồi." },
        ],
        question: "くすりは いちにちに いくつ のみますか。",
        options: ["ひとつ", "ふたつ", "みっつ", "よっつ"],
        answerIndex: 3,
        explanation: "Mỗi lần 2 viên, ngày 2 lần: 4 viên.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "男", ja: "いつから{歯|は}が{痛|いた}いですか。", vi: "Bạn đau răng từ khi nào?" },
          { speaker: "女", ja: "おとといからです。", vi: "Từ hôm kia ạ." },
          { speaker: "男", ja: "きょうは{金曜日|きんようび}ですから、{水曜日|すいようび}からですね。", vi: "Hôm nay thứ Sáu, vậy là từ thứ Tư nhỉ." },
          { speaker: "女", ja: "はい。", vi: "Vâng." },
        ],
        question: "おんなの ひとは なんようびから はが いたいですか。",
        options: ["げつようび", "かようび", "すいようび", "もくようび"],
        answerIndex: 2,
        explanation: "おととい (hôm kia) tính từ thứ Sáu là thứ Tư.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn của bạn bị ốm và chuẩn bị về nhà. Bạn nói gì?",
        lines: [],
        options: ["おだいじに。", "おめでとうございます。", "おかげさまで。"],
        answerIndex: 0,
        explanation: "「おだいじに」: chúc mau khỏe.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Ở bệnh viện, bạn muốn nói với bác sĩ là mình bị đau bụng. Bạn nói gì?",
        lines: [],
        options: ["おなかが すきました。", "おなかが いっぱいです。", "おなかが いたいです。"],
        answerIndex: 2,
        explanation: "「いたい」 là đau; すきました là đói, いっぱい là no.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "どうしましたか。", vi: "Anh bị làm sao vậy?" },
        ],
        options: ["でんしゃできました。", "のどがいたいです。", "はい、そうしましょう。"],
        answerIndex: 1,
        explanation: "「どうしましたか」 hỏi triệu chứng.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "お{元気|げんき}ですか。", vi: "Bạn khỏe không?" },
        ],
        options: ["はい、げんきです。", "はい、てんきです。", "いいえ、どういたしまして。"],
        answerIndex: 0,
        explanation: "Đáp 「はい、元気です」. Chú ý phân biệt 元気 (げんき) và 天気 (てんき).",
      },
    ],
  },
};

export default lesson;