import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "日本ではふつう天気が悪い日とはどんな日ですか。",
        options: [
            "雨がふらない日",
            "雨がふる日",
            "風が強い日",
            "風が弱い日",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「日本では、雨がふる日は天気が悪い日と言う」. Ở Nhật thường gọi ngày mưa là ngày thời tiết xấu.",
    },
    {
        prompt: "「わたし」はどうして雨の日が好きですか。",
        options: [
            "でかける人が多いから",
            "野菜やくだものがおいしいから",
            "くつやかばんがきれいになるから",
            "いつものけしきがきれいに見えるから",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「雨の日は、木のみどりがうつくしく見える。雨がきたない空気を洗っているようで、はれの日よりきれいに見える」. Phong cảnh quen thuộc trông đẹp hơn. Người ra ngoài ít hơn (nên vắng), rau củ rẻ chứ không phải ngon hơn.",
    },
    {
        prompt: "（…………）には何を入れますか。",
        options: [
            "雨がふらない日は天気がいい日だ",
            "雨がふる日より風が強い日のほうが天気がいい",
            "天気がいいか悪いかは風の強さではきめられない",
            "天気がいいか悪いかは雨だけではきめられない",
        ],
        answerIndex: 3,
        explanation: "Tác giả thích ngày mưa và cho rằng ngày gió mạnh mới là thời tiết xấu. Vậy ý của tác giả: thời tiết tốt hay xấu không thể quyết định chỉ bằng mưa.",
    },
];

