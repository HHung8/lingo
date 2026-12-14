import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "どうして「私」は内村さんと一緒に山に行くことにしましたか。",
        options: [
            "内村さんが山で昼ご飯を作ってくれると言ったから。",
            "内村さんに山を好きになってもらいたかったから。",
            "内村さんも山が好きなことがわかったから。",
            "内村さんの好きな山に登ってみたかったから。",
        ],
        answerIndex: 2,
        explanation: "Bài viết: 「内村さんも山が好きなことがわかりました。それで、私がよく行く山に、一緒に行くことになりました」. Vì biết anh Uchimura cũng thích leo núi nên hai người cùng đi.",
    },
    {
        prompt: "どうして①ちょっと残念でしたか。",
        options: [
            "山のいちばん上で弁当が食べられなかったから。",
            "持ってきた弁当がおいしくなかったから。",
            "咲いていた花があまりきれいではなかったから。",
            "花の写真を撮る時間が短かったから。",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「私はちょっと残念でした。山の上で食べたかったからです」. Cô ấy muốn ăn cơm hộp trên đỉnh núi nhưng đã ăn giữa đường.",
    },
    {
        prompt: "②山の新しい楽しみとありますが、どんな楽しみですか。",
        options: [
            "山の上で景色を見る楽しみ。",
            "山の上で昼ご飯を食べる楽しみ。",
            "山の登り方を人に教える楽しみ。",
            "山に咲いている花の写真を撮る楽しみ。",
        ],
        answerIndex: 3,
        explanation: "Anh Uchimura dạy cách chụp hoa trên núi, cô ấy thử chụp và thấy vui (「私も少し撮ってみて、楽しくなりました」). Niềm vui mới là chụp ảnh hoa nở trên núi.",
    },
];

