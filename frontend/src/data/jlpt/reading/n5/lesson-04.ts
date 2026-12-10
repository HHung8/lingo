import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "ラジャさんは先週何をしましたか。",
        options: [
            "しゃしんをとったり、学校で日本語を習ったりしました。",
            "プールに行ったり、りょうりを作って食べたりしました。",
            "国のことばでたくさん話したり、手紙を書いたりしました。",
            "おにぎりの作り方を教えたり、みそしるを作ったりしました。",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「京子さんとプールで泳いだり、お母さんと日本のりょうりを作ったりしました」. Raja đi bơi và nấu món Nhật rồi ăn cùng gia đình.",
    },
    {
        prompt: "この手紙でラジャさんは何がいちばん言いたいですか。",
        options: [
            "おすしの作り方を習いたいです。おねがいします。",
            "カレーがおいしかったです。また作ってください。",
            "先週は楽しかったです。ありがとうございました。",
            "月曜日から学校が始まります。うれしいです。",
        ],
        answerIndex: 2,
        explanation: "Thư mở đầu bằng 「先週はいろいろありがとうございました。…とても楽しかったです」. Đây là ý chính: cảm ơn và nói tuần trước rất vui.",
    },
];

const lesson: JlptContentLesson = {
    id: "4",
    level: "N5",
    category: "reading",
    lessonNumber: 4,
    title: "ラジャさんの手紙",
    content: `ラジャさんは山中さんのかぞくに手紙を書きました。

みなさんお元気ですか。
先週はいろいろありがとうございました。みなさんといっしょの夏休みはとても楽しかったです。一週間日本語でたくさん話ができました。京子さんとプールで泳いだり、お母さんと日本のりょうりを作ったりしました。
わたしははじめておすしとおにぎりを作りました。おすしはむずかしかったです。でも、おにぎりはかんたんでしたから、また自分で作りたいです。お母さんが作ったみそしるはおいしかったです。わたしが作ったカレーもみなさんが「おいしいですね。」と言いましたから、うれしかったです。
みなさんととったしゃしんを見ながら、この手紙を書いています。来週の月曜日からまた学校が始まります。
それではまた。
ラジャ`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "みなさんお{元気|げんき}ですか。",
                vi: "Mọi người có khỏe không ạ?",
            },
            {
                ja: "{先週|せんしゅう}はいろいろありがとうございました。みなさんといっしょの{夏休|なつやす}みはとても{楽|たの}しかったです。{一週間|いっしゅうかん}{日本語|にほんご}でたくさん{話|はなし}ができました。{京子|きょうこ}さんとプールで{泳|およ}いだり、お{母|かあ}さんと{日本|にほん}のりょうりを{作|つく}ったりしました。",
                vi: "Tuần trước cảm ơn mọi người rất nhiều. Kỳ nghỉ hè cùng mọi người rất vui. Trong một tuần tôi đã nói chuyện được nhiều bằng tiếng Nhật. Tôi đã đi bơi với chị Kyoko, và nấu món ăn Nhật với mẹ.",
            },
            {
                ja: "わたしははじめておすしとおにぎりを{作|つく}りました。おすしはむずかしかったです。でも、おにぎりはかんたんでしたから、また{自分|じぶん}で{作|つく}りたいです。お{母|かあ}さんが{作|つく}ったみそしるはおいしかったです。わたしが{作|つく}ったカレーもみなさんが「おいしいですね。」と{言|い}いましたから、うれしかったです。",
                vi: "Lần đầu tiên tôi làm sushi và onigiri. Sushi thì khó. Nhưng onigiri thì dễ nên tôi muốn tự làm lại. Món súp miso mẹ nấu rất ngon. Món cà ri tôi nấu, mọi người cũng nói \"Ngon nhỉ.\" nên tôi rất vui.",
            },
            {
                ja: "みなさんととったしゃしんを{見|み}ながら、この{手紙|てがみ}を{書|か}いています。{来週|らいしゅう}の{月曜日|げつようび}からまた{学校|がっこう}が{始|はじ}まります。",
                vi: "Tôi đang vừa xem ảnh chụp cùng mọi người vừa viết lá thư này. Từ thứ Hai tuần sau trường học lại bắt đầu.",
            },
            {
                ja: "それではまた。",
                vi: "Hẹn gặp lại nhé.",
            },
            {
                ja: "ラジャ",
                vi: "Raja",
            },
        ],
        vocab: [
            { word: "手紙", reading: "てがみ", romaji: "tegami", level: "N5", pos: "THỦ CHỈ", meanings: ["thư"] },
            { word: "元気", reading: "げんき", romaji: "genki", level: "N5", pos: "NGUYÊN KHÍ", meanings: ["khỏe"] },
            { word: "先週", reading: "せんしゅう", romaji: "senshuu", level: "N5", pos: "TIÊN CHU", meanings: ["tuần trước"] },
            { word: "夏休み", reading: "なつやすみ", romaji: "natsuyasumi", level: "N5", pos: "HẠ HƯU", meanings: ["kỳ nghỉ hè"] },
            { word: "楽しい", reading: "たのしい", romaji: "tanoshii", level: "N5", pos: "LẠC", meanings: ["vui, thú vị"], forms: ["楽しかった"] },
            { word: "一週間", reading: "いっしゅうかん", romaji: "isshuukan", level: "N5", pos: "NHẤT CHU GIAN", meanings: ["một tuần"] },
            { word: "話", reading: "はなし", romaji: "hanashi", level: "N5", pos: "THOẠI", meanings: ["câu chuyện, việc nói chuyện (話ができる: nói chuyện được)"] },
            { word: "泳ぐ", reading: "およぐ", romaji: "oyogu", level: "N5", pos: "VỊNH", meanings: ["bơi"], forms: ["泳いだり"] },
            { word: "作る", reading: "つくる", romaji: "tsukuru", level: "N5", pos: "TÁC", meanings: ["làm, nấu, chế tạo"], forms: ["作った", "作り"] },
            { word: "りょうり", reading: "りょうり", romaji: "ryouri", level: "N5", meanings: ["món ăn, việc nấu ăn"] },
            { word: "むずかしい", reading: "むずかしい", romaji: "muzukashii", level: "N5", meanings: ["khó"], forms: ["むずかしかった"] },
            { word: "かんたん", reading: "かんたん", romaji: "kantan", level: "N5", meanings: ["đơn giản, dễ"] },
            { word: "自分", reading: "じぶん", romaji: "jibun", level: "N5", pos: "TỰ PHÂN", meanings: ["bản thân, tự mình"] },
            { word: "みそしる", reading: "みそしる", romaji: "misoshiru", level: "N5", meanings: ["súp miso"] },
            { word: "おいしい", reading: "おいしい", romaji: "oishii", level: "N5", meanings: ["ngon"] },
            { word: "しゃしん", reading: "しゃしん", romaji: "shashin", level: "N5", meanings: ["ảnh"] },
            { word: "来週", reading: "らいしゅう", romaji: "raishuu", level: "N5", pos: "LAI CHU", meanings: ["tuần sau"] },
            { word: "月曜日", reading: "げつようび", romaji: "getsuyoubi", level: "N5", pos: "NGUYỆT DIỆU NHẬT", meanings: ["thứ Hai"] },
            { word: "始まる", reading: "はじまる", romaji: "hajimaru", level: "N5", pos: "THỦY", meanings: ["bắt đầu (tự động từ)"], forms: ["始まります"] },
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