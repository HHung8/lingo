import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "天気がよかったら、二人は何をしますか。",
        options: ["えいがを見に行きます", "公園へ行きます", "うちで料理を作ります", "買い物に行きます"],
        answerIndex: 1,
        explanation: "Bài viết: 「もし天気がよかったら、いっしょに公園へ行きませんか」. Nếu trời đẹp, hai người sẽ đi công viên.",
    },
    {
        prompt: "ジョンさんは何を持って行きますか。",
        options: ["サンドイッチ", "のみもの", "お弁当", "えいがのチケット"],
        answerIndex: 1,
        explanation: "Bài viết: 「サンドイッチを作って持って行きます。ジョンさんはのみものをお願いします」. Sato mang sandwich, John mang đồ uống.",
    },
    {
        prompt: "二人は土曜日、何時にどこで会いますか。",
        options: [
            "朝9時に公園で会います",
            "朝10時に駅の前で会います",
            "昼12時に駅の前で会います",
            "朝10時に公園で会います",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「土曜日の朝10時に、駅の前で会いましょう」. Hai người gặp nhau lúc 10 giờ sáng trước nhà ga.",
    },
];

const lesson: JlptContentLesson = {
    id: "15",
    level: "N5",
    category: "reading",
    lessonNumber: 15,
    title: "土曜日のやくそく",
    content: `ジョンさん

こんにちは。さとうです。
今度の土曜日はひまですか。もし天気がよかったら、いっしょに公園へ行きませんか。わたしはサンドイッチを作って持って行きます。ジョンさんはのみものをお願いします。
雨だったら、えいがを見に行きましょう。
土曜日の朝10時に、駅の前で会いましょう。へんじを待っています。

さとう`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "ジョンさん",
                vi: "Gửi anh John,",
            },
            {
                ja: "こんにちは。さとうです。",
                vi: "Xin chào. Tôi là Sato.",
            },
            {
                ja: "{今度|こんど}の{土曜日|どようび}はひまですか。もし{天気|てんき}がよかったら、いっしょに{公園|こうえん}へ{行|い}きませんか。わたしはサンドイッチを{作|つく}って{持|も}って{行|い}きます。ジョンさんはのみものをお{願|ねが}いします。",
                vi: "Thứ Bảy tuần này anh có rảnh không? Nếu thời tiết đẹp, chúng ta cùng đi công viên nhé? Tôi sẽ làm sandwich mang đi. Anh John làm ơn mang đồ uống nhé.",
            },
            {
                ja: "{雨|あめ}だったら、えいがを{見|み}に{行|い}きましょう。",
                vi: "Nếu trời mưa thì chúng ta đi xem phim nhé.",
            },
            {
                ja: "{土曜日|どようび}の{朝|あさ}10{時|じ}に、{駅|えき}の{前|まえ}で{会|あ}いましょう。へんじを{待|ま}っています。",
                vi: "Hãy gặp nhau lúc 10 giờ sáng thứ Bảy trước nhà ga nhé. Tôi chờ hồi âm của anh.",
            },
            {
                ja: "さとう",
                vi: "Sato",
            },
        ],
        vocab: [
            { word: "今度", reading: "こんど", romaji: "kondo", level: "N5", pos: "KIM ĐỘ", meanings: ["lần này, lần tới"] },
            { word: "土曜日", reading: "どようび", romaji: "doyoubi", level: "N5", pos: "THỔ DIỆU NHẬT", meanings: ["thứ Bảy"] },
            { word: "ひま", reading: "ひま", romaji: "hima", level: "N5", meanings: ["rảnh rỗi"] },
            { word: "もし", reading: "もし", romaji: "moshi", level: "N5", meanings: ["nếu"] },
            { word: "天気", reading: "てんき", romaji: "tenki", level: "N5", pos: "THIÊN KHÍ", meanings: ["thời tiết"] },
            { word: "公園", reading: "こうえん", romaji: "kouen", level: "N5", pos: "CÔNG VIÊN", meanings: ["công viên"] },
            { word: "サンドイッチ", reading: "サンドイッチ", romaji: "sandoicchi", level: "N5", meanings: ["bánh sandwich"] },
            { word: "持って行く", reading: "もっていく", romaji: "motte iku", level: "N5", pos: "TRÌ HÀNH", meanings: ["mang đi"], forms: ["持って行きます"] },
            { word: "のみもの", reading: "のみもの", romaji: "nomimono", level: "N5", meanings: ["đồ uống"] },
            { word: "お願いする", reading: "おねがいする", romaji: "onegai suru", level: "N5", pos: "NGUYỆN", meanings: ["nhờ, làm ơn"] },
            { word: "雨", reading: "あめ", romaji: "ame", level: "N5", pos: "VŨ", meanings: ["mưa"] },
            { word: "えいが", reading: "えいが", romaji: "eiga", level: "N5", meanings: ["phim"] },
            { word: "会う", reading: "あう", romaji: "au", level: "N5", pos: "HỘI", meanings: ["gặp"], forms: ["会いましょう"] },
            { word: "へんじ", reading: "へんじ", romaji: "henji", level: "N5", meanings: ["hồi âm, trả lời"] },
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