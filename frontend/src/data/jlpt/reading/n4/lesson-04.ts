import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "どうして「私」は①引っ越しましたか。",
        options: [
            "家族と一緒に住みたかったから",
            "家が会社から遠かったから",
            "家の近くに広い公園がなかったから",
            "一人で生活がしたかったから",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「大学を卒業して会社に入ったのですが、家から遠かったです」. Cô ấy chuyển nhà vì nhà cũ xa công ty.",
    },
    {
        prompt: "「私」が先週、散歩をしているとき、公園で見た男の人は何をしていましたか。",
        options: [
            "散歩をしていました。",
            "お茶を飲んでいました。",
            "音楽を聞いていました。",
            "ギターを弾いていました。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「木の下で男の人がギターの練習をしている音でした」. Người đàn ông đang luyện tập đàn guitar dưới gốc cây.",
    },
    {
        prompt: "②いい場所とありますが、どうして「私」はいいと思っていますか。",
        options: [
            "誰にも遠慮しないでバイオリンが弾けるから",
            "バイオリンを教えてくれる人がいるから",
            "一緒にバイオリンを弾いてくれる人がいるから",
            "周りにいる人が「私」のバイオリンをほめてくれるから",
        ],
        answerIndex: 0,
        explanation: "Ở căn hộ không chơi violin được vì sợ hàng xóm phiền, nhưng 「公園なら、誰にも遠慮しなくても良さそう」. Công viên là nơi có thể chơi mà không phải ngại ai.",
    },
];

