
import type {
  ExerciseQuestion,
  ExerciseSection,
  JlptContentLesson,
} from "../../../../types";

function question(
  prompt: string,
  values: Partial<Omit<ExerciseQuestion, "prompt">> = {},
): ExerciseQuestion {
  return {
    prompt,
    options: [],
    answerIndex: 0,
    answer: "",
    acceptedAnswers: [],
    tokens: [],
    explanation: "",
    ...values,
  };
}

function section(
  kind: ExerciseSection["kind"],
  title: string,
  questions: ExerciseQuestion[],
  passage = "",
): ExerciseSection {
  return { kind, title, questions, passage };
}

const readingPassage = `
わたしは日本へ来たとき、日本語があまり話せませんでした。
日本人の友達と話すことも難しかったです。
でも、日本語が上手になるように、毎日新しい言葉を覚えています。
また、忘れないように、覚えた言葉をノートに書いています。

最初は日本語のニュースが全然わかりませんでしたが、
毎日聞いているうちに、少しずつわかるようになりました。
今は簡単なニュースなら、だいたい理解できます。

健康のために、毎朝早く起きて、30分ぐらい歩くようにしています。
忙しい日も、できるだけ運動するようにしています。
それから、夜遅く食べないようにしています。

これからも日本語を勉強して、
日本人ともっと自由に話せるようになりたいです。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("毎日練習して、日本語が話せる（　　　）。", {
      options: ["ようになりました", "ようにしました", "ことにしました", "ためになりました"],
      answerIndex: 0,
      answer: "ようになりました",
      explanation:
        "～ようになりました diễn tả sự thay đổi khả năng: đã trở nên có thể nói tiếng Nhật.",
    }),
    question("健康のために、毎朝歩く（　　　）しています。", {
      options: ["ことを", "ように", "ために", "そうに"],
      answerIndex: 1,
      answer: "ように",
      explanation:
        "～ようにしています diễn tả việc cố gắng duy trì một thói quen.",
    }),
    question("忘れない（　　　）、メモしておきます。", {
      options: ["ために", "ように", "ので", "のに"],
      answerIndex: 1,
      answer: "ように",
      explanation:
        "忘れないように: để không quên. Dùng thể phủ định trước ように để diễn tả mục đích.",
    }),
    question("最近、あまりお酒を飲まなく（　　　）。", {
      options: ["しました", "なりました", "あります", "います"],
      answerIndex: 1,
      answer: "なりました",
      explanation:
        "～なくなりました diễn tả sự thay đổi: đã không còn làm việc gì đó nữa.",
    }),
    question("毎日漢字を覚える（　　　）しています。", {
      options: ["ように", "そうに", "ためで", "ことが"],
      answerIndex: 0,
      answer: "ように",
      explanation:
        "Động từ thể từ điển + ようにしています: cố gắng duy trì việc làm gì.",
    }),
    question("遅れない（　　　）してください。", {
      options: ["ために", "ように", "ことに", "そうに"],
      answerIndex: 1,
      answer: "ように",
      explanation:
        "～ようにしてください: hãy chú ý hoặc cố gắng để không xảy ra việc gì.",
    }),
    question("子どものとき、泳げませんでしたが、今は泳げる（　　　）。", {
      options: ["ようにしました", "ようになりました", "ことになりました", "ためになりました"],
      answerIndex: 1,
      answer: "ようになりました",
      explanation:
        "～ようになりました diễn tả sự thay đổi khả năng từ không thể thành có thể.",
    }),
    question("健康のために、夜遅く食べない（　　　）しています。", {
      options: ["ように", "ことを", "ためで", "そうに"],
      answerIndex: 0,
      answer: "ように",
      explanation:
        "～ないようにしています: cố gắng không làm việc gì.",
    }),
    question("日本語が上手に話せる（　　　）、毎日練習しています。", {
      options: ["ように", "ようで", "ためで", "ことに"],
      answerIndex: 0,
      answer: "ように",
      explanation:
        "Động từ thể khả năng + ように: luyện tập để có thể đạt được mục tiêu.",
    }),
    question("先生は学生に、毎日復習する（　　　）言いました。", {
      options: ["ように", "ために", "ことを", "そうに"],
      answerIndex: 0,
      answer: "ように",
      explanation:
        "～ように言います: nói hoặc yêu cầu ai đó làm việc gì. Ví dụ: 毎日復習するように言いました.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("毎日勉強して、漢字が読める＿＿＿＿なりました。", {
      answer: "ように",
      acceptedAnswers: ["ように"],
      explanation: "読めるようになりました: đã trở nên có thể đọc được chữ Hán.",
    }),
    question("健康のために、毎朝運動する＿＿＿＿しています。", {
      answer: "ように",
      acceptedAnswers: ["ように"],
      explanation: "運動するようにしています: cố gắng duy trì thói quen tập thể dục.",
    }),
    question("忘れ＿＿＿＿ように、カレンダーに書きます。", {
      answer: "ない",
      acceptedAnswers: ["ない"],
      explanation: "忘れないように: để không quên. Dùng thể ない + ように.",
    }),
    question("最近、甘い物を食べ＿＿＿＿なりました。", {
      answer: "なく",
      acceptedAnswers: ["なく"],
      explanation: "食べなくなりました: đã không còn ăn đồ ngọt nữa.",
    }),
    question("先生の話がよく聞こえる＿＿＿＿、前の席に座ります。", {
      answer: "ように",
      acceptedAnswers: ["ように"],
      explanation: "聞こえるように: để có thể nghe rõ.",
    }),
    question("毎日早く寝る＿＿＿＿してください。", {
      answer: "ように",
      acceptedAnswers: ["ように"],
      explanation: "～ようにしてください: hãy cố gắng thực hiện điều gì.",
    }),
    question("日本語で自分の意見が言える＿＿＿＿なりたいです。", {
      answer: "ように",
      acceptedAnswers: ["ように"],
      explanation: "言えるようになりたい: muốn trở nên có thể nói được.",
    }),
    question("遅刻し＿＿＿＿ように、早く家を出ます。", {
      answer: "ない",
      acceptedAnswers: ["ない"],
      explanation: "遅刻しないように: để không đến muộn.",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp: Tôi cố gắng mỗi ngày học tiếng Nhật.", {
      tokens: ["毎日", "日本語を", "勉強する", "ように", "しています。"],
      answer: "毎日日本語を勉強するようにしています。",
      explanation: "毎日日本語を勉強するようにしています。: Tôi cố gắng duy trì việc học tiếng Nhật mỗi ngày.",
    }),
    question("Sắp xếp: Tôi đã có thể đọc được chữ Hán.", {
      tokens: ["漢字が", "読める", "ように", "なりました。"],
      answer: "漢字が読めるようになりました。",
      explanation: "Động từ thể khả năng + ようになりました diễn tả sự thay đổi khả năng.",
    }),
    question("Sắp xếp: Để không quên, tôi viết vào sổ tay.", {
      tokens: ["忘れないように", "手帳に", "書きます。"],
      answer: "忘れないように手帳に書きます。",
      explanation: "忘れないように: để không quên.",
    }),
    question("Sắp xếp: Gần đây tôi không còn uống cà phê nữa.", {
      tokens: ["最近", "コーヒーを", "飲まなく", "なりました。"],
      answer: "最近コーヒーを飲まなくなりました。",
      explanation: "飲まなくなりました: đã không còn uống nữa.",
    }),
    question("Sắp xếp: Hãy cố gắng không nghỉ học.", {
      tokens: ["学校を", "休まないように", "してください。"],
      answer: "学校を休まないようにしてください。",
      explanation: "休まないようにしてください: hãy cố gắng đừng nghỉ học.",
    }),
    question("Sắp xếp: Tôi luyện tập mỗi ngày để có thể nói tiếng Nhật.", {
      tokens: ["日本語が", "話せるように", "毎日", "練習しています。"],
      answer: "日本語が話せるように毎日練習しています。",
      explanation: "話せるように: để có thể nói được.",
    }),
    question("Sắp xếp: Tôi cố gắng không ăn khuya.", {
      tokens: ["夜遅く", "食べないように", "しています。"],
      answer: "夜遅く食べないようにしています。",
      explanation: "食べないようにしています: cố gắng duy trì việc không ăn.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Tôi đã có thể nói tiếng Nhật.", {
      answer: "日本語が話せるようになりました。",
      acceptedAnswers: [
        "日本語が話せるようになりました",
        "日本語を話せるようになりました。",
        "日本語を話せるようになりました",
      ],
      explanation: "話せるようになりました: đã trở nên có thể nói được.",
    }),
    question("Tôi cố gắng dậy sớm mỗi ngày.", {
      answer: "毎日早く起きるようにしています。",
      acceptedAnswers: [
        "毎日早く起きるようにしています",
        "毎朝早く起きるようにしています。",
        "毎朝早く起きるようにしています",
      ],
      explanation: "起きるようにしています: cố gắng duy trì thói quen thức dậy.",
    }),
    question("Để không quên, tôi viết vào vở.", {
      answer: "忘れないように、ノートに書きます。",
      acceptedAnswers: [
        "忘れないようにノートに書きます。",
        "忘れないようにノートに書きます",
      ],
      explanation: "忘れないように: để không quên.",
    }),
    question("Gần đây tôi không còn ăn thịt nữa.", {
      answer: "最近、肉を食べなくなりました。",
      acceptedAnswers: [
        "最近肉を食べなくなりました。",
        "最近肉を食べなくなりました",
      ],
      explanation: "食べなくなりました: đã không còn ăn nữa.",
    }),
    question("Hãy cố gắng đến đúng giờ.", {
      answer: "時間に遅れないようにしてください。",
      acceptedAnswers: [
        "時間に遅れないようにしてください",
        "遅れないようにしてください。",
        "遅れないようにしてください",
      ],
      explanation: "遅れないようにしてください: hãy cố gắng đừng đến muộn.",
    }),
    question("Tôi muốn có thể đọc được báo tiếng Nhật.", {
      answer: "日本語の新聞が読めるようになりたいです。",
      acceptedAnswers: [
        "日本語の新聞が読めるようになりたいです",
        "日本語の新聞を読めるようになりたいです。",
        "日本語の新聞を読めるようになりたいです",
      ],
      explanation: "読めるようになりたい: muốn trở nên có thể đọc được.",
    }),
    question("Tôi cố gắng không uống cà phê vào buổi tối.", {
      answer: "夜はコーヒーを飲まないようにしています。",
      acceptedAnswers: [
        "夜はコーヒーを飲まないようにしています",
        "夜コーヒーを飲まないようにしています。",
        "夜コーヒーを飲まないようにしています",
      ],
      explanation: "飲まないようにしています: cố gắng không uống.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("日本へ来たとき、筆者は日本語を上手に話せましたか。", {
      options: [
        "はい、上手に話せました。",
        "いいえ、あまり話せませんでした。",
        "少しだけ話せました。",
        "全然勉強しませんでした。",
      ],
      answerIndex: 1,
      answer: "いいえ、あまり話せませんでした。",
      explanation: "Bài đọc viết: 日本語があまり話せませんでした – lúc mới đến Nhật, tác giả không nói được tiếng Nhật tốt.",
    }),
    question("筆者は忘れないように、何をしていますか。", {
      options: [
        "友達に聞いています。",
        "毎日ニュースを見ています。",
        "覚えた言葉をノートに書いています。",
        "日本語の本を買っています。",
      ],
      answerIndex: 2,
      answer: "覚えた言葉をノートに書いています。",
      explanation: "Tác giả viết những từ đã học vào vở để không quên.",
    }),
    question("今、筆者は日本語のニュースがわかりますか。", {
      options: [
        "全然わかりません。",
        "少しもわかりません。",
        "簡単なニュースなら、だいたい理解できます。",
        "全部理解できます。",
      ],
      answerIndex: 2,
      answer: "簡単なニュースなら、だいたい理解できます。",
      explanation: "Bài đọc có câu: 今は簡単なニュースなら、だいたい理解できます。",
    }),
    question("筆者は健康のために、毎朝何をしていますか。", {
      options: [
        "30分ぐらい歩いています。",
        "毎朝泳いでいます。",
        "毎朝料理しています。",
        "毎朝日本語を教えています。",
      ],
      answerIndex: 0,
      answer: "30分ぐらい歩いています。",
      explanation: "Tác giả thức dậy sớm và đi bộ khoảng 30 phút mỗi sáng.",
    }),
    question("筆者は夜、何をしないようにしていますか。", {
      options: [
        "テレビを見ないようにしています。",
        "友達と話さないようにしています。",
        "日本語を勉強しないようにしています。",
        "遅く食べないようにしています。",
      ],
      answerIndex: 3,
      answer: "遅く食べないようにしています。",
      explanation: "Bài đọc viết: 夜遅く食べないようにしています – tác giả cố gắng không ăn khuya.",
    }),
    question("筆者はこれから、どんなことができるようになりたいですか。", {
      options: [
        "日本料理を作れるようになりたいです。",
        "日本人ともっと自由に話せるようになりたいです。",
        "日本で働けるようになりたいです。",
        "ニュースを書けるようになりたいです。",
      ],
      answerIndex: 1,
      answer: "日本人ともっと自由に話せるようになりたいです。",
      explanation: "Tác giả muốn có thể nói chuyện tự do hơn với người Nhật.",
    }),
    question("この文章の内容と合っているものはどれですか。", {
      options: [
        "筆者は毎日運動しないようにしています。",
        "筆者は日本語の勉強をやめました。",
        "筆者は毎日新しい言葉を覚えています。",
        "筆者は日本語のニュースが全然わかりません。",
      ],
      answerIndex: 2,
      answer: "筆者は毎日新しい言葉を覚えています。",
      explanation: "Bài đọc nói tác giả mỗi ngày đều học từ mới để nâng cao tiếng Nhật.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "36",
  level: "N5",
  category: "exercises",
  lessonNumber: 36,
  title: "Ngữ pháp bài 36 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
