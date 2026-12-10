import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "ミミはどんなねこですか。",
        options: ["黒くて大きいねこです", "白くてかわいいねこです", "茶色くて小さいねこです", "白くて大きいねこです"],
        answerIndex: 1,
        explanation: "Bài viết: 「白くてかわいいねこです」. Mimi là con mèo trắng và dễ thương.",
    },
    {
        prompt: "ミミは何が好きですか。",
        options: ["やさい", "肉", "魚", "パン"],
        answerIndex: 2,
        explanation: "Bài viết: 「ミミは魚が好きですが、やさいはきらいです」. Mimi thích cá nhưng ghét rau.",
    },
    {
        prompt: "夜、ミミはどこで「わたし」を待っていますか。",
        options: ["まどのそば", "げんかん", "へやの中", "にわ"],
        answerIndex: 1,
        explanation: "Bài viết: 「夜、わたしがうちに帰ると、げんかんで待っています」. Buổi tối Mimi chờ ở lối vào nhà (げんかん).",
    },
];

const lesson: JlptContentLesson = {
    id: "17",
    level: "N5",
    category: "reading",
    lessonNumber: 17,
    title: "わたしのねこ",
    content: `わたしの家にはねこが1ぴきいます。名前は「ミミ」です。白くてかわいいねこです。3さいです。
ミミは魚が好きですが、やさいはきらいです。昼はいつもまどのそばでねています。夜、わたしがうちに帰ると、げんかんで待っています。
毎日ミミにごはんをあげます。ミミがいるから、わたしは毎日たのしいです。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "わたしの{家|いえ}にはねこが1ぴきいます。{名前|なまえ}は「ミミ」です。{白|しろ}くてかわいいねこです。3さいです。",
                vi: "Nhà tôi có một con mèo. Tên nó là \"Mimi\". Là một con mèo trắng và dễ thương. Nó 3 tuổi.",
            },
            {
                ja: "ミミは{魚|さかな}が{好|す}きですが、やさいはきらいです。{昼|ひる}はいつもまどのそばでねています。{夜|よる}、わたしがうちに{帰|かえ}ると、げんかんで{待|ま}っています。",
                vi: "Mimi thích cá nhưng ghét rau. Buổi trưa nó luôn nằm ngủ cạnh cửa sổ. Buổi tối khi tôi về nhà, nó chờ sẵn ở lối vào.",
            },
            {
                ja: "{毎日|まいにち}ミミにごはんをあげます。ミミがいるから、わたしは{毎日|まいにち}たのしいです。",
                vi: "Mỗi ngày tôi cho Mimi ăn. Nhờ có Mimi nên ngày nào tôi cũng vui.",
            },
        ],
        vocab: [
            { word: "ねこ", reading: "ねこ", romaji: "neko", level: "N5", meanings: ["con mèo"] },
            { word: "ぴき", reading: "ぴき", romaji: "hiki", level: "N5", meanings: ["đơn vị đếm động vật nhỏ"] },
            { word: "白い", reading: "しろい", romaji: "shiroi", level: "N5", pos: "BẠCH", meanings: ["trắng"], forms: ["白くて"] },
            { word: "かわいい", reading: "かわいい", romaji: "kawaii", level: "N5", meanings: ["dễ thương"] },
            { word: "さい", reading: "さい", romaji: "sai", level: "N5", meanings: ["tuổi"] },
            { word: "魚", reading: "さかな", romaji: "sakana", level: "N5", pos: "NGƯ", meanings: ["cá"] },
            { word: "やさい", reading: "やさい", romaji: "yasai", level: "N5", meanings: ["rau"] },
            { word: "きらい", reading: "きらい", romaji: "kirai", level: "N5", meanings: ["ghét, không thích"] },
            { word: "まど", reading: "まど", romaji: "mado", level: "N5", meanings: ["cửa sổ"] },
            { word: "そば", reading: "そば", romaji: "soba", level: "N5", meanings: ["bên cạnh"] },
            { word: "ねる", reading: "ねる", romaji: "neru", level: "N5", meanings: ["ngủ, nằm"], forms: ["ねています"] },
            { word: "げんかん", reading: "げんかん", romaji: "genkan", level: "N5", meanings: ["lối vào nhà"] },
            { word: "待つ", reading: "まつ", romaji: "matsu", level: "N5", pos: "ĐÃI", meanings: ["chờ"], forms: ["待っています"] },
            { word: "あげる", reading: "あげる", romaji: "ageru", level: "N5", meanings: ["cho, tặng"], forms: ["あげます"] },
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