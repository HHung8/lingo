import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "4",
  level: "N5",
  category: "listening",
  lessonNumber: 4,
  title: "Luyện nghe 3: Trường học và sức khỏe",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "受付", ja: "どうしましたか。", vi: "Anh bị làm sao ạ?" },
          { speaker: "男", ja: "きのうから{頭|あたま}がいたいです。{熱|ねつ}もすこしあります。", vi: "Từ hôm qua tôi bị đau đầu. Cũng hơi sốt nữa." },
          { speaker: "受付", ja: "では、この{紙|かみ}に{名前|なまえ}を{書|か}いて、2{階|かい}で{待|ま}ってください。", vi: "Vậy anh hãy viết tên vào tờ giấy này rồi chờ ở tầng 2." },
          { speaker: "男", ja: "2{階|かい}ですね。わかりました。", vi: "Tầng 2 nhỉ. Tôi hiểu rồi." },
        ],
        question: "おとこの ひとは さいしょに なにを しますか。",
        options: ["くすりを のむ", "かみに なまえを かく", "2かいへ いく", "ねつを はかる"],
        answerIndex: 1,
        explanation: "Nhân viên tiếp tân bảo viết tên vào tờ giấy trước, sau đó mới lên tầng 2 chờ.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "先生", ja: "{宿題|しゅくだい}は15ページの1と2です。3はやらなくていいです。", vi: "Bài tập về nhà là câu 1 và 2 ở trang 15. Câu 3 không cần làm." },
          { speaker: "学生", ja: "ノートに{書|か}きますか。", vi: "Em viết vào vở ạ?" },
          { speaker: "先生", ja: "いいえ、プリントに{書|か}いてください。", vi: "Không, hãy viết vào tờ phiếu bài tập." },
          { speaker: "学生", ja: "はい、わかりました。", vi: "Vâng, em hiểu rồi." },
        ],
        question: "がくせいは しゅくだいを どう しますか。",
        options: [
          "15ページの 1と 2を ノートに かく",
          "15ページの 1と 2を プリントに かく",
          "15ページの 1から 3を プリントに かく",
          "15ページの 3を ノートに かく",
        ],
        answerIndex: 1,
        explanation: "Làm câu 1 và 2 ở trang 15 (câu 3 không cần), và viết vào phiếu (プリント), không viết vào vở.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "女", ja: "しゅうまつ、どこか{行|い}きましたか。", vi: "Cuối tuần anh có đi đâu không?" },
          { speaker: "男", ja: "{海|うみ}へ{行|い}きました。でも、さむかったですから、{泳|およ}ぎませんでした。", vi: "Tôi đã đi biển. Nhưng trời lạnh nên tôi không bơi." },
          { speaker: "女", ja: "じゃあ、{何|なに}をしましたか。", vi: "Vậy anh đã làm gì?" },
          { speaker: "男", ja: "{魚|さかな}を{食|た}べて、しゃしんをとりました。", vi: "Tôi ăn cá và chụp ảnh." },
        ],
        question: "おとこの ひとは うみで なにを しませんでしたか。",
        options: ["さかなを たべました", "しゃしんを とりました", "およぎました"],
        answerIndex: 2,
        explanation: "Vì trời lạnh nên người nam không bơi (泳ぎませんでした). Anh ấy đã ăn cá và chụp ảnh.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn vào phòng của thầy cô giáo. Trước khi vào, bạn nói gì?",
        lines: [],
        options: ["しつれいしました。", "ごめんください。", "しつれいします。"],
        answerIndex: 2,
        explanation: "Khi vào phòng người khác (phòng giáo viên, phòng họp), dùng 「しつれいします」.",
      },
      {
        id: "q5",
        type: "response",
        lines: [{ speaker: "女", ja: "おさきに しつれいします。", vi: "Tôi xin phép về trước ạ." }],
        options: ["いただきます。", "はじめまして。", "おつかれさまでした。"],
        answerIndex: 2,
        explanation: "Khi đồng nghiệp ra về trước, đáp lại bằng 「おつかれさまでした」.",
      },
    ],
  },
};

export default lesson;