const lesson: JlptContentLesson = {
    id: "5",
    level: "N4",
    category: "reading",
    lessonNumber: 5,
    title: "山の新しい楽しみ",
    content: `私の趣味は山に登ることです。山のいちばん上で景色を見ながら昼ご飯を食べるのが、私の楽しみです。

先週、会社の先輩の内村さんと話していて、内村さんも山が好きなことがわかりました。それで、私がよく行く山に、一緒に行くことになりました。

週末、私たちは山の近くの駅で会って、山に向かいました。1時間ぐらい登ったとき、内村さんが止まって、「珍しい花が咲いていますね。ここで少し休みませんか。」と言ったので、休むことにしました。

内村さんは「少し」と言ったのに、ずっと花の写真をとっていて、12時になってしまいました。それで、私たちは弁当を食べました。私は①ちょっと残念でした。山の上で食べたかったからです。弁当を食べながら、内村さんは撮った写真を見せてくれました。とてもきれいだったので、私も撮ってみたくなりました。

昼ご飯のあとで、内村さんは山の花の上手な撮り方を教えてくれました。私も少し撮ってみて、楽しくなりました。そして、2時間ぐらい写真を撮って、山をおりました。山に行って、上まで登らないで帰ったのは初めてでした。でも、とてもいい一日でした。

内村さんと山に行って、私は②山の新しい楽しみを知りました。また一緒に山に行きたいと思います。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{私|わたし}の{趣味|しゅみ}は{山|やま}に{登|のぼ}ることです。{山|やま}のいちばん{上|うえ}で{景色|けしき}を{見|み}ながら{昼|ひる}ご{飯|はん}を{食|た}べるのが、{私|わたし}の{楽|たの}しみです。",
                vi: "Sở thích của tôi là leo núi. Niềm vui của tôi là vừa ngắm cảnh vừa ăn cơm trưa trên đỉnh núi.",
            },
            {
                ja: "{先週|せんしゅう}、{会社|かいしゃ}の{先輩|せんぱい}の{内村|うちむら}さんと{話|はな}していて、{内村|うちむら}さんも{山|やま}が{好|す}きなことがわかりました。それで、{私|わたし}がよく{行|い}く{山|やま}に、{一緒|いっしょ}に{行|い}くことになりました。",
                vi: "Tuần trước, khi nói chuyện với anh Uchimura, đàn anh ở công ty, tôi biết anh ấy cũng thích núi. Vì vậy chúng tôi quyết định cùng đi đến ngọn núi tôi hay đi.",
            },
            {
                ja: "{週末|しゅうまつ}、{私|わたし}たちは{山|やま}の{近|ちか}くの{駅|えき}で{会|あ}って、{山|やま}に{向|む}かいました。1{時間|じかん}ぐらい{登|のぼ}ったとき、{内村|うちむら}さんが{止|と}まって、「{珍|めずら}しい{花|はな}が{咲|さ}いていますね。ここで{少|すこ}し{休|やす}みませんか。」と{言|い}ったので、{休|やす}むことにしました。",
                vi: "Cuối tuần, chúng tôi gặp nhau ở ga gần núi rồi hướng về phía núi. Khi leo được khoảng 1 tiếng, anh Uchimura dừng lại và nói: \"Có loài hoa hiếm đang nở nhỉ. Mình nghỉ một chút ở đây nhé?\" nên chúng tôi quyết định nghỉ.",
            },
            {
                ja: "{内村|うちむら}さんは「{少|すこ}し」と{言|い}ったのに、ずっと{花|はな}の{写真|しゃしん}をとっていて、12{時|じ}になってしまいました。それで、{私|わたし}たちは{弁当|べんとう}を{食|た}べました。{私|わたし}は①ちょっと{残念|ざんねん}でした。{山|やま}の{上|うえ}で{食|た}べたかったからです。{弁当|べんとう}を{食|た}べながら、{内村|うちむら}さんは{撮|と}った{写真|しゃしん}を{見|み}せてくれました。とてもきれいだったので、{私|わたし}も{撮|と}ってみたくなりました。",
                vi: "Anh Uchimura nói \"một chút\" nhưng cứ mải chụp ảnh hoa mãi, và đã đến 12 giờ. Thế là chúng tôi ăn cơm hộp. Tôi ① hơi tiếc, vì tôi muốn ăn trên đỉnh núi. Vừa ăn cơm hộp, anh Uchimura vừa cho tôi xem những tấm ảnh anh đã chụp. Ảnh rất đẹp nên tôi cũng muốn thử chụp.",
            },
            {
                ja: "{昼|ひる}ご{飯|はん}のあとで、{内村|うちむら}さんは{山|やま}の{花|はな}の{上手|じょうず}な{撮|と}り{方|かた}を{教|おし}えてくれました。{私|わたし}も{少|すこ}し{撮|と}ってみて、{楽|たの}しくなりました。そして、2{時間|じかん}ぐらい{写真|しゃしん}を{撮|と}って、{山|やま}をおりました。{山|やま}に{行|い}って、{上|うえ}まで{登|のぼ}らないで{帰|かえ}ったのは{初|はじ}めてでした。でも、とてもいい{一日|いちにち}でした。",
                vi: "Sau bữa trưa, anh Uchimura chỉ cho tôi cách chụp hoa núi cho đẹp. Tôi cũng thử chụp một chút và thấy vui. Rồi chúng tôi chụp ảnh khoảng 2 tiếng và xuống núi. Đi núi mà không leo lên tới đỉnh rồi quay về là lần đầu tiên. Nhưng đó là một ngày rất tuyệt.",
            },
            {
                ja: "{内村|うちむら}さんと{山|やま}に{行|い}って、{私|わたし}は②{山|やま}の{新|あたら}しい{楽|たの}しみを{知|し}りました。また{一緒|いっしょ}に{山|やま}に{行|い}きたいと{思|おも}います。",
                vi: "Đi núi cùng anh Uchimura, tôi đã biết ② một niềm vui mới của núi. Tôi muốn lại cùng đi núi với anh ấy.",
            },
        ],
        vocab: [
            { word: "趣味", reading: "しゅみ", romaji: "shumi", level: "N5", pos: "THÚ VỊ", meanings: ["sở thích"] },
            { word: "登る", reading: "のぼる", romaji: "noboru", level: "N4", pos: "ĐĂNG", meanings: ["leo, trèo"], forms: ["登った", "登らない"] },
            { word: "先輩", reading: "せんぱい", romaji: "senpai", level: "N4", pos: "TIÊN BỐI", meanings: ["đàn anh, tiền bối"] },
            { word: "向かう", reading: "むかう", romaji: "mukau", level: "N4", pos: "HƯỚNG", meanings: ["hướng về, đi tới"], forms: ["向かいました"] },
            { word: "止まる", reading: "とまる", romaji: "tomaru", level: "N4", pos: "CHỈ", meanings: ["dừng lại"], forms: ["止まって"] },
            { word: "珍しい", reading: "めずらしい", romaji: "mezurashii", level: "N4", pos: "TRÂN", meanings: ["hiếm, lạ"] },
            { word: "咲く", reading: "さく", romaji: "saku", level: "N4", pos: "TIẾU", meanings: ["nở (hoa)"], forms: ["咲いて"] },
            { word: "休む", reading: "やすむ", romaji: "yasumu", level: "N5", pos: "HƯU", meanings: ["nghỉ"], forms: ["休みませんか"] },
            { word: "弁当", reading: "べんとう", romaji: "bentou", level: "N4", pos: "BIỆN ĐƯƠNG", meanings: ["cơm hộp"] },
            { word: "撮る", reading: "とる", romaji: "toru", level: "N4", pos: "TOÁT", meanings: ["chụp (ảnh)"], forms: ["撮った", "撮って"] },
            { word: "撮り方", reading: "とりかた", romaji: "torikata", level: "N4", pos: "TOÁT PHƯƠNG", meanings: ["cách chụp"] },
            { word: "教える", reading: "おしえる", romaji: "oshieru", level: "N5", pos: "GIÁO", meanings: ["dạy, chỉ"], forms: ["教えてくれました"] },
            { word: "初めて", reading: "はじめて", romaji: "hajimete", level: "N4", pos: "SƠ", meanings: ["lần đầu tiên"] },
            { word: "新しい", reading: "あたらしい", romaji: "atarashii", level: "N5", pos: "TÂN", meanings: ["mới"] },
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