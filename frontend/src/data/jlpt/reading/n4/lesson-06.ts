import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "①お知らせのお手紙には、どんなことが書いてありましたか。",
        options: [
            "南小学校の子どもたちが、秋山さんの家を一か月前に訪ねたこと",
            "南小学校の子どもたちが、秋山さんの家を一か月後に訪ねること",
            "75歳以上の人が南小学校を訪ねることが、一か月前に決まったこと",
            "75歳以上の人が、南小学校を一か月後に訪ねることが決まったこと",
        ],
        answerIndex: 1,
        explanation: "Bà Akiyama 「お知らせのお手紙をもらってから、みなさんが来るのを一か月間ずっと楽しみにしていました」. Tức là thư báo rằng một tháng sau các em học sinh Trường Tiểu học Minami sẽ đến thăm nhà bà.",
    },
    {
        prompt: "②心配でしたとありますが、心配だったのはどんなことですか。",
        options: [
            "自分が用意したお菓子や料理を小学生が喜んでくれるかどうか",
            "若い人たちが用意したお菓子や料理を小学生が食べてくれるかどうか",
            "子どもの好きなお菓子や料理を自分が食べられるかどうか",
            "お菓子や料理を自分がたくさん用意できるかどうか",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「用意したお菓子や料理を、みなさんが食べてくれるかどうか、ちょっと心配でした」. Bà lo các em có ăn bánh kẹo và món ăn do chính bà chuẩn bị hay không.",
    },
    {
        prompt: "③うれしかったのですとありますが、うれしかったのはどんなことですか。",
        options: [
            "子どもたちと料理を作ったり、子どもたちから楽しい話を聞いたりしたこと",
            "子どもたちと話ができたり、子どもたちが掃除をしてくれたりしたこと",
            "外国に住んでいる娘と二人の男の子が、家に遊びに来てくれたこと",
            "子どもたちが帰るとき、泣かないで「さようなら。」と言えたこと",
        ],
        answerIndex: 1,
        explanation: "Bà vui vì được nghe nhiều chuyện vui từ các em (「楽しい話もいろいろ聞けました」) và các em đã dọn dẹp giúp (「掃除もしてくれました」). Bà không nấu ăn cùng các em, và con gái cùng các cháu sống ở nước ngoài.",
    },
    {
        prompt: "秋山さんがこの手紙で一番言いたいことは何ですか。",
        options: [
            "みんなが帰るとき、泣きそうになってしまってごめんなさい。",
            "家族が近くにいないので、ぜひまた手伝いに来てください。",
            "ぜひ一度、みんなで私の家へ遊びに来てみてください。",
            "家に来てくれて、本当にありがとうございました。",
        ],
        answerIndex: 3,
        explanation: "Thư mở đầu bằng 「先週の金曜日は家に来てくれて、ありがとうございました」 rồi kể lại những điều bà vui khi các em đến. Ý chính là lời cảm ơn vì các em đã đến thăm.",
    },
];

