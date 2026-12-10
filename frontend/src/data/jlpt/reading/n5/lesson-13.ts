import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "どうしてこまりましたか。",
        options: [
            "おそい時間に駅に着いたから",
            "しごとがたくさんあったから",
            "とてもつかれたから",
            "かさがなかったから",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「外は雨でしたが、わたしはかさがありませんでした。とてもこまりました」. Trời mưa mà không có ô nên người viết gặp rắc rối.",
    },
    {
        prompt: "「わたし」は、あしたどうしますか。",
        options: [
            "かさをはこの中に入れます。",
            "かさを駅の人にわたします。",
            "お金をはこの中に入れます。",
            "お金を駅の人にわたします。",
        ],
        answerIndex: 0,
        explanation: "Nhân viên nhà ga nói 「お金はいりません。あした、あのはこにかえしてください」. Ô miễn phí, ngày mai chỉ cần trả lại vào chiếc hộp (はこ).",
    },
];

const lesson: JlptContentLesson = {
    id: "13",
    level: "N5",
    category: "reading",
    lessonNumber: 13,
    title: "みんなのかさ",
    content: `きのうの夜はおそくまでしごとをしました。とてもつかれました。しごとのあと電車で帰りました。
家の近くの駅で電車をおりました。外は雨でしたが、わたしはかさがありませんでした。とてもこまりました。
駅の人がわたしを見て、「あのはこの中のかさを使ってください。」と言いました。はこの中にはかさが3本ありました。
わたしは「えっ、いいんですか。」と聞きました。
駅の人は「あれは『みんなのかさ』です。お金はいりません。あした、あのはこにかえしてください。」と言いました。
わたしは「わかりました。ありがとうございます。」と言って、かさをかりて帰りました。

出典：日本語能力試験 公式問題集（2012）・日本語能力試験公式ウェブサイト（https://www.jlpt.jp/）`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "きのうの{夜|よる}はおそくまでしごとをしました。とてもつかれました。しごとのあと{電車|でんしゃ}で{帰|かえ}りました。",
                vi: "Tối hôm qua tôi làm việc đến khuya. Tôi rất mệt. Sau giờ làm, tôi về nhà bằng tàu điện.",
            },
            {
                ja: "{家|いえ}の{近|ちか}くの{駅|えき}で{電車|でんしゃ}をおりました。{外|そと}は{雨|あめ}でしたが、わたしはかさがありませんでした。とてもこまりました。",
                vi: "Tôi xuống tàu ở ga gần nhà. Bên ngoài đang mưa nhưng tôi không có ô. Tôi rất rắc rối.",
            },
            {
                ja: "{駅|えき}の{人|ひと}がわたしを{見|み}て、「あのはこの{中|なか}のかさを{使|つか}ってください。」と{言|い}いました。はこの{中|なか}にはかさが3{本|ほん}ありました。",
                vi: "Nhân viên nhà ga nhìn tôi và nói: \"Hãy dùng ô trong chiếc hộp kia.\" Trong hộp có 3 chiếc ô.",
            },
            {
                ja: "わたしは「えっ、いいんですか。」と{聞|き}きました。",
                vi: "Tôi hỏi: \"Ơ, được ạ?\"",
            },
            {
                ja: "{駅|えき}の{人|ひと}は「あれは『みんなのかさ』です。お{金|かね}はいりません。あした、あのはこにかえしてください。」と{言|い}いました。",
                vi: "Nhân viên nhà ga nói: \"Đó là 'ô của mọi người'. Không cần tiền. Ngày mai hãy trả lại vào chiếc hộp đó.\"",
            },
            {
                ja: "わたしは「わかりました。ありがとうございます。」と{言|い}って、かさをかりて{帰|かえ}りました。",
                vi: "Tôi nói: \"Tôi hiểu rồi. Cảm ơn anh.\" rồi mượn ô và về nhà.",
            },
        ],
        vocab: [
            { word: "夜", reading: "よる", romaji: "yoru", level: "N5", pos: "DẠ", meanings: ["buổi tối"] },
            { word: "おそい", reading: "おそい", romaji: "osoi", level: "N5", meanings: ["muộn, chậm"], forms: ["おそく"] },
            { word: "しごと", reading: "しごと", romaji: "shigoto", level: "N5", meanings: ["công việc"] },
            { word: "つかれる", reading: "つかれる", romaji: "tsukareru", level: "N5", meanings: ["mệt"], forms: ["つかれました"] },
            { word: "電車", reading: "でんしゃ", romaji: "densha", level: "N5", pos: "ĐIỆN XA", meanings: ["tàu điện"] },
            { word: "帰る", reading: "かえる", romaji: "kaeru", level: "N5", pos: "QUY", meanings: ["về"], forms: ["帰りました"] },
            { word: "近く", reading: "ちかく", romaji: "chikaku", level: "N5", pos: "CẬN", meanings: ["gần"] },
            { word: "おりる", reading: "おりる", romaji: "oriru", level: "N5", meanings: ["xuống (tàu, xe)"] },
            { word: "外", reading: "そと", romaji: "soto", level: "N5", pos: "NGOẠI", meanings: ["bên ngoài"] },
            { word: "雨", reading: "あめ", romaji: "ame", level: "N5", pos: "VŨ", meanings: ["mưa"] },
            { word: "かさ", reading: "かさ", romaji: "kasa", level: "N5", meanings: ["cái ô"] },
            { word: "こまる", reading: "こまる", romaji: "komaru", level: "N5", meanings: ["gặp rắc rối, khó xử"], forms: ["こまりました"] },
            { word: "はこ", reading: "はこ", romaji: "hako", level: "N5", meanings: ["cái hộp"] },
            { word: "使う", reading: "つかう", romaji: "tsukau", level: "N5", pos: "SỬ", meanings: ["sử dụng"] },
            { word: "お金", reading: "おかね", romaji: "okane", level: "N5", pos: "KIM", meanings: ["tiền"] },
            { word: "いる", reading: "いる", romaji: "iru", level: "N5", meanings: ["cần"], forms: ["いりません"] },
            { word: "かえす", reading: "かえす", romaji: "kaesu", level: "N5", meanings: ["trả lại"], forms: ["かえして"] },
            { word: "かりる", reading: "かりる", romaji: "kariru", level: "N5", meanings: ["mượn"], forms: ["かりて"] },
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