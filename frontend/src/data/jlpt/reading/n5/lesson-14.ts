import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "この人は毎朝何を食べますか。",
        options: ["ごはんとみそしる", "パンとたまご", "お弁当", "サンドイッチ"],
        answerIndex: 1,
        explanation: "Bài viết: 「顔をあらって、パンとたまごを食べます」. Mỗi sáng người viết ăn bánh mì và trứng.",
    },
    {
        prompt: "この人は学校へどうやって行きますか。",
        options: ["電車で行きます", "歩いて行きます", "バスで行きます", "自転車で行きます"],
        answerIndex: 2,
        explanation: "Bài viết: 「7時半に家を出て、バスで学校へ行きます」. Người viết đi học bằng xe buýt.",
    },
    {
        prompt: "学校のあとで、この人は何をしますか。",
        options: [
            "友だちとお弁当を食べます",
            "家に帰ってすぐねます",
            "図書館で宿題をします",
            "家族とご飯を食べます",
        ],
        answerIndex: 2,
        explanation: "Bài viết: 「学校のあとで、図書館で1時間宿題をします」. Sau giờ học người viết làm bài tập ở thư viện 1 tiếng.",
    },
];

const lesson: JlptContentLesson = {
    id: "14",
    level: "N5",
    category: "reading",
    lessonNumber: 14,
    title: "わたしの一日",
    content: `わたしは毎朝6時に起きます。顔をあらって、パンとたまごを食べます。7時半に家を出て、バスで学校へ行きます。
学校は8時50分に始まります。昼は友だちと教室でお弁当を食べます。授業は3時に終わります。
学校のあとで、図書館で1時間宿題をします。家に帰るのは5時ごろです。夜は家族といっしょにご飯を食べて、10時にねます。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{私|わたし}は{毎朝|まいあさ}6{時|じ}に{起|お}きます。{顔|かお}をあらって、パンとたまごを{食|た}べます。7{時半|じはん}に{家|いえ}を{出|で}て、バスで{学校|がっこう}へ{行|い}きます。",
                vi: "Mỗi sáng tôi dậy lúc 6 giờ. Tôi rửa mặt rồi ăn bánh mì và trứng. Tôi ra khỏi nhà lúc 7 giờ rưỡi và đi học bằng xe buýt.",
            },
            {
                ja: "{学校|がっこう}は8{時|じ}50{分|ぷん}に{始|はじ}まります。{昼|ひる}は{友|とも}だちと{教室|きょうしつ}でお{弁当|べんとう}を{食|た}べます。{授業|じゅぎょう}は3{時|じ}に{終|お}わります。",
                vi: "Trường bắt đầu lúc 8 giờ 50 phút. Buổi trưa tôi ăn cơm hộp với bạn trong lớp. Giờ học kết thúc lúc 3 giờ.",
            },
            {
                ja: "{学校|がっこう}のあとで、{図書館|としょかん}で1{時間|じかん}{宿題|しゅくだい}をします。{家|いえ}に{帰|かえ}るのは5{時|じ}ごろです。{夜|よる}は{家族|かぞく}といっしょにご{飯|はん}を{食|た}べて、10{時|じ}にねます。",
                vi: "Sau giờ học, tôi làm bài tập ở thư viện 1 tiếng. Tôi về nhà khoảng 5 giờ. Buổi tối tôi ăn cơm cùng gia đình rồi đi ngủ lúc 10 giờ.",
            },
        ],
        vocab: [
            { word: "毎朝", reading: "まいあさ", romaji: "maiasa", level: "N5", pos: "MỖI TRIỀU", meanings: ["mỗi sáng"] },
            { word: "起きる", reading: "おきる", romaji: "okiru", level: "N5", pos: "KHỞI", meanings: ["thức dậy"] },
            { word: "顔", reading: "かお", romaji: "kao", level: "N5", pos: "NHAN", meanings: ["mặt"] },
            { word: "あらう", reading: "あらう", romaji: "arau", level: "N5", meanings: ["rửa"], forms: ["あらって"] },
            { word: "たまご", reading: "たまご", romaji: "tamago", level: "N5", meanings: ["trứng"] },
            { word: "出る", reading: "でる", romaji: "deru", level: "N5", pos: "XUẤT", meanings: ["ra khỏi"] },
            { word: "バス", reading: "バス", romaji: "basu", level: "N5", meanings: ["xe buýt"] },
            { word: "始まる", reading: "はじまる", romaji: "hajimaru", level: "N5", pos: "THỦY", meanings: ["bắt đầu"] },
            { word: "お弁当", reading: "おべんとう", romaji: "obentou", level: "N5", pos: "BIỆN ĐƯƠNG", meanings: ["cơm hộp"] },
            { word: "授業", reading: "じゅぎょう", romaji: "jugyou", level: "N5", pos: "THỤ NGHIỆP", meanings: ["giờ học"] },
            { word: "終わる", reading: "おわる", romaji: "owaru", level: "N5", pos: "CHUNG", meanings: ["kết thúc"] },
            { word: "図書館", reading: "としょかん", romaji: "toshokan", level: "N5", pos: "ĐỒ THƯ QUÁN", meanings: ["thư viện"] },
            { word: "宿題", reading: "しゅくだい", romaji: "shukudai", level: "N5", pos: "TÚC ĐỀ", meanings: ["bài tập về nhà"] },
            { word: "家族", reading: "かぞく", romaji: "kazoku", level: "N5", pos: "GIA TỘC", meanings: ["gia đình"] },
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