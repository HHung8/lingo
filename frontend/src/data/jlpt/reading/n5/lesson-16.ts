import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "お客さんは何人で来ましたか。",
        options: ["1人", "2人", "3人", "4人"],
        answerIndex: 1,
        explanation: "Khi nhân viên hỏi 「何名さまですか」, khách trả lời 「2人です」. Khách đến 2 người.",
    },
    {
        prompt: "お客さんは何をたのみましたか。",
        options: [
            "カレーライスとサラダとコーヒー",
            "カレーライスとサラダとジュース",
            "ラーメンとサラダとコーヒー",
            "カレーライスとケーキとコーヒー",
        ],
        answerIndex: 0,
        explanation: "Khách gọi 「カレーライスとサラダ」 và đồ uống là 「コーヒー」.",
    },
    {
        prompt: "コーヒーはいつ来ますか。",
        options: ["はじめに来ます", "食べながら来ます", "ごはんのあとで来ます", "来ません"],
        answerIndex: 2,
        explanation: "Khách nói 「コーヒーはごはんのあとでおねがいします」. Cà phê sẽ được mang ra sau bữa ăn.",
    },
];

const lesson: JlptContentLesson = {
    id: "16",
    level: "N5",
    category: "reading",
    lessonNumber: 16,
    title: "レストランで",
    content: `店の人「いらっしゃいませ。何人ですか。」
お客さん「2人です。」
店の人「こちらへどうぞ。ごちゅうもんは何にしますか。」
お客さん「カレーライスとサラダをおねがいします。」
店の人「のみものはどうしますか。」
お客さん「コーヒーをください。コーヒーはごはんのあとでおねがいします。」
店の人「わかりました。しょうしょうお待ちください。」
お客さん「はい。あの、お水もください。」
店の人「はい、すぐ持ってきます。」`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{店|みせ}の{人|ひと}「いらっしゃいませ。{何人|なんにん}ですか。」",
                vi: "Nhân viên: \"Xin mời quý khách. Quý khách đi mấy người ạ?\"",
            },
            {
                ja: "お{客|きゃく}さん「2{人|ふたり}です。」",
                vi: "Khách: \"Hai người.\"",
            },
            {
                ja: "{店|みせ}の{人|ひと}「こちらへどうぞ。ごちゅうもんは{何|なに}にしますか。」",
                vi: "Nhân viên: \"Mời đi lối này. Quý khách gọi món gì ạ?\"",
            },
            {
                ja: "お{客|きゃく}さん「カレーライスとサラダをおねがいします。」",
                vi: "Khách: \"Cho tôi cơm cà ri và salad.\"",
            },
            {
                ja: "{店|みせ}の{人|ひと}「のみものはどうしますか。」",
                vi: "Nhân viên: \"Quý khách dùng đồ uống gì ạ?\"",
            },
            {
                ja: "お{客|きゃく}さん「コーヒーをください。コーヒーはごはんのあとでおねがいします。」",
                vi: "Khách: \"Cho tôi cà phê. Cà phê xin mang sau bữa ăn.\"",
            },
            {
                ja: "{店|みせ}の{人|ひと}「わかりました。しょうしょうお{待|ま}ちください。」",
                vi: "Nhân viên: \"Tôi hiểu rồi. Xin quý khách chờ một chút.\"",
            },
            {
                ja: "お{客|きゃく}さん「はい。あの、お{水|みず}もください。」",
                vi: "Khách: \"Vâng. À, cho tôi thêm nước nữa.\"",
            },
            {
                ja: "{店|みせ}の{人|ひと}「はい、すぐ{持|も}ってきます。」",
                vi: "Nhân viên: \"Vâng, tôi sẽ mang đến ngay ạ.\"",
            },
        ],
        vocab: [
            { word: "いらっしゃいませ", reading: "いらっしゃいませ", romaji: "irasshaimase", level: "N5", meanings: ["xin mời quý khách"] },
            { word: "何人", reading: "なんにん", romaji: "nannin", level: "N5", pos: "HÀ NHÂN", meanings: ["mấy người"] },
            { word: "お客さん", reading: "おきゃくさん", romaji: "okyakusan", level: "N5", pos: "KHÁCH", meanings: ["khách hàng"] },
            { word: "こちら", reading: "こちら", romaji: "kochira", level: "N5", meanings: ["lối này, phía này"] },
            { word: "ごちゅうもん", reading: "ごちゅうもん", romaji: "gochuumon", level: "N5", meanings: ["việc gọi món"] },
            { word: "カレーライス", reading: "カレーライス", romaji: "kareeraisu", level: "N5", meanings: ["cơm cà ri"] },
            { word: "サラダ", reading: "サラダ", romaji: "sarada", level: "N5", meanings: ["salad"] },
            { word: "のみもの", reading: "のみもの", romaji: "nomimono", level: "N5", meanings: ["đồ uống"] },
            { word: "コーヒー", reading: "コーヒー", romaji: "koohii", level: "N5", meanings: ["cà phê"] },
            { word: "あとで", reading: "あとで", romaji: "atode", level: "N5", meanings: ["sau đó, sau khi"] },
            { word: "しょうしょう", reading: "しょうしょう", romaji: "shoushou", level: "N5", meanings: ["một chút"] },
            { word: "お水", reading: "おみず", romaji: "omizu", level: "N5", pos: "THỦY", meanings: ["nước"] },
            { word: "持ってくる", reading: "もってくる", romaji: "motte kuru", level: "N5", pos: "TRÌ", meanings: ["mang đến"], forms: ["持ってきます"] },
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