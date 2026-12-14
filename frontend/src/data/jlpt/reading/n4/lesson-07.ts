import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "なぜ①「どうしよう。」と思いましたか。",
        options: [
            "友達が見つからないから",
            "間違えて東京駅で電車を降りてしまったから",
            "乗りたい電車の場所がわからないから",
            "知らない女の人に声をかけられたから",
        ],
        answerIndex: 2,
        explanation: "Bài viết: 「東京駅は広すぎて、乗り換える電車の場所がわかりませんでした」. Cô ấy không biết chỗ lên chuyến tàu cần đổi nên lúng túng nghĩ 「どうしよう」.",
    },
    {
        prompt: "なぜ山田さんは「私」に声をかけましたか。",
        options: [
            "「私」が行ったり来たりしているのを見たから",
            "「私」と一緒にお茶を飲みたいと思ったから",
            "「私」を山田さんの友達と間違えたから",
            "「私」が落としたメモを拾ったから",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「山田さんは…お茶を飲みながら、私が行ったり来たりしているのを見ていたそうです」. Chị Yamada thấy cô ấy đi qua đi lại nên lên tiếng hỏi.",
    },
    {
        prompt: "なぜ②お礼を言いましたか。",
        options: [
            "山田さんが、京都に行く新幹線がたくさんあると「私」に教えてくれたから",
            "山田さんが、帰りが遅くなるかもしれないのに、「私」を案内してくれたから",
            "山田さんが、「私」が乗る予定の電車の時間のことを心配してくれたから",
            "山田さんが、「私」の国のいろいろな人に親切にしてくれたと聞いたから",
        ],
        answerIndex: 1,
        explanation: "Chị Yamada phải về Kyoto nhưng vẫn đưa cô ấy đến tận chỗ lên tàu dù có thể về muộn (cô ấy hỏi 「時間は大丈夫ですか」 trước khi cảm ơn). Vì vậy cô ấy nói lời cảm ơn.",
    },
    {
        prompt: "（　）に入れるのに、いちばんいい文はどれですか。",
        options: [
            "仕事を頑張ろう",
            "外国に住んでみたい",
            "困っている人に親切にしよう",
            "東京駅のことをよく知りたい",
        ],
        answerIndex: 2,
        explanation: "Chị Yamada giúp vì từng được nhiều người tử tế giúp đỡ khi sống ở nước ngoài, và cô ấy cảm thấy ấm lòng. Nên câu hợp lý là 「私も山田さんみたいに困っている人に親切にしよう」.",
    },
];

