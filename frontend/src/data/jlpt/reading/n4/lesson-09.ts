import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "ヤンさんの手紙はいつ着きましたか。",
        options: [
            "９月１日",
            "９月１０日",
            "９月１２日",
            "９月２２日",
        ],
        answerIndex: 2,
        explanation: "Bà Yamada viết: 「9月10日のお手紙、今日着きました」 và thư ghi ngày 9月12日. Tức là hôm nay (12/9) thư mới đến. 10/9 là ngày Yan viết thư, 22/9 là ngày bà đến Tokyo.",
    },
    {
        prompt: "ヤンさんの手紙がおそくなったのはどうしてですか。",
        options: [
            "ヤンさんがじこでけがをしたからです。",
            "ヤンさんがべんきょうでいそがしかったからです。",
            "ヤンさんが病気だったからです。",
            "ヤンさんがしごとで東京に行っていたからです。",
        ],
        answerIndex: 0,
        explanation: "Trong thư Yan kể về tai nạn và vết thương (「じこの後、すぐに病院でよくしらべた」「じこのこと、けがのようす」). Bà đoán là bận học hoặc bệnh, nhưng thực tế là Yan bị tai nạn bị thương nên thư đến muộn.",
    },
    {
        prompt: "ヤンさんはこの手紙を読んで、何をしますか。",
        options: [
            "山田さんに手紙を書きます。",
            "山田さんの電話をまちます。",
            "山田さんの手紙をまちます。",
            "山田さんに電話をかけます。",
        ],
        answerIndex: 3,
        explanation: "Bà Yamada viết: 「その日のつごうはどうか、電話で知らせてください。夜ならいつでも家にいますから」. Yan được nhờ gọi điện báo lịch của mình, nên Yan sẽ gọi điện cho bà.",
    },
];

