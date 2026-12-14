import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "タローのことを正しくせつめいしているのはどれですか。",
        options: [
            "友だちがタローをくれました。",
            "友だちがタローをもらいました。",
            "友だちにタローをあげました。",
            "友だちにタローをくれました。",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「タローは去年わたしが友だちからもらったかわいい子犬です」. Tức là người bạn đã cho tác giả chú chó Taro (友だちがタローをくれました).",
    },
    {
        prompt: "なぜ動物病院へ行きましたか。",
        options: [
            "タローがいたそうにないていたから。",
            "わたしは元気がないタローがしんぱいだったから。",
            "わたしは食べ物がほとんど食べられなくなったから。",
            "タローがちゅうしゃやくすりをいやがっていたから。",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「数日前からタローは元気がなく、食べ物もほとんど食べなくなりました。それでしんぱいだったので…動物病院へつれていった」. Vì lo cho Taro mất sức, ăn rất ít.",
    },
    {
        prompt: "医者は何と言いましたか。",
        options: [
            "ちゅうしゃもくすりもいやがるだろうと言いました。",
            "毎日くすりをのまさなければならないと言いました。",
            "毎日病院へつれていかなければならないと言いました。",
            "ちゅうしゃをしたのですぐによくなるだろうと言いました。",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「毎日くすりものませなければならないそうです。医者はそうすれば1週間ぐらいでよくなるだろうと言いました」. Bác sĩ nói phải cho uống thuốc mỗi ngày thì khoảng 1 tuần sẽ khỏi.",
    },
    {
        prompt: "この人（わたし）のことを正しくせつめいしているのはどれですか。",
        options: [
            "数日前から食べ物がたべられなかった。",
            "さいしょからしんぱいないだろうと思っていた。",
            "はじめしんぱいだったがあとで少し安心した。",
            "いたくてないていたが、１週間ぐらいでよくなった。",
        ],
        answerIndex: 2,
        explanation: "Lúc đầu tác giả lo lắng (「しんぱいだった」), sau khi nghe lời bác sĩ thì 「少し安心しました」. Người đau khóc và thể trạng là của Taro, không phải của tác giả.",
    },
];

const lesson: JlptContentLesson = {
    id: "10",
    level: "N4",
    category: "reading",
    lessonNumber: 10,
    title: "子犬のタロー",
    content: `きのうわたしはタローを病院へつれていきました。タローは去年わたしが友だちからもらったかわいい子犬です。数日前からタローは元気がなく、食べ物もほとんど食べなくなりました。それでしんぱいだったので近くの動物病院へつれていったのです。

病院でタローはちゅうしゃをされて、いたそうにないていました。毎日くすりものませなければならないそうです。医者はそうすれば1週間ぐらいでよくなるだろうと言いました。タローはちゅうしゃもくすりもいやがっていましたが、わたしは医者のことばを聞いて少し安心しました。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "きのうわたしはタローを{病院|びょういん}へつれていきました。タローは{去年|きょねん}わたしが{友|とも}だちからもらったかわいい{子犬|こいぬ}です。{数日前|すうじつまえ}からタローは{元気|げんき}がなく、{食|た}べ{物|もの}もほとんど{食|た}べなくなりました。それでしんぱいだったので{近|ちか}くの{動物病院|どうぶつびょういん}へつれていったのです。",
                vi: "Hôm qua tôi đã đưa Taro đến bệnh viện. Taro là chú chó con đáng yêu mà năm ngoái tôi được bạn tặng. Từ vài ngày trước Taro mất sức, cũng hầu như không ăn gì. Vì lo lắng nên tôi đã đưa nó đến bệnh viện thú y gần nhà.",
            },
            {
                ja: "{病院|びょういん}でタローはちゅうしゃをされて、いたそうにないていました。{毎日|まいにち}くすりものませなければならないそうです。{医者|いしゃ}はそうすれば1{週間|しゅうかん}ぐらいでよくなるだろうと{言|い}いました。タローはちゅうしゃもくすりもいやがっていましたが、わたしは{医者|いしゃ}のことばを{聞|き}いて{少|すこ}し{安心|あんしん}しました。",
                vi: "Ở bệnh viện, Taro bị tiêm và kêu lên như đang đau. Nghe nói phải cho nó uống thuốc mỗi ngày. Bác sĩ bảo làm vậy thì khoảng 1 tuần sẽ khỏi. Taro ghét cả tiêm lẫn thuốc, nhưng tôi nghe lời bác sĩ nên cũng yên tâm một chút.",
            },
        ],
        vocab: [
            { word: "病院", reading: "びょういん", romaji: "byouin", level: "N5", pos: "BỆNH VIỆN", meanings: ["bệnh viện"] },
            { word: "つれていく", reading: "つれていく", romaji: "tsurete iku", level: "N4", meanings: ["dẫn đi, đưa đi"], forms: ["つれていきました", "つれていった"] },
            { word: "去年", reading: "きょねん", romaji: "kyonen", level: "N5", pos: "KHỨ NIÊN", meanings: ["năm ngoái"] },
            { word: "子犬", reading: "こいぬ", romaji: "koinu", level: "N4", pos: "TỬ KHUYỂN", meanings: ["chó con"] },
            { word: "数日前", reading: "すうじつまえ", romaji: "suujitsumae", level: "N4", pos: "SỐ NHẬT TIỀN", meanings: ["vài ngày trước"] },
            { word: "元気がない", reading: "げんきがない", romaji: "genki ga nai", level: "N4", pos: "NGUYÊN KHÍ", meanings: ["không khỏe, mất sức"] },
            { word: "食べ物", reading: "たべもの", romaji: "tabemono", level: "N5", pos: "THỰC VẬT", meanings: ["đồ ăn"] },
            { word: "動物病院", reading: "どうぶつびょういん", romaji: "doubutsu byouin", level: "N4", pos: "ĐỘNG VẬT BỆNH VIỆN", meanings: ["bệnh viện thú y"] },
            { word: "ちゅうしゃ", reading: "ちゅうしゃ", romaji: "chuusha", level: "N4", pos: "CHÚ XẠ", meanings: ["tiêm"] },
            { word: "いたい", reading: "いたい", romaji: "itai", level: "N5", meanings: ["đau"], forms: ["いたそうに"] },
            { word: "なく", reading: "なく", romaji: "naku", level: "N4", meanings: ["kêu, khóc (động vật kêu)"], forms: ["ないていました"] },
            { word: "くすり", reading: "くすり", romaji: "kusuri", level: "N5", pos: "DƯỢC", meanings: ["thuốc"] },
            { word: "のませる", reading: "のませる", romaji: "nomaseru", level: "N4", meanings: ["cho uống (thể sai khiến của 飲む)"], forms: ["のませなければならない"] },
            { word: "医者", reading: "いしゃ", romaji: "isha", level: "N5", pos: "Y GIẢ", meanings: ["bác sĩ"] },
            { word: "いやがる", reading: "いやがる", romaji: "iyagaru", level: "N4", meanings: ["ghét, không muốn"], forms: ["いやがっていました"] },
            { word: "安心", reading: "あんしん", romaji: "anshin", level: "N4", pos: "AN TÂM", meanings: ["yên tâm"] },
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