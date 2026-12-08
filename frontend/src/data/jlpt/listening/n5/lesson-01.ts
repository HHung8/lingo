import type { JlptContentLesson } from "../../../../types";
import { choiceSection } from "../../choiceSection";

const lesson: JlptContentLesson = {
  id: "1",
  level: "N5",
  category: "listening",
  lessonNumber: 1,
  title: "カフェで",
  content: "",
  audioUrl: "", // có file thì điền, ví dụ "/audio/jlpt/n5/listening-01.mp3"
  listening: {
    lines: [
      { speaker: "店員", ja: "いらっしゃいませ。{何|なに}にしますか。", vi: "Xin chào quý khách. Quý khách dùng gì ạ?" },
      { speaker: "客", ja: "コーヒーをください。", vi: "Cho tôi một cà phê." },
      { speaker: "店員", ja: "ホットですか、アイスですか。", vi: "Nóng hay đá ạ?" },
      { speaker: "客", ja: "アイスをおねがいします。", vi: "Cho tôi loại đá." },
      { speaker: "店員", ja: "300{円|えん}です。", vi: "300 yên ạ." },
      { speaker: "客", ja: "はい、どうぞ。", vi: "Vâng, của bạn đây." },
    ],
  },
  exerciseSet: {
    sections: [
      choiceSection("聞き取り問題", [
        {
          prompt: "おきゃくさんは なにを のみますか。",
          options: ["ホットコーヒー", "アイスコーヒー", "こうちゃ"],
          answerIndex: 1,
          explanation: "Khách nói 「アイスをおねがいします」.",
        },
        {
          prompt: "コーヒーは いくらですか。",
          options: ["200えん", "300えん", "400えん"],
          answerIndex: 1,
          explanation: "Nhân viên nói 「300円です」.",
        },
      ]),
    ],
  },
};

export default lesson;