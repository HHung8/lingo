import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "9",
  level: "N5",
  category: "listening",
  lessonNumber: 9,
  title: "Luyện nghe 8: Sở thích và ngày nghỉ",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "あしたのピクニックですが、わたしはお{弁当|べんとう}を{作|つく}ります。", vi: "Về buổi dã ngoại ngày mai, em sẽ làm cơm hộp." },
          { speaker: "男", ja: "じゃ、ぼくは{飲|の}み{物|もの}を{持|も}っていきましょうか。", vi: "Vậy anh mang đồ uống nhé?" },
          { speaker: "女", ja: "{飲|の}み{物|もの}は{田中|たなか}さんが{持|も}ってきます。カメラをお{願|ねが}いします。", vi: "Đồ uống anh Tanaka mang rồi. Anh mang máy ảnh giúp em." },
        ],
        question: "おとこの ひとは なにを もっていきますか。",
        options: ["おべんとう", "のみもの", "カメラ", "おかし"],
        answerIndex: 2,
        explanation: "Đồ uống đã có Tanaka, người nam mang máy ảnh.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "{日曜日|にちようび}、{公園|こうえん}へ{行|い}きませんか。", vi: "Chủ nhật đi công viên không?" },
          { speaker: "女", ja: "{日曜日|にちようび}は{雨|あめ}ですよ。", vi: "Chủ nhật trời mưa đấy." },
          { speaker: "男", ja: "じゃ、{美術館|びじゅつかん}は？", vi: "Vậy đi bảo tàng mỹ thuật?" },
          { speaker: "女", ja: "{先週|せんしゅう}{行|い}きましたから、{映画|えいが}を{見|み}ませんか。", vi: "Tuần trước mình đi rồi, hay xem phim đi?" },
          { speaker: "男", ja: "いいですね。", vi: "Hay đấy." },
        ],
        question: "ふたりは にちようびに なにを しますか。",
        options: ["えいがを みる", "こうえんへ いく", "びじゅつかんへ いく", "うちで ほんを よむ"],
        answerIndex: 0,
        explanation: "Công viên và bảo tàng đều bị loại, hai người chọn xem phim.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "しゅみはスポーツですか。", vi: "Sở thích của bạn là thể thao à?" },
          { speaker: "女", ja: "いいえ、スポーツはあまり{好|す}きじゃありません。{歌|うた}を{歌|うた}うのが{好|す}きです。", vi: "Không, mình không thích thể thao lắm. Mình thích hát." },
        ],
        question: "おんなの ひとは なにが すきですか。",
        options: ["スポーツを すること", "うたを うたうこと", "りょうりを すること", "えを かくこと"],
        answerIndex: 1,
        explanation: "「歌を歌うのが好きです」.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "女", ja: "よく{泳|およ}ぎますか。", vi: "Bạn có hay đi bơi không?" },
          { speaker: "男", ja: "はい。{毎週|まいしゅう}、{月曜日|げつようび}と{木曜日|もくようび}と{土曜日|どようび}に{泳|およ}ぎます。", vi: "Có. Hằng tuần mình bơi vào thứ Hai, thứ Năm và thứ Bảy." },
        ],
        question: "おとこの ひとは いっしゅうかんに なんかい およぎますか。",
        options: ["1かい", "2かい", "3かい", "4かい"],
        answerIndex: 2,
        explanation: "Ba ngày: thứ Hai, Năm, Bảy, nên là 3 lần.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn muốn rủ bạn mình cùng chơi tennis. Bạn nói gì?",
        lines: [],
        options: ["いっしょに テニスを しませんか。", "テニスを して いましたか。", "テニスを しないで ください。"],
        answerIndex: 0,
        explanation: "「～ませんか」 dùng để rủ rê.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Ở bảo tàng, bạn muốn xin phép chụp ảnh. Bạn hỏi nhân viên thế nào?",
        lines: [],
        options: ["しゃしんを とって ください。", "しゃしんを とっても いいですか。", "しゃしんを とりましょうか。"],
        answerIndex: 1,
        explanation: "「～てもいいですか」 dùng để xin phép.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "女", ja: "{夏休|なつやす}みはどこかへ{行|い}きましたか。", vi: "Nghỉ hè bạn có đi đâu không?" },
        ],
        options: ["いいえ、どこですか。", "はい、いきたいです。", "はい、うみへいきました。"],
        answerIndex: 2,
        explanation: "Hỏi quá khứ nên đáp 「行きました」.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "男", ja: "この{歌|うた}を{知|し}っていますか。", vi: "Bạn biết bài hát này không?" },
        ],
        options: ["いいえ、しりません。", "いいえ、しっていません。", "はい、しります。"],
        answerIndex: 0,
        explanation: "Phủ định của 知っています là 知りません.",
      },
    ],
  },
};

export default lesson;