const lesson: JlptContentLesson = {
    id: "4",
    level: "N4",
    category: "reading",
    lessonNumber: 4,
    title: "公園で見つけたいい場所",
    content: `私は半年前、家族と一緒に住んでいた家を出て、アパートに①引っ越しました。大学を卒業して会社に入ったのですが、家から遠かったです。引っ越ししてから、週末、近所にある広い公園へ散歩に行くようになりました。季節の花を見たり、公園の中の喫茶店でお茶を飲んだりして、一人で楽しみます。

先週、散歩をしているとき、音楽が聞こえてきました。最初は、公園の放送だと思いましたが、木の下で男の人がギターの練習をしている音でした。男の人のギターはとても上手でした。

私は男の人のギターを聞いて、自分のバイオリンのことを思い出しました。私は子どものころから大学を卒業するまで、家でよくバイオリンを弾いていました。でも、今のアパートでは弾けません。大きい音を出したら、近所の人にうるさいと思われるからです。でも、公園なら、誰にも遠慮しなくても良さそうです。

今日、私は公園にバイオリンを持って行って、弾いてみました。最初は、人がいる所で弾くのは、恥ずかしかったです。でも、だんだん慣れて、気にならなくなりました。たくさん弾けて、気持ちがよかったです。②いい場所が見つかりました。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{私|わたし}は{半年前|はんとしまえ}、{家族|かぞく}と{一緒|いっしょ}に{住|す}んでいた{家|いえ}を{出|で}て、アパートに①{引|ひ}っ{越|こ}しました。{大学|だいがく}を{卒業|そつぎょう}して{会社|かいしゃ}に{入|はい}ったのですが、{家|いえ}から{遠|とお}かったです。{引|ひ}っ{越|こ}ししてから、{週末|しゅうまつ}、{近所|きんじょ}にある{広|ひろ}い{公園|こうえん}へ{散歩|さんぽ}に{行|い}くようになりました。{季節|きせつ}の{花|はな}を{見|み}たり、{公園|こうえん}の{中|なか}の{喫茶店|きっさてん}でお{茶|ちゃ}を{飲|の}んだりして、{一人|ひとり}で{楽|たの}しみます。",
                vi: "Nửa năm trước, tôi rời ngôi nhà từng sống cùng gia đình và ① chuyển đến một căn hộ. Tôi tốt nghiệp đại học và vào làm công ty, nhưng nhà ở xa. Từ khi chuyển nhà, cuối tuần tôi bắt đầu đi dạo ở công viên rộng gần nhà. Tôi ngắm hoa theo mùa, uống trà ở quán cà phê trong công viên, và tận hưởng một mình.",
            },
            {
                ja: "{先週|せんしゅう}、{散歩|さんぽ}をしているとき、{音楽|おんがく}が{聞|き}こえてきました。{最初|さいしょ}は、{公園|こうえん}の{放送|ほうそう}だと{思|おも}いましたが、{木|き}の{下|した}で{男|おとこ}の{人|ひと}がギターの{練習|れんしゅう}をしている{音|おと}でした。{男|おとこ}の{人|ひと}のギターはとても{上手|じょうず}でした。",
                vi: "Tuần trước, khi đang đi dạo, tôi nghe thấy tiếng nhạc. Lúc đầu tôi tưởng là loa phát thanh của công viên, nhưng đó là tiếng một người đàn ông đang luyện guitar dưới gốc cây. Anh ấy chơi guitar rất giỏi.",
            },
            {
                ja: "{私|わたし}は{男|おとこ}の{人|ひと}のギターを{聞|き}いて、{自分|じぶん}のバイオリンのことを{思|おも}い{出|だ}しました。{私|わたし}は{子|こ}どものころから{大学|だいがく}を{卒業|そつぎょう}するまで、{家|いえ}でよくバイオリンを{弾|ひ}いていました。でも、{今|いま}のアパートでは{弾|ひ}けません。{大|おお}きい{音|おと}を{出|だ}したら、{近所|きんじょ}の{人|ひと}にうるさいと{思|おも}われるからです。でも、{公園|こうえん}なら、{誰|だれ}にも{遠慮|えんりょ}しなくても{良|よ}さそうです。",
                vi: "Nghe tiếng guitar của anh ấy, tôi nhớ đến cây violin của mình. Từ nhỏ đến khi tốt nghiệp đại học, tôi thường chơi violin ở nhà. Nhưng ở căn hộ hiện tại thì tôi không chơi được, vì nếu phát ra tiếng lớn, hàng xóm sẽ nghĩ là ồn. Nhưng nếu là công viên thì có vẻ không cần ngại ai cả.",
            },
            {
                ja: "{今日|きょう}、{私|わたし}は{公園|こうえん}にバイオリンを{持|も}って{行|い}って、{弾|ひ}いてみました。{最初|さいしょ}は、{人|ひと}がいる{所|ところ}で{弾|ひ}くのは、{恥|は}ずかしかったです。でも、だんだん{慣|な}れて、{気|き}にならなくなりました。たくさん{弾|ひ}けて、{気持|きも}ちがよかったです。②いい{場所|ばしょ}が{見|み}つかりました。",
                vi: "Hôm nay, tôi mang violin đến công viên và thử chơi. Lúc đầu, chơi ở nơi có người khiến tôi xấu hổ. Nhưng dần dần tôi quen và không còn để ý nữa. Tôi chơi được nhiều và cảm thấy thật dễ chịu. ② Tôi đã tìm được một nơi tốt.",
            },
        ],
        vocab: [
            { word: "引っ越す", reading: "ひっこす", romaji: "hikkosu", level: "N4", pos: "DẪN VIỆT", meanings: ["chuyển nhà"], forms: ["引っ越しました", "引っ越し"] },
            { word: "卒業", reading: "そつぎょう", romaji: "sotsugyou", level: "N4", pos: "TỐT NGHIỆP", meanings: ["tốt nghiệp"] },
            { word: "近所", reading: "きんじょ", romaji: "kinjo", level: "N4", pos: "CẬN SỞ", meanings: ["hàng xóm, khu vực gần nhà"] },
            { word: "公園", reading: "こうえん", romaji: "kouen", level: "N5", pos: "CÔNG VIÊN", meanings: ["công viên"] },
            { word: "喫茶店", reading: "きっさてん", romaji: "kissaten", level: "N5", pos: "KHIẾT TRÀ ĐIẾM", meanings: ["quán cà phê"] },
            { word: "最初", reading: "さいしょ", romaji: "saisho", level: "N4", pos: "TỐI SƠ", meanings: ["đầu tiên, lúc đầu"] },
            { word: "練習", reading: "れんしゅう", romaji: "renshuu", level: "N5", pos: "LUYỆN TẬP", meanings: ["luyện tập"] },
            { word: "上手", reading: "じょうず", romaji: "jouzu", level: "N5", pos: "THƯỢNG THỦ", meanings: ["giỏi"] },
            { word: "弾く", reading: "ひく", romaji: "hiku", level: "N4", pos: "ĐÀN", meanings: ["chơi (đàn, nhạc cụ dây, piano)"], forms: ["弾いて", "弾けません"] },
            { word: "思い出す", reading: "おもいだす", romaji: "omoidasu", level: "N4", pos: "TƯ XUẤT", meanings: ["nhớ ra, nhớ lại"], forms: ["思い出しました"] },
            { word: "遠慮", reading: "えんりょ", romaji: "enryo", level: "N4", pos: "VIỄN LỰ", meanings: ["ngại, giữ ý, khách sáo"] },
            { word: "恥ずかしい", reading: "はずかしい", romaji: "hazukashii", level: "N4", pos: "SỈ", meanings: ["xấu hổ, ngại"], forms: ["恥ずかしかった"] },
            { word: "慣れる", reading: "なれる", romaji: "nareru", level: "N4", pos: "QUÁN", meanings: ["quen"], forms: ["慣れて"] },
            { word: "気になる", reading: "きになる", romaji: "ki ni naru", level: "N4", pos: "KHÍ", meanings: ["bận tâm, để ý"], forms: ["気にならなく"] },
            { word: "見つかる", reading: "みつかる", romaji: "mitsukaru", level: "N4", pos: "KIẾN", meanings: ["được tìm thấy (tự động từ)"], forms: ["見つかりました"] },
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