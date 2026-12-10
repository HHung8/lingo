import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "「1」には、なにをいれますか。",
        options: ["きのう", "よる", "かいしゃ", "日よう日"],
        answerIndex: 3,
        explanation: "Bài viết: 「かいしゃの休みは、日よう日だけですから、日よう日は、することがたくさんあります」. Công ty chỉ nghỉ Chủ nhật nên vào Chủ nhật có nhiều việc phải làm.",
    },
    {
        prompt: "「2」には、なにをいれますか。",
        options: ["しかし", "それでは", "ちょうど", "じゃあ"],
        answerIndex: 0,
        explanation: "Vế trước: dọn dẹp và giặt giũ xong ngay. Vế sau: mua sắm thì tốn thời gian. Hai vế đối lập nhau nên dùng しかし (nhưng).",
    },
    {
        prompt: "「3」には、なにをいれますか",
        options: ["まで", "から", "でも", "ながら"],
        answerIndex: 1,
        explanation: "「かうものがたくさんあるからです」: câu giải thích lý do vì sao mua sắm tốn thời gian (cần mua nhiều thứ).",
    },
    {
        prompt: "「4」には、なにをいれますか。",
        options: ["とおく", "ちかく", "とおい", "ちかい"],
        answerIndex: 2,
        explanation: "「とおいけれどもやすいのです」: Kaneya ở xa nhưng rẻ. Trước けれども dùng thể thường của tính từ い (とおい), và đây là lý do người viết phải đi riêng sau khi về nhà.",
    },
];

const lesson: JlptContentLesson = {
    id: "6",
    level: "N5",
    category: "reading",
    lessonNumber: 6,
    title: "日曜日のかいもの",
    content: `わたしはかいしゃにつとめています。かいしゃの休みは、日よう日だけですから「1」は、することがたくさんあります。そうじやせんたくやかいものです。そうじとせんたくは、すぐにおわります。「2」、かいものは、時間がかかります。たいていあさ11時ごろから2時ごろまでかかります。かうものがたくさんある「3」です。はじめに、ちかくのみせに行って、やさいやくだものなど、おもいものをかいます。それからいちどいえにかえって、つぎにかるいものをかいに「カネヤ」というみせに行きます。「カネヤ」は、「4」けれどもやすいのです。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "わたしはかいしゃにつとめています。かいしゃの{休|やす}みは、{日|にち}よう{日|び}だけですから「1」は、することがたくさんあります。そうじやせんたくやかいものです。そうじとせんたくは、すぐにおわります。「2」、かいものは、{時間|じかん}がかかります。たいていあさ11{時|じ}ごろから2{時|じ}ごろまでかかります。かうものがたくさんある「3」です。",
                vi: "Tôi làm việc ở công ty. Ngày nghỉ của công ty chỉ có Chủ nhật, nên 「1」 có rất nhiều việc phải làm. Đó là dọn dẹp, giặt giũ và mua sắm. Dọn dẹp và giặt giũ thì xong ngay. 「2」 việc mua sắm thì tốn thời gian. Thường mất từ khoảng 11 giờ sáng đến khoảng 2 giờ. Đó là vì 「3」 có nhiều thứ cần mua.",
            },
            {
                ja: "はじめに、ちかくのみせに{行|い}って、やさいやくだものなど、おもいものをかいます。それからいちどいえにかえって、つぎにかるいものをかいに「カネヤ」というみせに{行|い}きます。「カネヤ」は、「4」けれどもやすいのです。",
                vi: "Trước tiên, tôi đến cửa hàng gần nhà, mua đồ nặng như rau và trái cây. Sau đó tôi về nhà một lần, rồi đi đến cửa hàng tên là \"Kaneya\" để mua đồ nhẹ. \"Kaneya\" thì 「4」 nhưng rẻ.",
            },
        ],
        vocab: [
            { word: "つとめる", reading: "つとめる", romaji: "tsutomeru", level: "N5", meanings: ["làm việc (ở công ty)"], forms: ["つとめています"] },
            { word: "休み", reading: "やすみ", romaji: "yasumi", level: "N5", pos: "HƯU", meanings: ["ngày nghỉ, kỳ nghỉ"] },
            { word: "日曜日", reading: "にちようび", romaji: "nichiyoubi", level: "N5", pos: "NHẬT DIỆU NHẬT", meanings: ["Chủ nhật"] },
            { word: "そうじ", reading: "そうじ", romaji: "souji", level: "N5", meanings: ["dọn dẹp"] },
            { word: "せんたく", reading: "せんたく", romaji: "sentaku", level: "N5", meanings: ["giặt giũ"] },
            { word: "かいもの", reading: "かいもの", romaji: "kaimono", level: "N5", meanings: ["việc mua sắm"] },
            { word: "おわる", reading: "おわる", romaji: "owaru", level: "N5", meanings: ["kết thúc, xong"], forms: ["おわります"] },
            { word: "時間", reading: "じかん", romaji: "jikan", level: "N5", pos: "THỜI GIAN", meanings: ["thời gian"] },
            { word: "かかる", reading: "かかる", romaji: "kakaru", level: "N5", meanings: ["tốn (thời gian, tiền)"] },
            { word: "たいてい", reading: "たいてい", romaji: "taitei", level: "N5", meanings: ["thường, đa số"] },
            { word: "やさい", reading: "やさい", romaji: "yasai", level: "N5", meanings: ["rau"] },
            { word: "くだもの", reading: "くだもの", romaji: "kudamono", level: "N5", meanings: ["trái cây"] },
            { word: "おもい", reading: "おもい", romaji: "omoi", level: "N5", meanings: ["nặng"] },
            { word: "かるい", reading: "かるい", romaji: "karui", level: "N5", meanings: ["nhẹ"] },
            { word: "いちど", reading: "いちど", romaji: "ichido", level: "N5", meanings: ["một lần"] },
            { word: "やすい", reading: "やすい", romaji: "yasui", level: "N5", meanings: ["rẻ"] },
            { word: "とおい", reading: "とおい", romaji: "tooi", level: "N5", meanings: ["xa"] },
        ],
    },
    exerciseSet: {
        sections: [
            {
                kind: "multipleChoice",
                title: "読解問題",
                passage: "",
                questions: QUESTIONS.map((q, index) => ({
                    id: `q${index + 1}`,
                    prompt: q.prompt,
                    options: q.options,
                    answerIndex: q.answerIndex,
                    answer: q.options[q.answerIndex],
                    acceptedAnswers: [q.options[q.answerIndex]],
                    tokens: [],
                    explanation: q.explanation,
                })),
            },
        ],
    },
};

export default lesson;