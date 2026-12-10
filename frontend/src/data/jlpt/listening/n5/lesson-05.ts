import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "5",
  level: "N5",
  category: "listening",
  lessonNumber: 5,
  title: "Luyện nghe 4: Điện thoại, thời tiết, hẹn gặp",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "もしもし、さとうですが、{田中|たなか}さんはいますか。", vi: "A lô, tôi là Sato. Anh Tanaka có đó không ạ?" },
          { speaker: "男", ja: "すみません、{田中|たなか}はいま{会議|かいぎ}です。1{時|じ}に{終|お}わります。", vi: "Xin lỗi, anh Tanaka đang họp. 1 giờ sẽ kết thúc." },
          { speaker: "女", ja: "では、1{時|じ}すぎにまた{電話|でんわ}します。", vi: "Vậy tôi sẽ gọi lại sau 1 giờ." },
          { speaker: "男", ja: "はい、おねがいします。", vi: "Vâng, xin nhờ chị." },
        ],
        question: "さとうさんは どうしますか。",
        options: [
          "すぐ たなかさんの へやへ いく",
          "1じすぎに また でんわする",
          "でんわばんごうを おしえる",
          "あした でんわする",
        ],
        answerIndex: 1,
        explanation: "Anh Tanaka đang họp đến 1 giờ nên Sato nói sẽ gọi lại sau 1 giờ (1時すぎにまた電話します).",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "女", ja: "あしたの{天気|てんき}はどうですか。", vi: "Thời tiết ngày mai thế nào?" },
          { speaker: "男", ja: "{朝|あさ}ははれですが、{昼|ひる}から{雨|あめ}です。", vi: "Buổi sáng nắng nhưng từ trưa thì mưa." },
          { speaker: "女", ja: "じゃあ、かさをもっていきます。", vi: "Vậy em sẽ mang ô theo." },
          { speaker: "男", ja: "{夕方|ゆうがた}にはやむそうですよ。", vi: "Nghe nói đến chiều tối thì tạnh đấy." },
        ],
        question: "おんなの ひとは あした なにを もって いきますか。",
        options: ["ぼうし", "ほん", "かさ", "コート"],
        answerIndex: 2,
        explanation: "Từ trưa trời mưa nên người nữ nói 「かさをもっていきます」.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "パーティーは{何時|なんじ}からですか。", vi: "Bữa tiệc bắt đầu từ mấy giờ vậy?" },
          { speaker: "女", ja: "6{時|じ}からですが、しごとが7{時|じ}におわりますから、7{時半|じはん}に{駅|えき}であいましょう。", vi: "Từ 6 giờ, nhưng công việc của em xong lúc 7 giờ nên mình gặp nhau ở ga lúc 7 giờ rưỡi nhé." },
          { speaker: "男", ja: "はい、わかりました。", vi: "Vâng, anh hiểu rồi." },
        ],
        question: "ふたりは なんじに えきで あいますか。",
        options: ["7じ", "7じはん", "8じ"],
        answerIndex: 1,
        explanation: "Người nữ nói 「7時半に駅であいましょう」, người nam đồng ý nên hai người gặp lúc 7 giờ rưỡi.",
      },
      {
        id: "q4",
        type: "utterance",
        situation: "Bạn đến nhà bạn bè lần đầu tiên. Khi bước vào cửa, bạn nói gì?",
        lines: [],
        options: ["おじゃまします。", "ただいま。", "いってきます。"],
        answerIndex: 0,
        explanation: "Khi vào nhà người khác, dùng 「おじゃまします」. 「ただいま」 dùng khi về nhà mình.",
      },
      {
        id: "q5",
        type: "response",
        lines: [{ speaker: "女", ja: "このケーキ、おいしいですね。", vi: "Cái bánh này ngon nhỉ." }],
        options: ["はい、どうぞ。", "ええ、とてもおいしいですね。", "いいえ、けっこうです。"],
        answerIndex: 1,
        explanation: "Đây là câu bày tỏ cảm nhận, nên đáp lại đồng tình: 「ええ、とてもおいしいですね」.",
      },
    ],
  },
};

export default lesson;