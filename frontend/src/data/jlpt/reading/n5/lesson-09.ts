import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "つぎの　中で、ヤンさんの　うちから　いちばん近い　店は　どれですか。",
        options: ["にくや", "パンや", "くすりや", "さかなや"],
        answerIndex: 1,
        explanation: "Bài viết: 「となりに　パンやが　あります」. Tiệm bánh mì nằm ngay bên cạnh nhà nên gần nhất. Tiệm cá nằm cạnh tiệm hoa ở phía trước, còn tiệm thuốc và tiệm thịt ở \"gần đó\".",
    },
    {
        prompt: "ヤンさんは　今日　どこへ　行きますか。",
        options: [
            "にくや、さかなや、ゆうびんきょく",
            "パンや、くすりや、ゆうびんきょく",
            "びょういん、はなや、さかなや",
            "びょういん、にくや、パンや",
        ],
        answerIndex: 0,
        explanation: "Trong tủ lạnh không có thịt gà và cá nên Yan đi mua ở tiệm thịt (にくや) và tiệm cá (さかなや). Sau đó đến bưu điện (ゆうびんきょく) mua tem.",
    },
];

const lesson: JlptContentLesson = {
    id: "9",
    level: "N5",
    category: "reading",
    lessonNumber: 9,
    title: "ヤンさんのうち",
    content: `ヤンさんの　うちは　町の　中の　べんりな　ところに　あります。
となりに　パンやが　あります。前は　はなやで、はなやの　となりは　さかなやです。近くに　くすりやと　にくやも　あります。ゆうびんきょくと　びょういんも　あります。
今日の　ゆうがた、ヤンさんの　友だちが　あそびに　来ます。ヤンさんは　とりにくの　りょうりと　さかなの　りょうりを　作ります。れいぞうこの　中に　とりにくと　さかなが　ありませんから、ヤンさんは　これから　買いものに　でかけます。それから、ゆうびんきょくへ　行って、きってを　買います。

出典：日本語能力試験 問題例集（2009）・日本語能力試験公式ウェブサイト（https://www.jlpt.jp/）`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "ヤンさんの　うちは　{町|まち}の　{中|なか}の　べんりな　ところに　あります。",
                vi: "Nhà của Yan nằm ở một nơi tiện lợi trong thành phố.",
            },
            {
                ja: "となりに　パンやが　あります。{前|まえ}は　はなやで、はなやの　となりは　さかなやです。{近|ちか}くに　くすりやと　にくやも　あります。ゆうびんきょくと　びょういんも　あります。",
                vi: "Bên cạnh có tiệm bánh mì. Phía trước là tiệm hoa, bên cạnh tiệm hoa là tiệm cá. Gần đó cũng có tiệm thuốc và tiệm thịt. Ngoài ra còn có bưu điện và bệnh viện.",
            },
            {
                ja: "{今日|きょう}の　ゆうがた、ヤンさんの　{友|とも}だちが　あそびに　{来|き}ます。ヤンさんは　とりにくの　りょうりと　さかなの　りょうりを　{作|つく}ります。れいぞうこの　{中|なか}に　とりにくと　さかなが　ありませんから、ヤンさんは　これから　{買|か}いものに　でかけます。それから、ゆうびんきょくへ　{行|い}って、きってを　{買|か}います。",
                vi: "Chiều tối hôm nay, bạn của Yan sẽ đến chơi. Yan sẽ nấu món thịt gà và món cá. Vì trong tủ lạnh không có thịt gà và cá nên bây giờ Yan ra ngoài đi mua sắm. Sau đó, Yan sẽ đến bưu điện mua tem.",
            },
        ],
        vocab: [
            { word: "町", reading: "まち", romaji: "machi", level: "N5", pos: "ĐINH", meanings: ["thị trấn, thành phố"] },
            { word: "べんり", reading: "べんり", romaji: "benri", level: "N5", meanings: ["tiện lợi"] },
            { word: "となり", reading: "となり", romaji: "tonari", level: "N5", meanings: ["bên cạnh"] },
            { word: "パンや", reading: "パンや", romaji: "panya", level: "N5", meanings: ["tiệm bánh mì"] },
            { word: "はなや", reading: "はなや", romaji: "hanaya", level: "N5", meanings: ["tiệm hoa"] },
            { word: "さかなや", reading: "さかなや", romaji: "sakanaya", level: "N5", meanings: ["tiệm cá"] },
            { word: "くすりや", reading: "くすりや", romaji: "kusuriya", level: "N5", meanings: ["tiệm thuốc"] },
            { word: "にくや", reading: "にくや", romaji: "nikuya", level: "N5", meanings: ["tiệm thịt"] },
            { word: "ゆうびんきょく", reading: "ゆうびんきょく", romaji: "yuubinkyoku", level: "N5", meanings: ["bưu điện"] },
            { word: "びょういん", reading: "びょういん", romaji: "byouin", level: "N5", meanings: ["bệnh viện"] },
            { word: "ゆうがた", reading: "ゆうがた", romaji: "yuugata", level: "N5", meanings: ["chiều tối"] },
            { word: "とりにく", reading: "とりにく", romaji: "toriniku", level: "N5", meanings: ["thịt gà"] },
            { word: "れいぞうこ", reading: "れいぞうこ", romaji: "reizouko", level: "N5", meanings: ["tủ lạnh"] },
            { word: "かいもの", reading: "かいもの", romaji: "kaimono", level: "N5", meanings: ["việc mua sắm"] },
            { word: "でかける", reading: "でかける", romaji: "dekakeru", level: "N5", meanings: ["ra ngoài"], forms: ["でかけます"] },
            { word: "きって", reading: "きって", romaji: "kitte", level: "N5", meanings: ["tem"] },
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