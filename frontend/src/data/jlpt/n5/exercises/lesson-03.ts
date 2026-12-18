import type { ExerciseQuestion, ExerciseSection, JlptContentLesson } from "../../../../types";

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

const readingPassage = `デパートの案内

ここはデパートです。トイレはあちらです。

ワインの売り場は地下1階です。ネクタイの売り場は2階です。

くつの売り場は1階です。このくつはイタリアのくつです。5,000円です。`;

const sections: ExerciseSection[] = [
  section("multipleChoice", "Dạng 1 · Chọn đáp án đúng", [
    question("食堂は（　）ですか。B：あそこです。", {
      options: ["何", "どこ", "だれ", "いくら"],
      answerIndex: 1,
      explanation: "どこ là từ để hỏi địa điểm. Câu trả lời あそこです cho biết vị trí.",
    }),
    question("A：トイレはどこですか。B：（　）です。（vị trí xa cả người nói lẫn người nghe）", {
      options: ["ここ", "そこ", "あそこ", "どこ"],
      answerIndex: 2,
      explanation: "あそこ chỉ nơi xa cả người nói lẫn người nghe.",
    }),
    question("「ここ」の丁寧な言い方はどれですか。", {
      options: ["そちら", "こちら", "あちら", "どちら"],
      answerIndex: 1,
      explanation: "こちら/そちら/あちら/どちら là dạng lịch sự của ここ/そこ/あそこ/どこ.",
    }),
    question("A：これは（　）ですか。B：3,000円です。", {
      options: ["何", "どこ", "だれ", "いくら"],
      answerIndex: 3,
      explanation: "いくら là từ để hỏi giá tiền.",
    }),
    question("A：あの人は（　）ですか。B：ミラーさんです。", {
      options: ["どこ", "いくら", "だれ", "何"],
      answerIndex: 2,
      explanation: "だれ là từ để hỏi “ai”.",
    }),
    question("A：受付はどこですか。B：（　）です。（vị trí gần người nói）", {
      options: ["そこ", "あそこ", "ここ", "どこ"],
      answerIndex: 2,
      explanation: "ここ chỉ nơi gần người nói.",
    }),
    question("これはイタリア（　）くつです。", {
      options: ["は", "の", "も", "か"],
      answerIndex: 1,
      explanation: "の nối quốc gia với sản phẩm, cho biết xuất xứ (giày của Ý).",
    }),
    question("ワインの売り場は（　）ですか。B：地下1階です。", {
      options: ["何", "何階", "いくら", "どこの"],
      answerIndex: 1,
      explanation: "何階 dùng để hỏi “tầng mấy”.",
    }),
  ]),
  section("fillBlank", "Dạng 2 · Điền từ thích hợp", [
    question("A：トイレは（_____）ですか。B：あそこです。", {
      answer: "どこ",
    }),
    question("A：これは（_____）ですか。B：1,500円です。", {
      answer: "いくら",
      explanation: "Hỏi giá tiền dùng いくら.",
    }),
    question("A：この時計はどこ（_____）時計ですか。B：日本の時計です。", {
      answer: "の",
      explanation: "どこの + danh từ hỏi xuất xứ, nơi sản xuất.",
    }),
    question("A：すみません、受付はどちらですか。B：（_____）です。（hướng xa cả hai người, lịch sự）", {
      answer: "あちら",
    }),
    question("A：あの人は（_____）ですか。B：ミラーさんです。", {
      answer: "だれ",
      acceptedAnswers: ["誰"],
    }),
    question("A：ネクタイの売り場は何階ですか。B：2（_____）です。", {
      answer: "階",
      acceptedAnswers: ["かい"],
      explanation: "階 là hậu tố đếm tầng (2階 = tầng 2).",
    }),
  ]),
  section("sentenceOrder", "Dạng 3 · Sắp xếp câu", [
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ここは食堂です",
      tokens: ["食堂", "ここ", "です", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "トイレはどこですか",
      tokens: ["ですか", "トイレ", "どこ", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "事務所はあそこです",
      tokens: ["あそこ", "事務所", "です", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "これはイタリアのくつです",
      tokens: ["の", "これ", "イタリア", "くつ", "です", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "このネクタイはいくらですか",
      tokens: ["ですか", "この", "ネクタイ", "いくら", "は"],
    }),
    question("Sắp xếp các từ thành câu hoàn chỉnh.", {
      answer: "ワインの売り場は地下です",
      tokens: ["の", "ワイン", "売り場", "は", "地下", "です"],
    }),
  ]),
  section("translation", "Dạng 4 · Dịch câu Việt sang Nhật", [
    question("Đây là phòng họp.", {
      answer: "ここは会議室です。",
    }),
    question("Nhà vệ sinh ở đâu?", {
      answer: "トイレはどこですか。",
      acceptedAnswers: ["トイレはどこですか？"],
    }),
    question("Đây là giày của Ý.", {
      answer: "これはイタリアのくつです。",
      acceptedAnswers: ["これはイタリアの靴です。", "このくつはイタリアのです。", "この靴はイタリアのです。"],
    }),
    question("Cái cà vạt này bao nhiêu tiền?", {
      answer: "このネクタイはいくらですか。",
      acceptedAnswers: ["このネクタイはいくらですか？"],
    }),
    question("Quầy bán rượu vang ở tầng hầm 1.", {
      answer: "ワインの売り場は地下1階です。",
      acceptedAnswers: ["ワインの売り場は地下一階です。"],
    }),
  ]),
  section("reading", "Dạng 5 · Đọc hiểu", [
    question("トイレはどこですか。", {
      options: ["あそこ", "あちら", "こちら"],
      answerIndex: 1,
      explanation: "Đoạn văn nói トイレはあちらです。",
    }),
    question("ワインの売り場は何階ですか。", {
      options: ["地下1階", "1階", "2階"],
      answerIndex: 0,
      explanation: "Đoạn văn nói ワインの売り場は地下1階です。",
    }),
    question("ネクタイの売り場は何階ですか。", {
      options: ["地下1階", "1階", "2階"],
      answerIndex: 2,
      explanation: "Đoạn văn nói ネクタイの売り場は2階です。",
    }),
    question("このくつはどこのくつですか。", {
      options: ["日本のくつ", "イタリアのくつ", "アメリカのくつ"],
      answerIndex: 1,
      explanation: "Đoạn văn nói このくつはイタリアのくつです。",
    }),
    question("このくつはいくらですか。", {
      options: ["3,000円", "5,000円", "8,000円"],
      answerIndex: 1,
      explanation: "Đoạn văn nói 5,000円です。",
    }),
  ], readingPassage),
];

const lesson: JlptContentLesson = {
  id: "3",
  level: "N5",
  category: "exercises",
  lessonNumber: 3,
  title: "Ngữ pháp bài 3 · Luyện tập tổng hợp",
  content: "",
  audioUrl: "",
  exerciseSet: { sections },
};

export default lesson;