const lesson: JlptContentLesson = {
    id: "18",
    level: "N4",
    category: "reading",
    lessonNumber: 18,
    title: "雨の日",
    content: `日本では、雨がふる日は天気が悪い日と言う。どうして日本では雨がふる日だけ天気が悪いと言うのだろうか。

もちろん、雨がふるとかさをささなければならない。くつがよごれるし、かばんもぬれる。でも、わたしは雨の日が好きだ。雨の日は、木のみどりがうつくしく見える。雨がきたない空気を洗っているようで、はれの日よりきれいに見える。また、デパートや映画館は雨の日のほうがすいている。それに、わたしがいつも行くスーパーは雨の日のほうがねだんが安い。特に野菜やくだものはとても安くなるのでうれしい。

わたしは雨ではなく、風が強いほうが天気が悪いと思う。風が強い日は、よく目にごみが入ってこまる。それに、家にすなが入ったり、せんたくものがとんだりして、たいへんだからだ。

雨がふると天気が悪いと言われるけれど、わたしは（…………）と思う。みなさんはどう考えるだろうか。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{日本|にほん}では、{雨|あめ}がふる{日|ひ}は{天気|てんき}が{悪|わる}い{日|ひ}と{言|い}う。どうして{日本|にほん}では{雨|あめ}がふる{日|ひ}だけ{天気|てんき}が{悪|わる}いと{言|い}うのだろうか。",
                vi: "Ở Nhật, ngày có mưa được gọi là ngày thời tiết xấu. Tại sao ở Nhật chỉ ngày mưa mới bị gọi là thời tiết xấu nhỉ?",
            },
            {
                ja: "もちろん、{雨|あめ}がふるとかさをささなければならない。くつがよごれるし、かばんもぬれる。でも、わたしは{雨|あめ}の{日|ひ}が{好|す}きだ。{雨|あめ}の{日|ひ}は、{木|き}のみどりがうつくしく{見|み}える。{雨|あめ}がきたない{空気|くうき}を{洗|あら}っているようで、はれの{日|ひ}よりきれいに{見|み}える。また、デパートや{映画館|えいがかん}は{雨|あめ}の{日|ひ}のほうがすいている。それに、わたしがいつも{行|い}くスーパーは{雨|あめ}の{日|ひ}のほうがねだんが{安|やす}い。{特|とく}に{野菜|やさい}やくだものはとても{安|やす}くなるのでうれしい。",
                vi: "Tất nhiên, khi mưa thì phải che ô. Giày bị bẩn, cặp cũng bị ướt. Nhưng tôi thích ngày mưa. Ngày mưa, màu xanh của cây trông thật đẹp. Mưa như rửa sạch không khí bẩn nên mọi thứ trông đẹp hơn ngày nắng. Ngoài ra, trung tâm thương mại và rạp chiếu phim vào ngày mưa vắng hơn. Hơn nữa, siêu thị tôi hay đến vào ngày mưa giá rẻ hơn. Đặc biệt rau và trái cây rẻ đi nhiều nên tôi rất vui.",
            },
            {
                ja: "わたしは{雨|あめ}ではなく、{風|かぜ}が{強|つよ}いほうが{天気|てんき}が{悪|わる}いと{思|おも}う。{風|かぜ}が{強|つよ}い{日|ひ}は、よく{目|め}にごみが{入|はい}ってこまる。それに、{家|いえ}にすなが{入|はい}ったり、せんたくものがとんだりして、たいへんだからだ。",
                vi: "Tôi nghĩ không phải mưa mà ngày gió mạnh mới là thời tiết xấu. Ngày gió mạnh, bụi hay bay vào mắt rất phiền. Hơn nữa, cát bay vào nhà, đồ phơi bị thổi bay nên vất vả.",
            },
            {
                ja: "{雨|あめ}がふると{天気|てんき}が{悪|わる}いと{言|い}われるけれど、わたしは（…………）と{思|おも}う。みなさんはどう{考|かんが}えるだろうか。",
                vi: "Tuy người ta nói mưa là thời tiết xấu, nhưng tôi nghĩ rằng (…………). Mọi người nghĩ sao nhỉ?",
            },
        ],
        vocab: [
            { word: "天気", reading: "てんき", romaji: "tenki", level: "N5", pos: "THIÊN KHÍ", meanings: ["thời tiết"] },
            { word: "もちろん", reading: "もちろん", romaji: "mochiron", level: "N4", meanings: ["tất nhiên"] },
            { word: "かさをさす", reading: "かさをさす", romaji: "kasa o sasu", level: "N4", meanings: ["che ô"], forms: ["かさをささなければ"] },
            { word: "よごれる", reading: "よごれる", romaji: "yogoreru", level: "N4", meanings: ["bị bẩn"] },
            { word: "ぬれる", reading: "ぬれる", romaji: "nureru", level: "N4", meanings: ["bị ướt"] },
            { word: "みどり", reading: "みどり", romaji: "midori", level: "N4", meanings: ["màu xanh lá"] },
            { word: "空気", reading: "くうき", romaji: "kuuki", level: "N4", pos: "KHÔNG KHÍ", meanings: ["không khí"] },
            { word: "洗う", reading: "あらう", romaji: "arau", level: "N4", pos: "TẨY", meanings: ["rửa"], forms: ["洗っている"] },
            { word: "映画館", reading: "えいがかん", romaji: "eigakan", level: "N5", pos: "ẢNH HỌA QUÁN", meanings: ["rạp chiếu phim"] },
            { word: "すいている", reading: "すいている", romaji: "suite iru", level: "N4", meanings: ["vắng, không đông"] },
            { word: "ねだん", reading: "ねだん", romaji: "nedan", level: "N4", pos: "GIÁ ĐOẠN", meanings: ["giá cả"] },
            { word: "特に", reading: "とくに", romaji: "toku ni", level: "N4", pos: "ĐẶC", meanings: ["đặc biệt là"] },
            { word: "風", reading: "かぜ", romaji: "kaze", level: "N5", pos: "PHONG", meanings: ["gió"] },
            { word: "すな", reading: "すな", romaji: "suna", level: "N4", pos: "SA", meanings: ["cát"] },
            { word: "せんたくもの", reading: "せんたくもの", romaji: "sentakumono", level: "N4", meanings: ["đồ giặt, quần áo phơi"] },
            { word: "とぶ", reading: "とぶ", romaji: "tobu", level: "N4", pos: "PHI", meanings: ["bay"], forms: ["とんだり"] },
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