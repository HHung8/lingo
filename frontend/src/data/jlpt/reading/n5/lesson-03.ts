import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "どうして①うれしかったですか。",
        options: [
            "はじめて青木山にのぼったから。",
            "山でぜんぜんつかれなかったから。",
            "山で会った人たちといっしょに山にのぼったから。",
            "山で会った人たちが「私」に「こんにちは。」と言ったから。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「山で会った人たちがみんな、私に元気な声で『こんにちは。』と言いました。ちょっとうれしかったです」。Người viết vui vì những người gặp trên núi chào mình.",
    },
    {
        prompt: "どうして②来月また行きたいですか。",
        options: [
            "さくらの花が見たいから。",
            "さくらではないほかの花も見たいから。",
            "山で会った女の人にまた会いたいから。",
            "山でもっとたくさんの人と話したいから。",
        ],
        answerIndex: 0,
        explanation: "Hôm nay hoa anh đào chưa nở, người phụ nữ nói 「来月のはじめごろはきれいですよ」. Vì vậy tháng sau người viết muốn đi lại để ngắm hoa anh đào (さくらの花が見たい)。",
    },
];

const lesson: JlptContentLesson = {
    id: "3",
    level: "N5",
    category: "reading",
    lessonNumber: 3,
    title: "青木山にのぼりました",
    content: `これはランさんが書いたさくぶんです。

青木山にのぼりました
ラン

きのう、はじめて青木山にのぼりました。山の上のさくらが見たかったからです。
山の入り口から山の上まで2時間かかります。私は15分ぐらいのぼって、すぐにつかれました。でも、山で会った人たちがみんな、私に元気な声で「こんにちは。」と言いました。ちょっと①うれしかったです。
1時ごろ山の上に着きました。さくらの木はありましたが、花はありませんでした。近くにいた女の人に「さくらの花はまだですか。」と聞きました。女の人は「山の上は寒いですから、花はまだですよ。来月のはじめごろはきれいですよ。」と言いました。
ですから、②来月また行きたいです。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "きのう、はじめて{青木山|あおきやま}にのぼりました。{山|やま}の{上|うえ}のさくらが{見|み}たかったからです。",
                vi: "Hôm qua, lần đầu tiên tôi leo núi Aoki. Vì tôi muốn ngắm hoa anh đào trên đỉnh núi.",
            },
            {
                ja: "{山|やま}の{入|い}り{口|ぐち}から{山|やま}の{上|うえ}まで2{時間|じかん}かかります。{私|わたし}は15{分|ふん}ぐらいのぼって、すぐにつかれました。でも、{山|やま}で{会|あ}った{人|ひと}たちがみんな、{私|わたし}に{元気|げんき}な{声|こえ}で「こんにちは。」と{言|い}いました。ちょっと①うれしかったです。",
                vi: "Từ lối vào núi lên đến đỉnh mất 2 tiếng. Tôi leo khoảng 15 phút thì đã mệt ngay. Nhưng những người tôi gặp trên núi ai cũng chào tôi bằng giọng đầy năng lượng: \"Xin chào.\" Tôi thấy hơi ① vui.",
            },
            {
                ja: "1{時|じ}ごろ{山|やま}の{上|うえ}に{着|つ}きました。さくらの{木|き}はありましたが、{花|はな}はありませんでした。{近|ちか}くにいた{女|おんな}の{人|ひと}に「さくらの{花|はな}はまだですか。」と{聞|き}きました。{女|おんな}の{人|ひと}は「{山|やま}の{上|うえ}は{寒|さむ}いですから、{花|はな}はまだですよ。{来月|らいげつ}のはじめごろはきれいですよ。」と{言|い}いました。",
                vi: "Khoảng 1 giờ tôi lên đến đỉnh núi. Có cây anh đào nhưng chưa có hoa. Tôi hỏi một người phụ nữ ở gần đó: \"Hoa anh đào vẫn chưa nở ạ?\" Người phụ nữ nói: \"Trên núi lạnh nên hoa vẫn chưa nở đâu. Khoảng đầu tháng sau sẽ đẹp đấy.\"",
            },
            {
                ja: "ですから、②{来月|らいげつ}また{行|い}きたいです。",
                vi: "Vì vậy, ② tháng sau tôi muốn đi lại.",
            },
        ],
        vocab: [
            { word: "青木山", reading: "あおきやま", romaji: "aokiyama", level: "N5", meanings: ["núi Aoki (tên núi)"] },
            { word: "山", reading: "やま", romaji: "yama", level: "N5", pos: "SƠN", meanings: ["núi"] },
            { word: "登る", reading: "のぼる", romaji: "noboru", level: "N5", pos: "ĐĂNG", meanings: ["leo, trèo"], forms: ["のぼって", "のぼりました"] },
            { word: "桜", reading: "さくら", romaji: "sakura", level: "N5", pos: "ANH", meanings: ["hoa anh đào"] },
            { word: "入り口", reading: "いりぐち", romaji: "iriguchi", level: "N5", pos: "NHẬP KHẨU", meanings: ["lối vào"] },
            { word: "時間", reading: "じかん", romaji: "jikan", level: "N5", pos: "THỜI GIAN", meanings: ["thời gian, tiếng (đơn vị giờ)"] },
            { word: "分", reading: "ふん / ぷん", romaji: "fun / pun", level: "N5", pos: "PHÂN", meanings: ["phút"] },
            { word: "疲れる", reading: "つかれる", romaji: "tsukareru", level: "N5", pos: "BÌ", meanings: ["mệt, mệt mỏi"], forms: ["つかれました"] },
            { word: "会う", reading: "あう", romaji: "au", level: "N5", pos: "HỘI", meanings: ["gặp"], forms: ["会った"] },
            { word: "元気", reading: "げんき", romaji: "genki", level: "N5", pos: "NGUYÊN KHÍ", meanings: ["khỏe, đầy sức sống"] },
            { word: "声", reading: "こえ", romaji: "koe", level: "N5", pos: "THANH", meanings: ["giọng nói, tiếng"] },
            { word: "言う", reading: "いう", romaji: "iu", level: "N5", pos: "NGÔN", meanings: ["nói"], forms: ["言いました"] },
            { word: "うれしい", reading: "うれしい", romaji: "ureshii", level: "N5", meanings: ["vui, vui mừng"], forms: ["うれしかった"] },
            { word: "着く", reading: "つく", romaji: "tsuku", level: "N5", pos: "TRƯỚC", meanings: ["đến, tới nơi"], forms: ["着きました"] },
            { word: "木", reading: "き", romaji: "ki", level: "N5", pos: "MỘC", meanings: ["cây"] },
            { word: "花", reading: "はな", romaji: "hana", level: "N5", pos: "HOA", meanings: ["hoa"] },
            { word: "近く", reading: "ちかく", romaji: "chikaku", level: "N5", pos: "CẬN", meanings: ["gần, chỗ gần"] },
            { word: "女の人", reading: "おんなのひと", romaji: "onna no hito", level: "N5", pos: "NỮ NHÂN", meanings: ["người phụ nữ"] },
            { word: "聞く", reading: "きく", romaji: "kiku", level: "N5", pos: "VĂN", meanings: ["hỏi, nghe"], forms: ["聞きました"] },
            { word: "寒い", reading: "さむい", romaji: "samui", level: "N5", pos: "HÀN", meanings: ["lạnh"] },
            { word: "来月", reading: "らいげつ", romaji: "raigetsu", level: "N5", pos: "LAI NGUYỆT", meanings: ["tháng sau"] },
            { word: "行く", reading: "いく", romaji: "iku", level: "N5", pos: "HÀNH", meanings: ["đi"], forms: ["行きたい"] },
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