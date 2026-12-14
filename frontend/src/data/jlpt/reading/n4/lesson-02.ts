import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "小林さんに①行かないと言われたあと、「私」はどう思いましたか。",
        options: [
            "一人でも秋の京都に行きたい。",
            "やはり小林さんと秋の京都に行きたい。",
            "京都でなくてもいいから、小林さんと旅行に行きたい。",
            "ほかの季節に京都に行きたい。",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「ちょっと残念でしたが、私の気持ちは変わりませんでした」. Cô ấy hơi tiếc nhưng vẫn không đổi ý, nên vẫn muốn đi Kyoto vào mùa thu, dù đi một mình.",
    },
    {
        prompt: "②いいこととありますが、どんなことですか。",
        options: [
            "「私」が行ったお寺より、朝早くから開いているお寺があること",
            "「私」が行ったお寺より、庭がきれいで、すいているお寺があること",
            "「私」が行ったお寺は、朝早くから開いていて、朝はすいていること",
            "「私」が行ったお寺は、昼でもすいている日があること",
        ],
        answerIndex: 2,
        explanation: "Người ở ryokan nói: 「そのお寺には朝6時から入れますよ」「朝はあまり人がいない」. Tức là ngôi chùa cô ấy đã đến mở cửa từ sáng sớm và buổi sáng vắng người.",
    },
    {
        prompt: "③いい旅行になりましたとありますが、どうしてですか。",
        options: [
            "行きたかったお寺に行って、秋の庭をゆっくり楽しめたから",
            "旅行の前には知らなかったお寺で、秋の庭をゆっくり楽しめたから",
            "すばらしい秋の庭をゆっくり楽しめる旅館に泊まれたから",
            "人が多くてにぎやかな朝の京都のお寺を楽しめたから",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「今度は人が少なくて、すばらしい庭を楽しめました。ずっと見たいと思っていた景色がゆっくり見られて、うれしかった」. Cô ấy đã ngắm thong thả khu vườn ở ngôi chùa mình luôn muốn đến.",
    },
];

