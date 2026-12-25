import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "18",
  level: "N5",
  category: "listening",
  lessonNumber: 18,
  title: "Luyện nghe 17: Đề ôn tổng hợp 2",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "男", ja: "{会議|かいぎ}の{部屋|へや}に{何|なに}を{持|も}っていきますか。", vi: "Em cần mang gì đến phòng họp ạ?" },
          { speaker: "女", ja: "お{茶|ちゃ}をお{願|ねが}いします。{紙|かみ}はもう{部屋|へや}にあります。", vi: "Mang trà giúp chị. Giấy thì có sẵn trong phòng rồi." },
        ],
        question: "おとこの ひとは なにを もっていきますか。",
        options: ["かみ", "おちゃ", "ペン", "いす"],
        answerIndex: 1,
        explanation: "Giấy đã có, chỉ mang trà.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "女", ja: "{晩|ばん}ご{飯|はん}の{前|まえ}に、おふろに{入|はい}りますか。", vi: "Anh tắm trước bữa tối không?" },
          { speaker: "男", ja: "いいえ、おふろはあとで{入|はい}ります。{先|さき}に{犬|いぬ}と{散歩|さんぽ}します。", vi: "Không, tắm để sau. Anh dắt chó đi dạo trước." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["おふろに はいる", "ばんごはんを たべる", "いぬと さんぽする", "ねる"],
        answerIndex: 2,
        explanation: "「先に犬と散歩します」.",
      },
      {
        id: "q3",
        type: "task",
        lines: [
          { speaker: "男", ja: "この{薬|くすり}を{飲|の}むまえに、{何|なに}か{食|た}べたほうがいいですか。", vi: "Trước khi uống thuốc này tôi có nên ăn gì không?" },
          { speaker: "女", ja: "はい。{何|なに}か{食|た}べてから{飲|の}んでください。", vi: "Có. Ăn gì đó rồi hãy uống." },
        ],
        question: "おとこの ひとは はじめに なにを しますか。",
        options: ["くすりを のむ", "ねる", "みずを かう", "なにか たべる"],
        answerIndex: 3,
        explanation: "「何か食べてから飲んでください」.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "女", ja: "{誰|だれ}と{映画|えいが}を{見|み}ましたか。", vi: "Bạn xem phim với ai?" },
          { speaker: "男", ja: "{兄|あに}と{行|い}きたかったんですが、{兄|あに}は{忙|いそが}しかったですから、{一人|ひとり}で{見|み}ました。", vi: "Mình muốn đi với anh trai, nhưng anh bận nên xem một mình." },
        ],
        question: "おとこの ひとは だれと えいがを みましたか。",
        options: ["ひとりで みた", "あにと みた", "ともだちと みた", "かぞくと みた"],
        answerIndex: 0,
        explanation: "「一人で見ました」.",
      },
      {
        id: "q5",
        type: "point",
        lines: [
          { speaker: "男", ja: "そのシャツ、いいですね。{青|あお}が{好|す}きですか。", vi: "Áo đẹp đấy. Bạn thích màu xanh à?" },
          { speaker: "女", ja: "{青|あお}も{好|す}きですが、いちばん{好|す}きなのは{白|しろ}です。", vi: "Xanh cũng thích, nhưng thích nhất là trắng." },
        ],
        question: "おんなの ひとが いちばん すきな いろは なんですか。",
        options: ["あお", "しろ", "あか", "くろ"],
        answerIndex: 1,
        explanation: "「いちばん好きなのは白」.",
      },
      {
        id: "q6",
        type: "point",
        lines: [
          { speaker: "女", ja: "{日本語|にほんご}の{勉強|べんきょう}はどのぐらいしましたか。", vi: "Bạn học tiếng Nhật bao lâu rồi?" },
          { speaker: "男", ja: "{国|くに}で{半年|はんとし}、{日本|にほん}で{半年|はんとし}です。", vi: "Nửa năm ở nước mình, nửa năm ở Nhật." },
        ],
        question: "おとこの ひとは ぜんぶで どのぐらい べんきょうしましたか。",
        options: ["はんとし", "いちねんはん", "いちねん", "にねん"],
        answerIndex: 2,
        explanation: "Nửa năm + nửa năm = 1 năm.",
      },
      {
        id: "q7",
        type: "utterance",
        situation: "Đến giờ đi ngủ, bạn chào người trong nhà thế nào?",
        lines: [],
        options: ["おやすみなさい。", "おはようございます。", "こんにちは。"],
        answerIndex: 0,
        explanation: "Trước khi ngủ nói 「おやすみなさい」.",
      },
      {
        id: "q8",
        type: "utterance",
        situation: "Bạn lỡ giẫm vào chân người khác trên tàu. Bạn nói gì?",
        lines: [],
        options: ["おだいじに。", "すみません。", "おめでとうございます。"],
        answerIndex: 1,
        explanation: "Xin lỗi: 「すみません」.",
      },
      {
        id: "q9",
        type: "utterance",
        situation: "Bạn muốn thầy giáo nói chậm hơn. Bạn nói gì?",
        lines: [],
        options: ["ゆっくり はなしましょうか。", "ゆっくり はなしましたね。", "もう すこし ゆっくり はなして ください。"],
        answerIndex: 2,
        explanation: "Nhờ người khác: 「～てください」.",
      },
      {
        id: "q10",
        type: "response",
        lines: [
          { speaker: "女", ja: "お{仕事|しごと}は{何|なん}ですか。", vi: "Bạn làm nghề gì?" },
        ],
        options: ["かいしゃいんです。", "くじからです。", "とうきょうにあります。"],
        answerIndex: 0,
        explanation: "Hỏi nghề nghiệp.",
      },
      {
        id: "q11",
        type: "response",
        lines: [
          { speaker: "男", ja: "ここで{写真|しゃしん}をとってもいいですか。", vi: "Tôi chụp ảnh ở đây được không?" },
        ],
        options: ["はい、とりませんでした。", "すみません、ここはちょっと……。", "いいえ、どういたしまして。"],
        answerIndex: 1,
        explanation: "「ここはちょっと」 là từ chối khéo.",
      },
      {
        id: "q12",
        type: "response",
        lines: [
          { speaker: "女", ja: "いつ{国|くに}へ{帰|かえ}りますか。", vi: "Khi nào bạn về nước?" },
        ],
        options: ["ひこうきでかえります。", "かぞくとかえります。", "らいげつです。"],
        answerIndex: 2,
        explanation: "いつ hỏi thời điểm.",
      },
    ],
  },
};

export default lesson;