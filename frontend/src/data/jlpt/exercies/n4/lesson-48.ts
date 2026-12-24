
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
  return {
    kind,
    title,
    questions,
    passage,
  };
}

const readingPassage = `
私は日本の会社で働いています。

毎朝、部長は社員に仕事の予定を説明します。

先週、部長は私に新しい仕事をさせました。
私は初めての仕事だったので、少し心配でした。
でも、部長は「わからないことがあったら、何でも聞きなさい」と言ってくれました。

昨日、子どもが熱を出しました。
妻は子どもを病院へ連れて行きました。
医者は子どもに薬を飲ませて、ゆっくり休ませるように言いました。

今日は午後から日本語の授業があります。
先生に少し早く帰らせていただけませんかとお願いするつもりです。
授業が終わったら、家族と一緒に病院へ行きます。
`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Phần 1 · Chọn đáp án đúng", [
    question("母は子どもを学校へ（　　　）。", {
      options: ["行きました", "行かせました", "行かれました", "行きさせました"],
      answerIndex: 1,
      answer: "行かせました",
      explanation:
        "行く là động từ nhóm I. Thể sai khiến: 行く → 行かせる. 母は子どもを学校へ行かせました: Mẹ cho con đi học.",
    }),
    question("先生は学生に本を（　　　）。", {
      options: ["読ませました", "読まれました", "読みました", "読ませられました"],
      answerIndex: 0,
      answer: "読ませました",
      explanation:
        "読ませる là thể sai khiến của 読む. Với động từ chỉ hoạt động mà người được sai khiến thực hiện, người đó thường đi với trợ từ に.",
    }),
    question("母は私を買い物に（　　　）。", {
      options: ["行かせました", "行かれました", "行きました", "行かせられました"],
      answerIndex: 0,
      answer: "行かせました",
      explanation:
        "行く → 行かせる. 母は私を買い物に行かせました: Mẹ bảo/cho tôi đi mua sắm.",
    }),
    question("部長は社員に資料を（　　　）。", {
      options: ["作らせました", "作られました", "作りました", "作りさせました"],
      answerIndex: 0,
      answer: "作らせました",
      explanation:
        "作る → 作らせる. 部長は社員に資料を作らせました: Trưởng phòng yêu cầu nhân viên làm tài liệu.",
    }),
    question("先生は学生に漢字を（　　　）。", {
      options: ["書かせました", "書かれました", "書きました", "書かせられました"],
      answerIndex: 0,
      answer: "書かせました",
      explanation:
        "書く → 書かせる. Câu có nghĩa: Giáo viên bắt/cho học sinh viết chữ Hán.",
    }),
    question("子どもが泣いていたので、母は子どもを（　　　）。", {
      options: ["笑いました", "笑わせました", "笑われました", "笑いさせました"],
      answerIndex: 1,
      answer: "笑わせました",
      explanation:
        "笑う → 笑わせる. Thể sai khiến có thể diễn tả việc làm cho ai đó thực hiện hành động hoặc rơi vào trạng thái nào đó.",
    }),
    question("先生、今日は早く帰らせて（　　　）か。", {
      options: ["いただけません", "くださいません", "もらいません", "あげません"],
      answerIndex: 0,
      answer: "いただけません",
      explanation:
        "～させていただけませんか là cách nói lịch sự khi xin phép được làm gì. 帰らせていただけませんか: Thầy/cô có thể cho phép em về sớm được không ạ?",
    }),
    question("母は弟に野菜を（　　　）。", {
      options: ["食べさせました", "食べられました", "食べました", "食べさせられました"],
      answerIndex: 0,
      answer: "食べさせました",
      explanation:
        "食べる → 食べさせる. 母は弟に野菜を食べさせました: Mẹ bắt/cho em trai ăn rau.",
    }),
    question("先生は学生に毎日漢字を勉強（　　　）。", {
      options: ["しなさいました", "させました", "されました", "なりました"],
      answerIndex: 1,
      answer: "させました",
      explanation:
        "勉強する → 勉強させる. 先生は学生に毎日漢字を勉強させました: Giáo viên yêu cầu học sinh học chữ Hán mỗi ngày.",
    }),
    question("「早く寝（　　　）」は、親が子どもに言う言葉です。", {
      options: ["なさい", "ください", "しましょう", "そうです"],
      answerIndex: 0,
      answer: "なさい",
      explanation:
        "～なさい được dùng để đưa ra yêu cầu hoặc chỉ dẫn, thường từ người lớn hoặc người có vị trí cao hơn nói với người dưới.",
    }),
  ]),

  section("fillBlank", "Phần 2 · Điền từ thích hợp", [
    question("母は毎朝、子どもを早く起き＿＿＿＿。", {
      answer: "させます",
      acceptedAnswers: ["させます"],
      explanation: "起きる → 起きさせる → 起きさせます: Mẹ bắt/cho con dậy sớm mỗi sáng.",
    }),
    question("先生は学生に作文を＿＿＿＿。", {
      answer: "書かせました",
      acceptedAnswers: ["書かせました"],
      explanation: "書く → 書かせる. Giáo viên đã yêu cầu học sinh viết bài văn.",
    }),
    question("父は弟に部屋を掃除＿＿＿＿。", {
      answer: "させました",
      acceptedAnswers: ["させました"],
      explanation: "掃除する → 掃除させる: Bố bắt/cho em trai dọn phòng.",
    }),
    question("子どもに好きなものを＿＿＿＿ください。", {
      answer: "選ばせて",
      acceptedAnswers: ["選ばせて"],
      explanation: "選ぶ → 選ばせる. ～させてください: Xin hãy cho phép ai đó làm gì. Ở đây là xin hãy để trẻ tự chọn thứ mình thích.",
    }),
    question("先生は学生に教室で静かに＿＿＿＿。", {
      answer: "させました",
      acceptedAnswers: ["させました"],
      explanation: "静かにする → 静かにさせる: Giáo viên yêu cầu học sinh giữ yên lặng trong lớp.",
    }),
    question("先生の話では、田中さんは来月国へ帰る＿＿＿＿です。", {
      answer: "そう",
      acceptedAnswers: ["そう"],
      explanation: "～そうです ở đây là mẫu truyền đạt thông tin nghe được: Theo lời thầy/cô, nghe nói anh Tanaka tháng sau sẽ về nước.",
    }),
    question("母は妹にピアノを練習＿＿＿＿。", {
      answer: "させています",
      acceptedAnswers: ["させています"],
      explanation: "練習する → 練習させる. ～させています diễn tả việc mẹ đang cho/bắt em gái luyện đàn thường xuyên.",
    }),
    question("すみません、少し休ませて＿＿＿＿か。", {
      answer: "いただけません",
      acceptedAnswers: ["いただけません"],
      explanation: "～させていただけませんか là cách xin phép lịch sự: Xin phép cho tôi nghỉ một lát được không ạ?",
    }),
  ]),

  section("sentenceOrder", "Phần 3 · Sắp xếp câu", [
    question("Sắp xếp thành câu đúng: Mẹ cho con xem phim.", {
      tokens: ["母は", "子どもに", "映画を", "見させました。"],
      answer: "母は子どもに映画を見させました。",
      acceptedAnswers: ["母は子どもに映画を見させました。"],
      explanation:
        "母は + 子どもに + 映画を + 見させました. 見る → 見させる.",
    }),
    question("Sắp xếp thành câu đúng: Giáo viên yêu cầu học sinh đọc sách.", {
      tokens: ["先生は", "学生に", "本を", "読ませました。"],
      answer: "先生は学生に本を読ませました。",
      acceptedAnswers: ["先生は学生に本を読ませました。"],
      explanation:
        "先生は学生に本を読ませました: Giáo viên yêu cầu học sinh đọc sách.",
    }),
    question("Sắp xếp thành câu đúng: Bố cho em trai đi chơi.", {
      tokens: ["父は", "弟を", "遊びに", "行かせました。"],
      answer: "父は弟を遊びに行かせました。",
      acceptedAnswers: ["父は弟を遊びに行かせました。"],
      explanation:
        "父は弟を遊びに行かせました: Bố cho em trai đi chơi. Với động từ chỉ sự di chuyển như 行く, người được sai khiến thường dùng を.",
    }),
    question("Sắp xếp thành câu đúng: Xin hãy để tôi nói.", {
      tokens: ["私に", "話させて", "ください。"],
      answer: "私に話させてください。",
      acceptedAnswers: ["私に話させてください。"],
      explanation:
        "～させてください: Xin hãy cho phép tôi làm gì. 私に話させてください: Xin hãy để tôi nói.",
    }),
    question("Sắp xếp thành câu đúng: Trưởng phòng đã cho nhân viên nghỉ.", {
      tokens: ["部長は", "社員を", "休ませました。"],
      answer: "部長は社員を休ませました。",
      acceptedAnswers: ["部長は社員を休ませました。"],
      explanation:
        "休む → 休ませる. 部長は社員を休ませました: Trưởng phòng cho nhân viên nghỉ.",
    }),
    question("Sắp xếp thành câu đúng: Mẹ bảo tôi dọn phòng.", {
      tokens: ["母は", "私に", "部屋を", "掃除させました。"],
      answer: "母は私に部屋を掃除させました。",
      acceptedAnswers: ["母は私に部屋を掃除させました。"],
      explanation:
        "掃除する → 掃除させる. Người thực hiện hành động 掃除する đi với trợ từ に.",
    }),
    question("Sắp xếp thành câu đúng: Thầy/cô có thể cho phép em về sớm được không ạ?", {
      tokens: ["先生、", "早く", "帰らせて", "いただけませんか。"],
      answer: "先生、早く帰らせていただけませんか。",
      acceptedAnswers: ["先生、早く帰らせていただけませんか。"],
      explanation:
        "帰らせていただけませんか là cách xin phép lịch sự, khiêm nhường.",
    }),
  ]),

  section("translation", "Phần 4 · Dịch Việt sang Nhật", [
    question("Mẹ bắt em trai ăn rau.", {
      answer: "母は弟に野菜を食べさせました。",
      acceptedAnswers: [
        "母は弟に野菜を食べさせました。",
        "母は弟に野菜を食べさせました",
      ],
      explanation: "食べる → 食べさせる. Người được yêu cầu thực hiện hành động đi với trợ từ に.",
    }),
    question("Giáo viên cho học sinh nghỉ giải lao.", {
      answer: "先生は学生を休ませました。",
      acceptedAnswers: [
        "先生は学生を休ませました。",
        "先生は学生を休ませました",
      ],
      explanation: "休む → 休ませる. Câu có nghĩa giáo viên cho học sinh nghỉ.",
    }),
    question("Bố cho em trai đi chơi.", {
      answer: "父は弟を遊びに行かせました。",
      acceptedAnswers: [
        "父は弟を遊びに行かせました。",
        "父は弟を遊びに行かせました",
      ],
      explanation: "行く → 行かせる. Với động từ chỉ sự di chuyển, người được sai khiến thường đi với を.",
    }),
    question("Xin hãy để tôi tự làm.", {
      answer: "私に自分でやらせてください。",
      acceptedAnswers: [
        "私に自分でやらせてください。",
        "私に自分でやらせてください",
      ],
      explanation: "やる → やらせる. ～させてください dùng để xin phép được làm việc gì.",
    }),
    question("Mẹ bắt tôi học tiếng Nhật mỗi ngày.", {
      answer: "母は私に毎日日本語を勉強させます。",
      acceptedAnswers: [
        "母は私に毎日日本語を勉強させます。",
        "母は私に毎日日本語を勉強させます",
      ],
      explanation: "勉強する → 勉強させる. 母は私に毎日日本語を勉強させます: Mẹ bắt tôi học tiếng Nhật mỗi ngày.",
    }),
    question("Thầy/cô có thể cho phép em sử dụng máy tính được không ạ?", {
      answer: "先生、コンピューターを使わせていただけませんか。",
      acceptedAnswers: [
        "先生、コンピューターを使わせていただけませんか。",
        "先生、コンピューターを使わせていただけませんか",
      ],
      explanation: "使う → 使わせる. ～させていただけませんか là cách xin phép lịch sự.",
    }),
    question("Hãy đọc bài này.", {
      answer: "この文章を読みなさい。",
      acceptedAnswers: [
        "この文章を読みなさい。",
        "この文章を読みなさい",
      ],
      explanation: "～なさい gắn với dạng bỏ ます của động từ: 読みます → 読みなさい.",
    }),
  ]),

  section("reading", "Phần 5 · Đọc hiểu", [
    question("筆者はどこで働いていますか。", {
      options: [
        "日本の会社",
        "日本の学校",
        "病院",
        "銀行",
      ],
      answerIndex: 0,
      answer: "日本の会社",
      explanation: "Đoạn đầu có câu「私は日本の会社で働いています。」: Người viết làm việc tại một công ty Nhật Bản.",
    }),
    question("毎朝、部長は社員に何をしますか。", {
      options: [
        "日本語を教えます",
        "仕事の予定を説明します",
        "薬を飲ませます",
        "掃除をさせます",
      ],
      answerIndex: 1,
      answer: "仕事の予定を説明します",
      explanation: "Đoạn văn viết「部長は社員に仕事の予定を説明します。」: Trưởng phòng giải thích kế hoạch công việc cho nhân viên.",
    }),
    question("先週、部長は筆者に何をさせましたか。", {
      options: [
        "新しい仕事",
        "料理",
        "日本語の勉強",
        "部屋の掃除",
      ],
      answerIndex: 0,
      answer: "新しい仕事",
      explanation: "Đoạn văn viết「部長は私に新しい仕事をさせました。」: Trưởng phòng giao cho người viết một công việc mới.",
    }),
    question("部長は筆者に何と言いましたか。", {
      options: [
        "早く帰りなさい",
        "薬を飲みなさい",
        "何でも聞きなさい",
        "会社を休みなさい",
      ],
      answerIndex: 2,
      answer: "何でも聞きなさい",
      explanation: "Trưởng phòng nói「わからないことがあったら、何でも聞きなさい」: Nếu có điều gì không hiểu thì hãy hỏi bất cứ điều gì.",
    }),
    question("昨日、子どもはどうしましたか。", {
      options: [
        "学校へ行きました",
        "熱を出しました",
        "仕事をしました",
        "日本語を勉強しました",
      ],
      answerIndex: 1,
      answer: "熱を出しました",
      explanation: "Đoạn văn viết「昨日、子どもが熱を出しました。」: Hôm qua đứa trẻ bị sốt.",
    }),
    question("医者は子どもに何をさせるように言いましたか。", {
      options: [
        "外で遊ばせる",
        "学校へ行かせる",
        "薬を飲ませて、ゆっくり休ませる",
        "毎日勉強させる",
      ],
      answerIndex: 2,
      answer: "薬を飲ませて、ゆっくり休ませる",
      explanation: "Bác sĩ dặn cho trẻ uống thuốc và nghỉ ngơi thật thoải mái.",
    }),
    question("筆者は先生に何をお願いするつもりですか。", {
      options: [
        "授業を休ませてほしい",
        "少し早く帰らせてほしい",
        "日本語を教えてほしい",
        "家族を病院へ連れて行ってほしい",
      ],
      answerIndex: 1,
      answer: "少し早く帰らせてほしい",
      explanation: "Đoạn cuối viết「先生に少し早く帰らせていただけませんかとお願いするつもりです。」: Người viết dự định xin phép thầy/cô cho về sớm một chút.",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "48",
  level: "N5",
  category: "exercises",
  lessonNumber: 48,
  title: "Ngữ pháp bài 48 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: {
    sections,
  },
};

export default lesson;
