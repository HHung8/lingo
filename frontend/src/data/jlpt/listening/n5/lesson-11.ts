import { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "11",
  level: "N5",
  category: "listening",
  lessonNumber: 11,
  title: "Luyện nghe 10: Điện thoại và làm thêm",
  content: "",
  audioUrl: "",
  listening: {
    questions: [
      {
        id: "q1",
        type: "task",
        lines: [
          { speaker: "女", ja: "{田中|たなか}さんはいまいません。3{時|じ}に{帰|かえ}ります。", vi: "Anh Tanaka giờ không có đây. 3 giờ anh ấy về." },
          { speaker: "男", ja: "じゃ、3{時|じ}すぎに、もう{一度|いちど}{電話|でんわ}します。", vi: "Vậy sau 3 giờ tôi sẽ gọi lại." },
        ],
        question: "おとこの ひとは このあと どうしますか。",
        options: ["たなかさんを まつ", "もういちど でんわする", "メールを おくる", "たなかさんの うちへ いく"],
        answerIndex: 1,
        explanation: "「もう一度電話します」.",
      },
      {
        id: "q2",
        type: "task",
        lines: [
          { speaker: "男", ja: "{店長|てんちょう}、テーブルをふきました。{次|つぎ}は{何|なに}をしますか。", vi: "Quản lý, em lau bàn xong rồi. Tiếp theo làm gì ạ?" },
          { speaker: "女", ja: "お{皿|さら}は{洗|あら}わなくてもいいです。{入|い}り{口|ぐち}を{掃除|そうじ}してください。", vi: "Không cần rửa đĩa. Em quét dọn lối vào đi." },
        ],
        question: "おとこの ひとは つぎに なにを しますか。",
        options: ["テーブルを ふく", "おさらを あらう", "いりぐちを そうじする", "りょうりを つくる"],
        answerIndex: 2,
        explanation: "Bàn đã lau, đĩa không cần rửa, nên dọn lối vào.",
      },
      {
        id: "q3",
        type: "point",
        lines: [
          { speaker: "男", ja: "アルバイトは{何曜日|なんようび}ですか。", vi: "Bạn làm thêm thứ mấy?" },
          { speaker: "女", ja: "{火曜日|かようび}と{金曜日|きんようび}です。{前|まえ}は{土曜日|どようび}もしましたが、{今|いま}はしません。", vi: "Thứ Ba và thứ Sáu. Trước đây làm cả thứ Bảy nhưng giờ thì không." },
        ],
        question: "おんなの ひとは いま なんようびに アルバイトを しますか。",
        options: ["かようびと きんようび", "かようびと どようび", "きんようびと どようび", "どようびだけ"],
        answerIndex: 0,
        explanation: "Hiện giờ chỉ làm thứ Ba và thứ Sáu.",
      },
      {
        id: "q4",
        type: "point",
        lines: [
          { speaker: "女", ja: "{会社|かいしゃ}の{電話番号|でんわばんごう}は{何番|なんばん}ですか。", vi: "Số điện thoại công ty là bao nhiêu?" },
          { speaker: "男", ja: "325の4796です。", vi: "Là 325-4796." },
        ],
        question: "でんわばんごうは なんばんですか。",
        options: ["325-4769", "352-4796", "352-4769", "325-4796"],
        answerIndex: 3,
        explanation: "さんにーごの よんななきゅうろく: 325-4796.",
      },
      {
        id: "q5",
        type: "utterance",
        situation: "Bạn gọi điện đến nhà bạn mình, người mẹ nghe máy. Bạn muốn gặp bạn ấy thì nói gì?",
        lines: [],
        options: ["はなこさんは いますか。", "はなこさんですよ。", "はなこさんに なりますか。"],
        answerIndex: 0,
        explanation: "Hỏi ai đó có nhà không: 「～さんはいますか」.",
      },
      {
        id: "q6",
        type: "utterance",
        situation: "Bạn đến chỗ làm thêm muộn. Bạn nói gì với quản lý?",
        lines: [],
        options: ["おまたせしますか。", "おそくなって、すみません。", "おさきに しつれいします。"],
        answerIndex: 1,
        explanation: "Xin lỗi vì đến muộn: 「遅くなって、すみません」.",
      },
      {
        id: "q7",
        type: "response",
        lines: [
          { speaker: "男", ja: "もしもし、{木村|きむら}さんですか。", vi: "A lô, có phải anh/chị Kimura không?" },
        ],
        options: ["いいえ、きむらさんをください。", "はい、はじめてです。", "はい、そうです。"],
        answerIndex: 2,
        explanation: "Xác nhận: 「はい、そうです」.",
      },
      {
        id: "q8",
        type: "response",
        lines: [
          { speaker: "女", ja: "これ、コピーをお{願|ねが}いします。", vi: "Photo giúp chị cái này nhé." },
        ],
        options: ["はい、わかりました。", "いいえ、どういたしまして。", "はい、おねがいします。"],
        answerIndex: 0,
        explanation: "Nhận việc: 「はい、わかりました」.",
      },
    ],
  },
};

export default lesson;