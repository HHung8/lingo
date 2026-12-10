import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "田中さんはどんなことが好きですか。",
        options: [
            "友達と美術館に行くこと",
            "一人でゆっくり絵を見ること",
            "5月の休みに旅行に行くこと",
            "外国に行って友達に手紙を書くこと",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「田中さんは絵を見るのが好きです。一人でゆっくりと好きな絵を見るために…」. Tanaka thích ngắm tranh một mình, thong thả.",
    },
    {
        prompt: "田中さんは旅行に行く前にどんなことが心配でしたか。",
        options: [
            "はじめて一人で飛行機に乗ること",
            "食べ物がからくて水を飲みすぎること",
            "旅行した国でねむくなってしまうこと",
            "水を飲みすぎてお腹が痛くなること",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「一人で飛行機に乗るのははじめてで、少し心配でした」. Những chuyện như buồn ngủ hay đau bụng xảy ra sau khi đến nơi, không phải điều lo lắng trước chuyến đi.",
    },
];

const lesson: JlptContentLesson = {
    id: "11",
    level: "N5",
    category: "reading",
    lessonNumber: 11,
    title: "田中さんの旅行",
    content: `田中さんは絵を見るのが好きです。一人でゆっくりと好きな絵を見るために、今年は5月の休みに外国へ行くことにしました。でも、一人で飛行機に乗るのははじめてで、少し心配でした。旅行した国では、日本と時間が違うので、はじめは少しねむくなりました。また食べ物もからかったので、水をたくさん飲みすぎて、お腹が痛くなってしまいました。でも、見たかった絵をゆっくり見ることができたので、そんなことはすぐ忘れてしまいました。田中さんは、旅行中に友達になった人に、今でも手紙を書いています。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{田中|たなか}さんは{絵|え}を{見|み}るのが{好|す}きです。{一人|ひとり}でゆっくりと{好|す}きな{絵|え}を{見|み}るために、{今年|ことし}は5{月|がつ}の{休|やす}みに{外国|がいこく}へ{行|い}くことにしました。でも、{一人|ひとり}で{飛行機|ひこうき}に{乗|の}るのははじめてで、{少|すこ}し{心配|しんぱい}でした。",
                vi: "Anh Tanaka thích ngắm tranh. Để thong thả ngắm những bức tranh yêu thích một mình, năm nay anh quyết định đi nước ngoài vào kỳ nghỉ tháng 5. Nhưng đây là lần đầu tiên anh đi máy bay một mình nên hơi lo lắng.",
            },
            {
                ja: "{旅行|りょこう}した{国|くに}では、{日本|にほん}と{時間|じかん}が{違|ちが}うので、はじめは{少|すこ}しねむくなりました。また{食|た}べ{物|もの}もからかったので、{水|みず}をたくさん{飲|の}みすぎて、お{腹|なか}が{痛|いた}くなってしまいました。でも、{見|み}たかった{絵|え}をゆっくり{見|み}ることができたので、そんなことはすぐ{忘|わす}れてしまいました。",
                vi: "Ở đất nước đã đến du lịch, giờ giấc khác với Nhật Bản nên lúc đầu anh hơi buồn ngủ. Đồ ăn lại cay nên anh uống quá nhiều nước và bị đau bụng. Nhưng vì được thong thả ngắm những bức tranh mình muốn xem nên anh quên ngay những chuyện đó.",
            },
            {
                ja: "{田中|たなか}さんは、{旅行中|りょこうちゅう}に{友達|ともだち}になった{人|ひと}に、{今|いま}でも{手紙|てがみ}を{書|か}いています。",
                vi: "Anh Tanaka đến bây giờ vẫn viết thư cho người đã trở thành bạn trong chuyến du lịch.",
            },
        ],
        vocab: [
            { word: "絵", reading: "え", romaji: "e", level: "N5", pos: "HỘI", meanings: ["tranh"] },
            { word: "好き", reading: "すき", romaji: "suki", level: "N5", pos: "HẢO", meanings: ["thích"] },
            { word: "ゆっくり", reading: "ゆっくり", romaji: "yukkuri", level: "N5", meanings: ["thong thả, từ từ"] },
            { word: "今年", reading: "ことし", romaji: "kotoshi", level: "N5", pos: "KIM NIÊN", meanings: ["năm nay"] },
            { word: "外国", reading: "がいこく", romaji: "gaikoku", level: "N5", pos: "NGOẠI QUỐC", meanings: ["nước ngoài"] },
            { word: "飛行機", reading: "ひこうき", romaji: "hikouki", level: "N5", pos: "PHI HÀNH CƠ", meanings: ["máy bay"] },
            { word: "乗る", reading: "のる", romaji: "noru", level: "N5", pos: "THỪA", meanings: ["đi, lên (phương tiện)"] },
            { word: "心配", reading: "しんぱい", romaji: "shinpai", level: "N5", pos: "TÂM PHỐI", meanings: ["lo lắng"] },
            { word: "旅行", reading: "りょこう", romaji: "ryokou", level: "N5", pos: "LỮ HÀNH", meanings: ["du lịch"] },
            { word: "違う", reading: "ちがう", romaji: "chigau", level: "N5", pos: "VI", meanings: ["khác"] },
            { word: "ねむい", reading: "ねむい", romaji: "nemui", level: "N5", meanings: ["buồn ngủ"], forms: ["ねむくなりました"] },
            { word: "食べ物", reading: "たべもの", romaji: "tabemono", level: "N5", pos: "THỰC VẬT", meanings: ["đồ ăn"] },
            { word: "からい", reading: "からい", romaji: "karai", level: "N5", meanings: ["cay"], forms: ["からかった"] },
            { word: "飲みすぎる", reading: "のみすぎる", romaji: "nomisugiru", level: "N5", meanings: ["uống quá nhiều"], forms: ["飲みすぎて"] },
            { word: "お腹", reading: "おなか", romaji: "onaka", level: "N5", pos: "PHÚC", meanings: ["bụng"] },
            { word: "痛い", reading: "いたい", romaji: "itai", level: "N5", pos: "THỐNG", meanings: ["đau"], forms: ["痛くなって"] },
            { word: "忘れる", reading: "わすれる", romaji: "wasureru", level: "N5", pos: "VONG", meanings: ["quên"], forms: ["忘れてしまいました"] },
            { word: "手紙", reading: "てがみ", romaji: "tegami", level: "N5", pos: "THỦ CHỈ", meanings: ["thư"] },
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