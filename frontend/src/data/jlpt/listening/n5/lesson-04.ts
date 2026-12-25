import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "4",
  level: "N5",
  category: "listening",
  lessonNumber: 4,
  title: "Luyện nghe 3: Trường học và lớp học",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "あしたはテストです。えんぴつと{消|け}しゴムを{持|も}ってきてください。", vi: "Ngày mai kiểm tra. Các em hãy mang bút chì và tẩy." },
          { speaker: "男", ja: "{先生|せんせい}、じしょはいりますか。", vi: "Thưa cô, có cần từ điển không ạ?" },
          { speaker: "女", ja: "いいえ、じしょは{使|つか}いません。でも、{学生証|がくせいしょう}を{忘|わす}れないでください。", vi: "Không, không dùng từ điển. Nhưng đừng quên thẻ học sinh." },
        ],
        question: "がくせいは あした なにを もっていきますか。",
        options: ["えんぴつと じしょ", "えんぴつと けしゴムと がくせいしょう", "けしゴムと じしょ", "がくせいしょう だけ"],
        answerIndex: 1,
        explanation: "Cần bút chì, tẩy và thẻ học sinh. Từ điển không dùng (じしょは使いません).",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "女", ja: "けんくん、うちへ{帰|かえ}ってから、すぐしゅくだいをしますか。", vi: "Ken, về nhà là em làm bài tập ngay à?" },
          { speaker: "男", ja: "いいえ。おなかがすきますから、まずパンを{食|た}べます。それからしゅくだいをします。", vi: "Không ạ. Vì đói nên trước tiên em ăn bánh mì. Sau đó mới làm bài tập." },
          { speaker: "女", ja: "{部屋|へや}の{掃除|そうじ}は？", vi: "Còn dọn phòng thì sao?" },
          { speaker: "男", ja: "{晩|ばん}ご{飯|はん}のあとでします。", vi: "Em sẽ dọn sau bữa tối ạ." },
        ],
        question: "おとこの こは うちへ かえって、はじめに なにを しますか。",
        options: ["しゅくだいを する", "へやを そうじする", "パンを たべる", "ばんごはんを たべる"],
        answerIndex: 2,
        explanation: "「まずパンを食べます」: まず nghĩa là trước tiên.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "すみません、この{図書館|としょかん}の{休|やす}みは{日曜日|にちようび}ですか。", vi: "Xin lỗi, thư viện này nghỉ Chủ nhật phải không ạ?" },
          { speaker: "女", ja: "いいえ、{日曜日|にちようび}は{開|あ}いています。{休|やす}みは{月曜日|げつようび}です。", vi: "Không, Chủ nhật vẫn mở cửa. Ngày nghỉ là thứ Hai." },
          { speaker: "男", ja: "そうですか。わかりました。", vi: "Vậy ạ. Tôi hiểu rồi." },
        ],
        question: "としょかんの やすみは なんようびですか。",
        options: ["にちようび", "げつようび", "かようび", "どようび"],
        answerIndex: 1,
        explanation: "「休みは月曜日です」. Chủ nhật vẫn mở cửa.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "女", ja: "きのう、どうして{学校|がっこう}を{休|やす}みましたか。かぜですか。", vi: "Hôm qua sao em nghỉ học? Bị cảm à?" },
          { speaker: "男", ja: "いいえ、かぜじゃありません。おなかが{痛|いた}かったです。", vi: "Không, không phải cảm ạ. Em bị đau bụng." },
          { speaker: "女", ja: "そうですか。もうだいじょうぶですか。", vi: "Vậy à. Giờ ổn chưa?" },
          { speaker: "男", ja: "はい、もう{元気|げんき}です。", vi: "Vâng, em khỏe rồi ạ." },
        ],
        question: "おとこの ひとは どうして がっこうを やすみましたか。",
        options: ["あたまが いたかったから", "かぜを ひいたから", "おなかが いたかったから", "しごとが あったから"],
        answerIndex: 2,
        explanation: "Người nam phủ nhận bị cảm và nói 「おなかが痛かったです」.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Trong lớp, bạn chưa nghe rõ câu thầy giáo vừa nói. Bạn nói gì?",
        lines: [],
        options: ["もういちど おねがいします。", "もういちど いいましょうか。", "よく できました。"],
        answerIndex: 0,
        explanation: "「もういちどおねがいします」 dùng để nhờ người khác nói lại.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn rời lớp học trước, các bạn khác vẫn còn ở lại. Bạn nói gì?",
        lines: [],
        options: ["いってらっしゃい。", "おさきに しつれいします。", "おかえりなさい。"],
        answerIndex: 1,
        explanation: "「おさきにしつれいします」: tôi xin phép về trước.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "しゅくだいはもうしましたか。", vi: "Bạn làm bài tập chưa?" },
        ],
        options: ["はい、します。", "いいえ、まだです。", "はい、どうぞ。"],
        answerIndex: 1,
        explanation: "Hỏi 「もう～ましたか」, trả lời chưa là 「いいえ、まだです」.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "すみません、えんぴつを{貸|か}してください。", vi: "Xin lỗi, cho mình mượn bút chì." },
        ],
        options: ["ごちそうさまでした。", "いいえ、けっこうです。", "はい、どうぞ。"],
        answerIndex: 2,
        explanation: "Khi đồng ý cho mượn, đáp 「はい、どうぞ」.",
      },
    ],
  },
};

export default lesson;