const lesson: JlptContentLesson = {
    id: "7",
    level: "N4",
    category: "reading",
    lessonNumber: 7,
    title: "東京駅で会った人",
    content: `これはケイティさんが書いた作文です。

東京駅で会った人
ケイティ・ワン

先週、私は友達の家に遊びに行きました。行くときに、東京駅で電車を乗り換えなければならなかったのですが、東京駅は広すぎて、乗り換える電車の場所がわかりませんでした。それで、メモを持って駅の中を行ったり来たりしていました。

①「どうしよう。」と思って困っていたとき、山田さんという女の人が声をかけてくれました。山田さんは駅の中にある喫茶店でお茶を飲みながら、私が行ったり来たりしているのを見ていたそうです。「どうしたんですか。」と聞かれたので、「電車の場所がわからないんです。」と答えました。山田さんは私が乗る電車のところまで一緒に行ってくれました。

山田さんは仕事で東京に来ていて、今から京都に帰ると言いました。私は「時間は大丈夫ですか。」と聞きました。山田さんは「京都に行く新幹線はたくさんあるから、次のでも大丈夫です。私も、外国に住んでいたとき、いろいろな人に親切にしてもらいましたから。」と言いました。私は「本当にありがとうございます。」と②お礼を言いました。

電車に乗って、一人になった私は、山田さんの言葉を思い出して、心が温かくなりました。そして、私も山田さんみたいに（　）と思いました。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{東京駅|とうきょうえき}で{会|あ}った{人|ひと}",
                vi: "Người tôi gặp ở ga Tokyo",
            },
            {
                ja: "ケイティ・ワン",
                vi: "Katie Wang",
            },
            {
                ja: "{先週|せんしゅう}、{私|わたし}は{友達|ともだち}の{家|いえ}に{遊|あそ}びに{行|い}きました。{行|い}くときに、{東京駅|とうきょうえき}で{電車|でんしゃ}を{乗|の}り{換|か}えなければならなかったのですが、{東京駅|とうきょうえき}は{広|ひろ}すぎて、{乗|の}り{換|か}える{電車|でんしゃ}の{場所|ばしょ}がわかりませんでした。それで、メモを{持|も}って{駅|えき}の{中|なか}を{行|い}ったり{来|き}たりしていました。",
                vi: "Tuần trước, tôi đến nhà bạn chơi. Trên đường đi, tôi phải đổi tàu ở ga Tokyo, nhưng ga Tokyo quá rộng nên tôi không biết chỗ của chuyến tàu cần đổi. Vì vậy tôi cầm tờ ghi chú đi qua đi lại trong ga.",
            },
            {
                ja: "①「どうしよう。」と{思|おも}って{困|こま}っていたとき、{山田|やまだ}さんという{女|おんな}の{人|ひと}が{声|こえ}をかけてくれました。{山田|やまだ}さんは{駅|えき}の{中|なか}にある{喫茶店|きっさてん}でお{茶|ちゃ}を{飲|の}みながら、{私|わたし}が{行|い}ったり{来|き}たりしているのを{見|み}ていたそうです。「どうしたんですか。」と{聞|き}かれたので、「{電車|でんしゃ}の{場所|ばしょ}がわからないんです。」と{答|こた}えました。{山田|やまだ}さんは{私|わたし}が{乗|の}る{電車|でんしゃ}のところまで{一緒|いっしょ}に{行|い}ってくれました。",
                vi: "Khi tôi đang bối rối nghĩ ① \"Phải làm sao đây?\", một người phụ nữ tên Yamada đã lên tiếng giúp tôi. Nghe nói chị Yamada vừa uống trà ở quán cà phê trong ga vừa nhìn tôi đi qua đi lại. Khi chị hỏi: \"Có chuyện gì vậy?\", tôi trả lời: \"Cháu không biết chỗ của chuyến tàu.\" Chị Yamada đã cùng tôi đi đến chỗ chuyến tàu tôi cần lên.",
            },
            {
                ja: "{山田|やまだ}さんは{仕事|しごと}で{東京|とうきょう}に{来|き}ていて、{今|いま}から{京都|きょうと}に{帰|かえ}ると{言|い}いました。{私|わたし}は「{時間|じかん}は{大丈夫|だいじょうぶ}ですか。」と{聞|き}きました。{山田|やまだ}さんは「{京都|きょうと}に{行|い}く{新幹線|しんかんせん}はたくさんあるから、{次|つぎ}のでも{大丈夫|だいじょうぶ}です。{私|わたし}も、{外国|がいこく}に{住|す}んでいたとき、いろいろな{人|ひと}に{親切|しんせつ}にしてもらいましたから。」と{言|い}いました。{私|わたし}は「{本当|ほんとう}にありがとうございます。」と②お{礼|れい}を{言|い}いました。",
                vi: "Chị Yamada đến Tokyo vì công việc và nói bây giờ sẽ về Kyoto. Tôi hỏi: \"Chị có kịp giờ không ạ?\" Chị Yamada nói: \"Có nhiều chuyến shinkansen đi Kyoto lắm, đi chuyến sau cũng không sao. Hồi sống ở nước ngoài, chị cũng được nhiều người đối xử tử tế.\" Tôi nói \"Thật sự cảm ơn chị ạ\" để ② cảm ơn.",
            },
            {
                ja: "{電車|でんしゃ}に{乗|の}って、{一人|ひとり}になった{私|わたし}は、{山田|やまだ}さんの{言葉|ことば}を{思|おも}い{出|だ}して、{心|こころ}が{温|あたた}かくなりました。そして、{私|わたし}も{山田|やまだ}さんみたいに（　）と{思|おも}いました。",
                vi: "Lên tàu, khi chỉ còn một mình, tôi nhớ lại lời chị Yamada và lòng thấy ấm áp. Rồi tôi nghĩ: tôi cũng muốn như chị Yamada, (　).",
            },
        ],
        vocab: [
            { word: "乗り換える", reading: "のりかえる", romaji: "norikaeru", level: "N4", pos: "THỪA HOÁN", meanings: ["đổi tàu, chuyển tuyến"], forms: ["乗り換える", "乗り換えなければ"] },
            { word: "広い", reading: "ひろい", romaji: "hiroi", level: "N5", pos: "QUẢNG", meanings: ["rộng"], forms: ["広すぎて"] },
            { word: "場所", reading: "ばしょ", romaji: "basho", level: "N5", pos: "TRƯỜNG SỞ", meanings: ["nơi, chỗ"] },
            { word: "メモ", reading: "メモ", romaji: "memo", level: "N4", meanings: ["ghi chú"] },
            { word: "行ったり来たりする", reading: "いったりきたりする", romaji: "ittari kitari suru", level: "N4", meanings: ["đi qua đi lại"] },
            { word: "困る", reading: "こまる", romaji: "komaru", level: "N4", pos: "KHỐN", meanings: ["gặp khó, bối rối"], forms: ["困って"] },
            { word: "声をかける", reading: "こえをかける", romaji: "koe o kakeru", level: "N4", pos: "THANH", meanings: ["lên tiếng gọi, bắt chuyện"], forms: ["声をかけてくれました"] },
            { word: "喫茶店", reading: "きっさてん", romaji: "kissaten", level: "N5", pos: "KHIẾT TRÀ ĐIẾM", meanings: ["quán cà phê"] },
            { word: "新幹線", reading: "しんかんせん", romaji: "shinkansen", level: "N4", pos: "TÂN CÁN TUYẾN", meanings: ["tàu cao tốc shinkansen"] },
            { word: "親切", reading: "しんせつ", romaji: "shinsetsu", level: "N4", pos: "THÂN THIẾT", meanings: ["tử tế, tốt bụng"] },
            { word: "お礼", reading: "おれい", romaji: "orei", level: "N4", pos: "LỄ", meanings: ["lời cảm ơn"], forms: ["お礼を言う"] },
            { word: "言葉", reading: "ことば", romaji: "kotoba", level: "N4", pos: "NGÔN DIỆP", meanings: ["lời nói, từ ngữ"] },
            { word: "思い出す", reading: "おもいだす", romaji: "omoidasu", level: "N4", pos: "TƯ XUẤT", meanings: ["nhớ lại"], forms: ["思い出して"] },
            { word: "温かい", reading: "あたたかい", romaji: "atatakai", level: "N4", pos: "ÔN", meanings: ["ấm áp"], forms: ["温かくなりました"] },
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