const lesson: JlptContentLesson = {
    id: "6",
    level: "N4",
    category: "reading",
    lessonNumber: 6,
    title: "秋山さんの手紙",
    content: `これは秋山さんが南小学校の子どもたちに書いた手紙です。

南小学校6年のみなさんへ

先週の金曜日は家に来てくれて、ありがとうございました。

南小学校では、75歳以上の人が一人で住んでいる家を訪ねて、話をしたり、掃除をしたりすることを、もう5年も続けているそうですね。私は、①お知らせのお手紙をもらってから、みなさんが来るのを一か月間ずっと楽しみにしていました。

私の家には、若い人たちが来ることがあまりありません。ですから、用意したお菓子や料理を、みなさんが食べてくれるかどうか、ちょっと②心配でした。でも、喜んでたくさん食べてくれましたね。

楽しい話もいろいろ聞けました。今川くんが犬にお菓子を取られた話は、思い出すと、今でも笑ってしまいます。大きい声を出して笑ったことは、最近はほとんどありませんでした。それから、掃除もしてくれました。高い所の窓は、汚れたままになっていたのですが、山下さんたちがいすに上がってきれいにしてくれたので、とても明るくなりました。

私には娘がいて、娘には男の子が二人いますが、今は外国に住んでいるので、あまり会えません。みなさんが帰るときは、泣きそうになってしまってごめんなさいね。でも、本当に③うれしかったのです。

また、いつか遊びに来てください。
2013年10月23日
秋山静子`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{南小学校|みなみしょうがっこう}6{年|ねん}のみなさんへ",
                vi: "Gửi các em lớp 6 Trường Tiểu học Minami",
            },
            {
                ja: "{先週|せんしゅう}の{金曜日|きんようび}は{家|いえ}に{来|き}てくれて、ありがとうございました。",
                vi: "Thứ Sáu tuần trước, cảm ơn các em đã đến nhà bà.",
            },
            {
                ja: "{南小学校|みなみしょうがっこう}では、75{歳|さい}{以上|いじょう}の{人|ひと}が{一人|ひとり}で{住|す}んでいる{家|いえ}を{訪|たず}ねて、{話|はなし}をしたり、{掃除|そうじ}をしたりすることを、もう5{年|ねん}も{続|つづ}けているそうですね。{私|わたし}は、①お{知|し}らせのお{手紙|てがみ}をもらってから、みなさんが{来|く}るのを{一|いっ}か{月間|げつかん}ずっと{楽|たの}しみにしていました。",
                vi: "Nghe nói Trường Tiểu học Minami đã duy trì suốt 5 năm việc đến thăm nhà những người từ 75 tuổi trở lên sống một mình, trò chuyện và dọn dẹp. Từ khi nhận được ① lá thư thông báo, bà đã mong chờ các em đến suốt một tháng.",
            },
            {
                ja: "{私|わたし}の{家|いえ}には、{若|わか}い{人|ひと}たちが{来|く}ることがあまりありません。ですから、{用意|ようい}したお{菓子|かし}や{料理|りょうり}を、みなさんが{食|た}べてくれるかどうか、ちょっと②{心配|しんぱい}でした。でも、{喜|よろこ}んでたくさん{食|た}べてくれましたね。",
                vi: "Nhà bà ít khi có người trẻ đến. Vì vậy bà hơi ② lo không biết các em có ăn bánh kẹo và món ăn bà chuẩn bị không. Nhưng các em đã vui vẻ ăn thật nhiều nhỉ.",
            },
            {
                ja: "{楽|たの}しい{話|はなし}もいろいろ{聞|き}けました。{今川|いまがわ}くんが{犬|いぬ}にお{菓子|かし}を{取|と}られた{話|はなし}は、{思|おも}い{出|だ}すと、{今|いま}でも{笑|わら}ってしまいます。{大|おお}きい{声|こえ}を{出|だ}して{笑|わら}ったことは、{最近|さいきん}はほとんどありませんでした。それから、{掃除|そうじ}もしてくれました。{高|たか}い{所|ところ}の{窓|まど}は、{汚|よご}れたままになっていたのですが、{山下|やました}さんたちがいすに{上|あ}がってきれいにしてくれたので、とても{明|あか}るくなりました。",
                vi: "Bà cũng được nghe nhiều chuyện vui. Chuyện em Imagawa bị chó giành mất bánh, nhớ lại bây giờ bà vẫn bật cười. Gần đây bà hầu như không có dịp cười thành tiếng lớn. Rồi các em còn dọn dẹp giúp nữa. Cửa sổ chỗ cao vẫn còn bẩn, nhưng các em như Yamashita đã đứng lên ghế lau sạch nên căn phòng sáng hẳn lên.",
            },
            {
                ja: "{私|わたし}には{娘|むすめ}がいて、{娘|むすめ}には{男|おとこ}の{子|こ}が{二人|ふたり}いますが、{今|いま}は{外国|がいこく}に{住|す}んでいるので、あまり{会|あ}えません。みなさんが{帰|かえ}るときは、{泣|な}きそうになってしまってごめんなさいね。でも、{本当|ほんとう}に③うれしかったのです。",
                vi: "Bà có con gái, con gái bà có hai cháu trai, nhưng hiện giờ họ sống ở nước ngoài nên bà ít khi gặp được. Lúc các em ra về, bà suýt khóc, xin lỗi các em nhé. Nhưng thật sự bà đã rất ③ vui.",
            },
            {
                ja: "また、いつか{遊|あそ}びに{来|き}てください。",
                vi: "Hôm nào đó, hãy lại đến chơi nhé.",
            },
            {
                ja: "2013{年|ねん}10{月|がつ}23{日|にち}",
                vi: "Ngày 23 tháng 10 năm 2013",
            },
            {
                ja: "{秋山|あきやま}{静子|しずこ}",
                vi: "Akiyama Shizuko",
            },
        ],
        vocab: [
            { word: "訪ねる", reading: "たずねる", romaji: "tazuneru", level: "N4", pos: "PHỎNG", meanings: ["đến thăm"], forms: ["訪ねて"] },
            { word: "掃除", reading: "そうじ", romaji: "souji", level: "N5", pos: "TẢO TRỪ", meanings: ["dọn dẹp"] },
            { word: "続ける", reading: "つづける", romaji: "tsuzukeru", level: "N4", pos: "TỤC", meanings: ["tiếp tục, duy trì"], forms: ["続けている"] },
            { word: "知らせ", reading: "しらせ", romaji: "shirase", level: "N4", pos: "TRI", meanings: ["thông báo, tin báo"] },
            { word: "若い", reading: "わかい", romaji: "wakai", level: "N4", pos: "NHƯỢC", meanings: ["trẻ"] },
            { word: "用意", reading: "ようい", romaji: "youi", level: "N4", pos: "DỤNG Ý", meanings: ["chuẩn bị"], forms: ["用意した"] },
            { word: "お菓子", reading: "おかし", romaji: "okashi", level: "N4", pos: "QUẢ TỬ", meanings: ["bánh kẹo"] },
            { word: "心配", reading: "しんぱい", romaji: "shinpai", level: "N4", pos: "TÂM PHỐI", meanings: ["lo lắng"] },
            { word: "喜ぶ", reading: "よろこぶ", romaji: "yorokobu", level: "N4", pos: "HỶ", meanings: ["vui mừng"], forms: ["喜んで"] },
            { word: "最近", reading: "さいきん", romaji: "saikin", level: "N4", pos: "TỐI CẬN", meanings: ["gần đây"] },
            { word: "汚れる", reading: "よごれる", romaji: "yogoreru", level: "N4", pos: "Ô", meanings: ["bị bẩn"], forms: ["汚れた"] },
            { word: "明るい", reading: "あかるい", romaji: "akarui", level: "N5", pos: "MINH", meanings: ["sáng"], forms: ["明るく"] },
            { word: "娘", reading: "むすめ", romaji: "musume", level: "N4", pos: "NƯƠNG", meanings: ["con gái"] },
            { word: "外国", reading: "がいこく", romaji: "gaikoku", level: "N5", pos: "NGOẠI QUỐC", meanings: ["nước ngoài"] },
            { word: "泣く", reading: "なく", romaji: "naku", level: "N4", pos: "KHẤP", meanings: ["khóc"], forms: ["泣きそう"] },
            { word: "遊びに来る", reading: "あそびにくる", romaji: "asobi ni kuru", level: "N4", pos: "DU LAI", meanings: ["đến chơi"], forms: ["遊びに来てください"] },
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