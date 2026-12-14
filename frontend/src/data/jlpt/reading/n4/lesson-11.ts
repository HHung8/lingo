import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "日本では、引っ越しをしたとき、どんな習慣がありますか。",
        options: [
            "小さな物を持って近所にあいさつする。",
            "隣の人に何か小さな物を渡す。",
            "隣の人にあいさつの手紙を書いて出す。",
            "あいさつの手紙を自分の家の玄関にはる。",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「引っ越しをしたとき、近所の家へあいさつに行く習慣があります」 và 「小さな品物を持って行くことが多い」. Tức là mang một món quà nhỏ đến chào hàng xóm.",
    },
    {
        prompt: "どうして「引っ越しのあいさつ」をしますか。",
        options: [
            "アパートなどに住むときは、ほとんどの人がしているから。",
            "引っ越しをしたら、必ずしなければならないから。",
            "「これからここに住みます」と知らせないと、失礼だから。",
            "「よろしくお願いします」という気持ちを伝えたいから。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「『これからいろいろお世話になります。どうぞよろしくお願いします。』という意味です」. Chào hỏi là để truyền đạt tấm lòng nhờ cậy, mong được giúp đỡ.",
    },
    {
        prompt: "手紙などを玄関のポストに入れておくのはどうしてですか。",
        options: [
            "あいさつに来たことを知らせたいから。",
            "あとで品物を取りに来て欲しいから。",
            "暇なときに遊びに来て欲しいから。",
            "あとで連絡してもらいたいから。",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「あいさつに行ったけれども、留守だったときは、あいさつのことばを書いた手紙などを玄関のポストに入れておくのがいい」. Để báo rằng mình đã đến chào dù chủ nhà vắng.",
    },
    {
        prompt: "最近は、どんな人が増えていますか。",
        options: [
            "一人で住む人",
            "ほかの人と住む人",
            "「引っ越しのあいさつ」をする人",
            "「引っ越しのあいさつ」をしない人",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「最近は、『引っ越しのあいさつ』をしない人も多くなっています」. Số người không chào hỏi khi chuyển nhà đang tăng.",
    },
];

const lesson: JlptContentLesson = {
    id: "11",
    level: "N4",
    category: "reading",
    lessonNumber: 11,
    title: "引っ越しのあいさつ",
    content: `日本では、むかしから引っ越しをしたとき、近所の家へあいさつに行く習慣があります。「これからいろいろお世話になります。どうぞよろしくお願いします。」という意味です。

アパートやマンションでは、自分の部屋の隣に住んでいる人や、上の部屋と下の部屋に住んでいる人などにあいさつをします。引っ越しをしたら、すぐにあいさつに行きましょう。あいさつに行くときは、小さな品物を持って行くことが多いです。例えば、タオルやせっけん、おかしなどです。しかし、大事なのはあいさつをすることなのですから、どんな物を持って行くかはあまり心配しなくてもいいです。あいさつに行ったけれども、留守だったときは、あいさつのことばを書いた手紙などを玄関のポストに入れておくのがいいです。

最近は、「引っ越しのあいさつ」をしない人も多くなっています。特に、一人で住むときは、あいさつをしない人がたくさんいます。しかし、私は「引っ越しのあいさつ」は、やはりいい習慣だと思います。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{日本|にほん}では、むかしから{引|ひ}っ{越|こ}しをしたとき、{近所|きんじょ}の{家|いえ}へあいさつに{行|い}く{習慣|しゅうかん}があります。「これからいろいろお{世話|せわ}になります。どうぞよろしくお{願|ねが}いします。」という{意味|いみ}です。",
                vi: "Ở Nhật, từ xa xưa đã có tập quán khi chuyển nhà thì đến chào các nhà hàng xóm. Ý nghĩa của nó là: \"Từ nay mong được mọi người giúp đỡ nhiều. Xin hãy chiếu cố.\"",
            },
            {
                ja: "アパートやマンションでは、{自分|じぶん}の{部屋|へや}の{隣|となり}に{住|す}んでいる{人|ひと}や、{上|うえ}の{部屋|へや}と{下|した}の{部屋|へや}に{住|す}んでいる{人|ひと}などにあいさつをします。{引|ひ}っ{越|こ}しをしたら、すぐにあいさつに{行|い}きましょう。あいさつに{行|い}くときは、{小|ちい}さな{品物|しなもの}を{持|も}って{行|い}くことが{多|おお}いです。{例|たと}えば、タオルやせっけん、おかしなどです。しかし、{大事|だいじ}なのはあいさつをすることなのですから、どんな{物|もの}を{持|も}って{行|い}くかはあまり{心配|しんぱい}しなくてもいいです。あいさつに{行|い}ったけれども、{留守|るす}だったときは、あいさつのことばを{書|か}いた{手紙|てがみ}などを{玄関|げんかん}のポストに{入|い}れておくのがいいです。",
                vi: "Ở chung cư, người ta chào người sống ở phòng bên cạnh, và người ở phòng trên, phòng dưới. Sau khi chuyển nhà, hãy đi chào ngay. Khi đi chào, thường mang theo món quà nhỏ, ví dụ như khăn tắm, xà phòng, bánh kẹo. Tuy nhiên, điều quan trọng là việc chào hỏi, nên không cần lo lắng nhiều về việc mang thứ gì. Nếu đã đến chào nhưng chủ nhà vắng, tốt nhất nên bỏ vào hộp thư ở cửa một lá thư viết lời chào.",
            },
            {
                ja: "{最近|さいきん}は、「{引|ひ}っ{越|こ}しのあいさつ」をしない{人|ひと}も{多|おお}くなっています。{特|とく}に、{一人|ひとり}で{住|す}むときは、あいさつをしない{人|ひと}がたくさんいます。しかし、{私|わたし}は「{引|ひ}っ{越|こ}しのあいさつ」は、やはりいい{習慣|しゅうかん}だと{思|おも}います。",
                vi: "Gần đây, số người không \"chào hỏi khi chuyển nhà\" cũng nhiều lên. Đặc biệt khi sống một mình, có rất nhiều người không chào. Tuy nhiên, tôi vẫn nghĩ \"chào hỏi khi chuyển nhà\" là một tập quán tốt.",
            },
        ],
        vocab: [
            { word: "引っ越し", reading: "ひっこし", romaji: "hikkoshi", level: "N4", pos: "DẪN VIỆT", meanings: ["việc chuyển nhà"] },
            { word: "近所", reading: "きんじょ", romaji: "kinjo", level: "N4", pos: "CẬN SỞ", meanings: ["hàng xóm"] },
            { word: "習慣", reading: "しゅうかん", romaji: "shuukan", level: "N4", pos: "TẬP QUÁN", meanings: ["tập quán, thói quen"] },
            { word: "お世話になる", reading: "おせわになる", romaji: "osewa ni naru", level: "N4", pos: "THẾ THOẠI", meanings: ["được giúp đỡ, được chiếu cố"] },
            { word: "意味", reading: "いみ", romaji: "imi", level: "N4", pos: "Ý VỊ", meanings: ["ý nghĩa"] },
            { word: "隣", reading: "となり", romaji: "tonari", level: "N5", pos: "LÂN", meanings: ["bên cạnh"] },
            { word: "品物", reading: "しなもの", romaji: "shinamono", level: "N4", pos: "PHẨM VẬT", meanings: ["món đồ, hàng hóa"] },
            { word: "例えば", reading: "たとえば", romaji: "tatoeba", level: "N4", pos: "LỆ", meanings: ["ví dụ"] },
            { word: "大事", reading: "だいじ", romaji: "daiji", level: "N4", pos: "ĐẠI SỰ", meanings: ["quan trọng"] },
            { word: "心配", reading: "しんぱい", romaji: "shinpai", level: "N4", pos: "TÂM PHỐI", meanings: ["lo lắng"] },
            { word: "留守", reading: "るす", romaji: "rusu", level: "N4", pos: "LƯU THỦ", meanings: ["vắng nhà"] },
            { word: "玄関", reading: "げんかん", romaji: "genkan", level: "N4", pos: "HUYỀN QUAN", meanings: ["cửa vào, tiền sảnh"] },
            { word: "ポスト", reading: "ポスト", romaji: "posuto", level: "N4", meanings: ["hộp thư"] },
            { word: "最近", reading: "さいきん", romaji: "saikin", level: "N4", pos: "TỐI CẬN", meanings: ["gần đây"] },
            { word: "特に", reading: "とくに", romaji: "toku ni", level: "N4", pos: "ĐẶC", meanings: ["đặc biệt là"] },
            { word: "やはり", reading: "やはり", romaji: "yahari", level: "N4", meanings: ["quả nhiên, vẫn là"] },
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