const lesson: JlptContentLesson = {
    id: "2",
    level: "N4",
    category: "reading",
    lessonNumber: 2,
    title: "京都旅行",
    content: `これはカタリーナさんが書いた作文です。

京都旅行
カタリーナ・ゴメス

先週、一人で京都に旅行に行ってきました。私は日本に来る前に、テレビで庭中の木の葉が赤くなっているお寺を見て、秋に京都に行ってみたいと思っていたのです。

旅行に行く前に、友達の小林さんを誘ってみましたが、秋の京都は人気があって人が多いから①行かないと言われました。ちょっと残念でしたが、私の気持ちは変わりませんでした。

昼ごろ京都駅に着いて、すぐにテレビで見たお寺に行きました。しかし、人が多すぎて、お寺の庭はゆっくり見られませんでした。とても残念でした。ほかのお寺や神社にも行ってみましたが同じでした。小林さんの話は本当でした。

でも、夜、旅館で②いいことを知りました。私は旅館の人に、ずっと行きたかったお寺に行ったのに、こんでいてよく見られなかったと話しました。すると、「そのお寺には朝6時から入れますよ。」と教えてくれました。朝はあまり人がいないのだそうです。

次の朝、私は6時にお寺に行きました。今度は人が少なくて、すばらしい庭を楽しめました。ずっと見たいと思っていた景色がゆっくり見られて、うれしかったです。

秋の京都は人が多かったですが、③いい旅行になりました。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{京都|きょうと}{旅行|りょこう}",
                vi: "Chuyến du lịch Kyoto",
            },
            {
                ja: "カタリーナ・ゴメス",
                vi: "Katarina Gomez",
            },
            {
                ja: "{先週|せんしゅう}、{一人|ひとり}で{京都|きょうと}に{旅行|りょこう}に{行|い}ってきました。{私|わたし}は{日本|にほん}に{来|く}る{前|まえ}に、テレビで{庭中|にわじゅう}の{木|き}の{葉|は}が{赤|あか}くなっているお{寺|てら}を{見|み}て、{秋|あき}に{京都|きょうと}に{行|い}ってみたいと{思|おも}っていたのです。",
                vi: "Tuần trước tôi đã một mình đi du lịch Kyoto. Trước khi đến Nhật, tôi xem trên TV một ngôi chùa có lá cây khắp khu vườn chuyển sang màu đỏ, và tôi đã muốn thử đến Kyoto vào mùa thu.",
            },
            {
                ja: "{旅行|りょこう}に{行|い}く{前|まえ}に、{友達|ともだち}の{小林|こばやし}さんを{誘|さそ}ってみましたが、{秋|あき}の{京都|きょうと}は{人気|にんき}があって{人|ひと}が{多|おお}いから①{行|い}かないと{言|い}われました。ちょっと{残念|ざんねん}でしたが、{私|わたし}の{気持|きも}ちは{変|か}わりませんでした。",
                vi: "Trước khi đi, tôi đã thử rủ bạn là chị Kobayashi, nhưng chị nói Kyoto mùa thu được ưa chuộng và rất đông người nên ① sẽ không đi. Tôi hơi tiếc, nhưng tâm trạng của tôi không thay đổi.",
            },
            {
                ja: "{昼|ひる}ごろ{京都駅|きょうとえき}に{着|つ}いて、すぐにテレビで{見|み}たお{寺|てら}に{行|い}きました。しかし、{人|ひと}が{多|おお}すぎて、お{寺|てら}の{庭|にわ}はゆっくり{見|み}られませんでした。とても{残念|ざんねん}でした。ほかのお{寺|てら}や{神社|じんじゃ}にも{行|い}ってみましたが{同|おな}じでした。{小林|こばやし}さんの{話|はなし}は{本当|ほんとう}でした。",
                vi: "Khoảng trưa tôi đến ga Kyoto và đến ngay ngôi chùa đã xem trên TV. Nhưng người quá đông nên tôi không thể ngắm khu vườn của chùa một cách thong thả. Tôi rất tiếc. Tôi cũng thử đến các chùa và đền khác nhưng cũng như vậy. Lời chị Kobayashi nói là thật.",
            },
            {
                ja: "でも、{夜|よる}、{旅館|りょかん}で②いいことを{知|し}りました。{私|わたし}は{旅館|りょかん}の{人|ひと}に、ずっと{行|い}きたかったお{寺|てら}に{行|い}ったのに、こんでいてよく{見|み}られなかったと{話|はな}しました。すると、「そのお{寺|てら}には{朝|あさ}6{時|じ}から{入|はい}れますよ。」と{教|おし}えてくれました。{朝|あさ}はあまり{人|ひと}がいないのだそうです。",
                vi: "Nhưng buổi tối, ở ryokan tôi biết được ② một điều tốt. Tôi kể với người ở ryokan rằng tôi đã đến ngôi chùa mình luôn muốn đến nhưng đông quá nên không ngắm được kỹ. Thế là họ cho biết: \"Chùa đó từ 6 giờ sáng đã vào được đấy.\" Nghe nói buổi sáng không có mấy người.",
            },
            {
                ja: "{次|つぎ}の{朝|あさ}、{私|わたし}は6{時|じ}にお{寺|てら}に{行|い}きました。{今度|こんど}は{人|ひと}が{少|すく}なくて、すばらしい{庭|にわ}を{楽|たの}しめました。ずっと{見|み}たいと{思|おも}っていた{景色|けしき}がゆっくり{見|み}られて、うれしかったです。",
                vi: "Sáng hôm sau, tôi đến chùa lúc 6 giờ. Lần này ít người nên tôi đã thưởng thức được khu vườn tuyệt đẹp. Tôi ngắm thong thả cảnh sắc mà mình vẫn luôn muốn xem, thật vui.",
            },
            {
                ja: "{秋|あき}の{京都|きょうと}は{人|ひと}が{多|おお}かったですが、③いい{旅行|りょこう}になりました。",
                vi: "Kyoto mùa thu tuy đông người, nhưng ③ đã trở thành một chuyến du lịch tốt.",
            },
        ],
        vocab: [
            { word: "旅行", reading: "りょこう", romaji: "ryokou", level: "N5", pos: "LỮ HÀNH", meanings: ["du lịch"] },
            { word: "庭", reading: "にわ", romaji: "niwa", level: "N4", pos: "ĐÌNH", meanings: ["vườn, sân vườn"] },
            { word: "葉", reading: "は", romaji: "ha", level: "N4", pos: "DIỆP", meanings: ["lá cây"] },
            { word: "寺", reading: "てら", romaji: "tera", level: "N4", pos: "TỰ", meanings: ["chùa"] },
            { word: "誘う", reading: "さそう", romaji: "sasou", level: "N4", pos: "DỤ", meanings: ["rủ, mời"], forms: ["誘ってみました"] },
            { word: "人気", reading: "にんき", romaji: "ninki", level: "N4", pos: "NHÂN KHÍ", meanings: ["được ưa chuộng, nổi tiếng"] },
            { word: "残念", reading: "ざんねん", romaji: "zannen", level: "N4", pos: "TÀN NIỆM", meanings: ["đáng tiếc"] },
            { word: "気持ち", reading: "きもち", romaji: "kimochi", level: "N4", pos: "KHÍ TRÌ", meanings: ["tâm trạng, cảm giác"] },
            { word: "変わる", reading: "かわる", romaji: "kawaru", level: "N4", pos: "BIẾN", meanings: ["thay đổi"], forms: ["変わりませんでした"] },
            { word: "神社", reading: "じんじゃ", romaji: "jinja", level: "N4", pos: "THẦN XÃ", meanings: ["đền thờ Thần đạo"] },
            { word: "旅館", reading: "りょかん", romaji: "ryokan", level: "N4", pos: "LỮ QUÁN", meanings: ["ryokan, nhà trọ kiểu Nhật"] },
            { word: "こむ", reading: "こむ", romaji: "komu", level: "N4", pos: "HỖN", meanings: ["đông, đông đúc"], forms: ["こんでいて"] },
            { word: "今度", reading: "こんど", romaji: "kondo", level: "N4", pos: "KIM ĐỘ", meanings: ["lần này, lần tới"] },
            { word: "景色", reading: "けしき", romaji: "keshiki", level: "N4", pos: "CẢNH SẮC", meanings: ["phong cảnh, cảnh sắc"] },
            { word: "すばらしい", reading: "すばらしい", romaji: "subarashii", level: "N4", meanings: ["tuyệt vời"] },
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