const lesson: JlptContentLesson = {
    id: "9",
    level: "N4",
    category: "reading",
    lessonNumber: 9,
    title: "ヤンさんへの手紙",
    content: `ヤンさん、9月10日のお手紙、今日着きました。毎月月はじめに着くお手紙が今月は10日をすぎても来ません。それで、日本語のべんきょうがいそがしいのか、病気をしたのかとむすめと話をしていました。

お手紙を読んでほんとうにびっくりしました。じこの後、すぐに病院でよくしらべたそうですが、ほんとうにもうだいじょぶなのですか。9月22日にはしごとで東京へ行きます。その後であなたのアパートへ行きたいと思います。じこのこと、けがのようす、その後のことをもっと知りたいと思います。電話ではよくわかりませんでしたからね。そして、あなたの元気なかおが見たいです。ですから、その日のつごうはどうか、電話で知らせてください。夜ならいつでも家にいますから。

とにかく、雨の日にかさをさして、自転車にのることはもう二度としないでくださいね。では、22日に会いましょう。おだいじに。

9月12日
京都市山田よし子`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "ヤンさん、9{月|がつ}10{日|か}のお{手紙|てがみ}、{今日|きょう}{着|つ}きました。{毎月|まいつき}{月|つき}はじめに{着|つ}くお{手紙|てがみ}が{今月|こんげつ}は10{日|か}をすぎても{来|き}ません。それで、{日本語|にほんご}のべんきょうがいそがしいのか、{病気|びょうき}をしたのかとむすめと{話|はなし}をしていました。",
                vi: "Yan à, lá thư ngày 10 tháng 9 hôm nay đã đến. Thư gửi đến mỗi đầu tháng, tháng này qua cả ngày 10 vẫn chưa thấy. Vì vậy bà đã nói chuyện với con gái, không biết cháu bận học tiếng Nhật hay bị bệnh.",
            },
            {
                ja: "お{手紙|てがみ}を{読|よ}んでほんとうにびっくりしました。じこの{後|あと}、すぐに{病院|びょういん}でよくしらべたそうですが、ほんとうにもうだいじょぶなのですか。9{月|がつ}22{日|にち}にはしごとで{東京|とうきょう}へ{行|い}きます。その{後|あと}であなたのアパートへ{行|い}きたいと{思|おも}います。じこのこと、けがのようす、その{後|ご}のことをもっと{知|し}りたいと{思|おも}います。{電話|でんわ}ではよくわかりませんでしたからね。そして、あなたの{元気|げんき}なかおが{見|み}たいです。ですから、その{日|ひ}のつごうはどうか、{電話|でんわ}で{知|し}らせてください。{夜|よる}ならいつでも{家|いえ}にいますから。",
                vi: "Đọc thư, bà thật sự rất bất ngờ. Nghe nói sau tai nạn cháu đã được khám kỹ ở bệnh viện ngay, nhưng thật sự đã ổn rồi chứ? Ngày 22 tháng 9 bà đi Tokyo vì công việc. Sau đó bà muốn đến căn hộ của cháu. Bà muốn biết thêm về vụ tai nạn, tình trạng vết thương và chuyện sau đó. Vì qua điện thoại bà không hiểu rõ. Và bà cũng muốn thấy gương mặt khỏe mạnh của cháu. Vì vậy hãy gọi điện báo cho bà hôm đó cháu có tiện không nhé. Buổi tối thì lúc nào bà cũng ở nhà.",
            },
            {
                ja: "とにかく、{雨|あめ}の{日|ひ}にかさをさして、{自転車|じてんしゃ}にのることはもう{二度|にど}としないでくださいね。では、22{日|にち}に{会|あ}いましょう。おだいじに。",
                vi: "Dù sao thì, cháu đừng bao giờ che ô đi xe đạp vào ngày mưa nữa nhé. Vậy hẹn gặp ngày 22. Cháu giữ gìn sức khỏe nhé.",
            },
            {
                ja: "9{月|がつ}12{日|にち}",
                vi: "Ngày 12 tháng 9",
            },
            {
                ja: "{京都市|きょうとし}{山田|やまだ}よし{子|こ}",
                vi: "Yamada Yoshiko, thành phố Kyoto",
            },
        ],
        vocab: [
            { word: "着く", reading: "つく", romaji: "tsuku", level: "N5", pos: "TRƯỚC", meanings: ["đến, tới"], forms: ["着きました"] },
            { word: "毎月", reading: "まいつき", romaji: "maitsuki", level: "N4", pos: "MỖI NGUYỆT", meanings: ["mỗi tháng"] },
            { word: "病気", reading: "びょうき", romaji: "byouki", level: "N5", pos: "BỆNH KHÍ", meanings: ["bệnh"] },
            { word: "びっくりする", reading: "びっくりする", romaji: "bikkuri suru", level: "N4", meanings: ["ngạc nhiên, giật mình"] },
            { word: "じこ", reading: "じこ", romaji: "jiko", level: "N4", pos: "SỰ CỐ", meanings: ["tai nạn, sự cố"] },
            { word: "病院", reading: "びょういん", romaji: "byouin", level: "N5", pos: "BỆNH VIỆN", meanings: ["bệnh viện"] },
            { word: "しらべる", reading: "しらべる", romaji: "shiraberu", level: "N4", pos: "ĐIỀU", meanings: ["kiểm tra, tra cứu"], forms: ["しらべた"] },
            { word: "だいじょぶ", reading: "だいじょぶ", romaji: "daijobu", level: "N5", meanings: ["ổn, không sao (cách viết khác của だいじょうぶ)"] },
            { word: "けが", reading: "けが", romaji: "kega", level: "N4", meanings: ["vết thương, bị thương"] },
            { word: "ようす", reading: "ようす", romaji: "yousu", level: "N4", pos: "DẠNG TỬ", meanings: ["tình hình, tình trạng"] },
            { word: "つごう", reading: "つごう", romaji: "tsugou", level: "N4", pos: "ĐÔ HỢP", meanings: ["sự thuận tiện, lịch trình phù hợp"] },
            { word: "知らせる", reading: "しらせる", romaji: "shiraseru", level: "N4", pos: "TRI", meanings: ["báo, thông báo"], forms: ["知らせてください"] },
            { word: "とにかく", reading: "とにかく", romaji: "tonikaku", level: "N4", meanings: ["dù sao thì, trước hết"] },
            { word: "かさをさす", reading: "かさをさす", romaji: "kasa o sasu", level: "N4", meanings: ["che ô, giương ô"], forms: ["かさをさして"] },
            { word: "二度と〜ない", reading: "にどと〜ない", romaji: "nido to ~ nai", level: "N4", pos: "NHỊ ĐỘ", meanings: ["không bao giờ nữa"], forms: ["二度としないで"] },
            { word: "おだいじに", reading: "おだいじに", romaji: "odaijini", level: "N4", meanings: ["xin giữ gìn sức khỏe (lời chúc người bệnh)"] },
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