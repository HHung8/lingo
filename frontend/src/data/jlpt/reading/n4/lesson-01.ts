import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "「わたし」は10歳のとき、母の誕生日プレゼントをどうやって選びましたか。",
        options: [
            "自分一人で選びました。",
            "姉と一緒に選びました。",
            "姉に何がいいか聞いて選びました。",
            "母に何がいいか聞いて選びました。",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「今年は一人で選んでみる？」と姉に言われ、「うん。」と答えて、一人で本屋や花屋に行きました. Mọi năm chọn cùng chị, nhưng năm 10 tuổi thì tự chọn một mình.",
    },
    {
        prompt: "「わたし」は母に何をプレゼントしましたか。",
        options: [
            "本",
            "花",
            "花の絵",
            "ハンカチ",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「スーパーに行って、ハンカチを一枚買いました」. Đó là chiếc khăn tay có vẽ hình loài hoa mẹ thích. 「花の絵」 chỉ là họa tiết trên khăn, không phải quà.",
    },
    {
        prompt: "安心しましたとありますが、どうしてですか。",
        options: [
            "スーパーでハンカチが見つけられたから",
            "姉がプレゼントをきれいだとほめてくれたから",
            "母がプレゼントを喜んでくれたから",
            "姉が「よかったね。」と言ってくれたから",
        ],
        answerIndex: 2,
        explanation: "Bài viết: 「母が喜んでくれるかどうか心配でしたが、母はハンカチを見て『とてもきれいね。ありがとう。』と言いました。わたしはとても安心しました」. Cô ấy lo mẹ có vui không, và khi mẹ vui thì yên tâm.",
    },
    {
        prompt: "この文章で、「わたし」が一番言いたかったことは何ですか。",
        options: [
            "初めて一人で買い物ができて、とても楽しかったこと",
            "プレゼントがなかなか選べなくて、困ったこと",
            "自分が少し大人になったと思えて、うれしかったこと",
            "母がプレゼントを喜んでくれるかどうか、心配だったこと",
        ],
        answerIndex: 2,
        explanation: "Đoạn đầu: 「初めて自分が少し大人になったと思ったのは、10歳のときでした。とてもうれしかった」, đoạn cuối: 「もう子どもじゃないと思ったときの思い出です」. Ý chính là cảm giác mình đã lớn hơn một chút và rất vui.",
    },
];

const lesson: JlptContentLesson = {
    id: "1",
    level: "N4",
    category: "reading",
    lessonNumber: 1,
    title: "少し大人になったとき",
    content: `わたしが、初めて自分が少し大人になったと思ったのは、10歳のときでした。とてもうれしかったことを今でもよく覚えています。

10歳になるまで、わたしは毎年、姉と一緒に両親の誕生日プレゼントを選んでいました。しかし10歳になって、母の誕生日プレゼントについて姉と話しているとき、姉が「今年は一人で選んでみる？」と言いました。わたしはびっくりしましたが、少し考えてから「うん。」と答えました。そして、プレゼントを選びに、一人で本屋に行ったり、花屋に行ったりしました。

母の誕生日の前の日曜日に、わたしはスーパーに行って、ハンカチを一枚買いました。母の好きな花の絵がかいてあるハンカチでした。母が喜んでくれるかどうか心配でしたが、母はハンカチを見て「とてもきれいね。ありがとう。」と言いました。わたしはとても安心しました。姉もにこにこしながら、「よかったね。」と言ってくれました。

もう子どもじゃないと思ったときの思い出です。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "わたしが、{初|はじ}めて{自分|じぶん}が{少|すこ}し{大人|おとな}になったと{思|おも}ったのは、10{歳|さい}のときでした。とてもうれしかったことを{今|いま}でもよく{覚|おぼ}えています。",
                vi: "Lần đầu tiên tôi nghĩ rằng mình đã lớn hơn một chút là khi tôi 10 tuổi. Đến tận bây giờ tôi vẫn nhớ rõ là mình đã rất vui.",
            },
            {
                ja: "10{歳|さい}になるまで、わたしは{毎年|まいとし}、{姉|あね}と{一緒|いっしょ}に{両親|りょうしん}の{誕生日|たんじょうび}プレゼントを{選|えら}んでいました。しかし10{歳|さい}になって、{母|はは}の{誕生日|たんじょうび}プレゼントについて{姉|あね}と{話|はな}しているとき、{姉|あね}が「{今年|ことし}は{一人|ひとり}で{選|えら}んでみる？」と{言|い}いました。わたしはびっくりしましたが、{少|すこ}し{考|かんが}えてから「うん。」と{答|こた}えました。そして、プレゼントを{選|えら}びに、{一人|ひとり}で{本屋|ほんや}に{行|い}ったり、{花屋|はなや}に{行|い}ったりしました。",
                vi: "Cho đến khi 10 tuổi, năm nào tôi cũng cùng chị chọn quà sinh nhật cho bố mẹ. Nhưng khi tôi 10 tuổi, lúc đang nói chuyện với chị về quà sinh nhật của mẹ, chị nói: \"Năm nay em thử chọn một mình nhé?\" Tôi ngạc nhiên nhưng suy nghĩ một chút rồi trả lời: \"Vâng.\" Rồi tôi đi chọn quà một mình, khi thì đến hiệu sách, khi thì đến tiệm hoa.",
            },
            {
                ja: "{母|はは}の{誕生日|たんじょうび}の{前|まえ}の{日曜日|にちようび}に、わたしはスーパーに{行|い}って、ハンカチを{一枚|いちまい}{買|か}いました。{母|はは}の{好|す}きな{花|はな}の{絵|え}がかいてあるハンカチでした。{母|はは}が{喜|よろこ}んでくれるかどうか{心配|しんぱい}でしたが、{母|はは}はハンカチを{見|み}て「とてもきれいね。ありがとう。」と{言|い}いました。わたしはとても{安心|あんしん}しました。{姉|あね}もにこにこしながら、「よかったね。」と{言|い}ってくれました。",
                vi: "Vào Chủ nhật trước sinh nhật mẹ, tôi đến siêu thị và mua một chiếc khăn tay. Đó là chiếc khăn tay có vẽ hình loài hoa mẹ thích. Tôi lo không biết mẹ có vui không, nhưng mẹ nhìn chiếc khăn rồi nói: \"Đẹp quá. Cảm ơn con.\" Tôi rất yên tâm. Chị cũng vừa cười tươi vừa nói: \"Tốt quá nhỉ.\"",
            },
            {
                ja: "もう{子|こ}どもじゃないと{思|おも}ったときの{思|おも}い{出|で}です。",
                vi: "Đó là kỷ niệm về lúc tôi nghĩ rằng mình không còn là trẻ con nữa.",
            },
        ],
        vocab: [
            { word: "初めて", reading: "はじめて", romaji: "hajimete", level: "N4", pos: "SƠ", meanings: ["lần đầu tiên"] },
            { word: "自分", reading: "じぶん", romaji: "jibun", level: "N5", pos: "TỰ PHÂN", meanings: ["bản thân, tự mình"] },
            { word: "少し", reading: "すこし", romaji: "sukoshi", level: "N5", pos: "THIỂU", meanings: ["một chút"] },
            { word: "大人", reading: "おとな", romaji: "otona", level: "N4", pos: "ĐẠI NHÂN", meanings: ["người lớn"] },
            { word: "覚える", reading: "おぼえる", romaji: "oboeru", level: "N4", pos: "GIÁC", meanings: ["nhớ, ghi nhớ"], forms: ["覚えています"] },
            { word: "毎年", reading: "まいとし", romaji: "maitoshi", level: "N4", pos: "MỖI NIÊN", meanings: ["mỗi năm, hằng năm"] },
            { word: "姉", reading: "あね", romaji: "ane", level: "N5", pos: "TỶ", meanings: ["chị gái (của mình)"] },
            { word: "両親", reading: "りょうしん", romaji: "ryoushin", level: "N4", pos: "LƯỠNG THÂN", meanings: ["bố mẹ, cha mẹ"] },
            { word: "誕生日", reading: "たんじょうび", romaji: "tanjoubi", level: "N5", pos: "ĐẢN SINH NHẬT", meanings: ["sinh nhật"] },
            { word: "選ぶ", reading: "えらぶ", romaji: "erabu", level: "N4", pos: "TUYỂN", meanings: ["chọn, lựa chọn"], forms: ["選んで", "選びに"] },
            { word: "びっくりする", reading: "びっくりする", romaji: "bikkuri suru", level: "N4", meanings: ["ngạc nhiên, giật mình"], forms: ["びっくりしました"] },
            { word: "考える", reading: "かんがえる", romaji: "kangaeru", level: "N4", pos: "KHẢO", meanings: ["suy nghĩ"], forms: ["考えてから"] },
            { word: "答える", reading: "こたえる", romaji: "kotaeru", level: "N4", pos: "ĐÁP", meanings: ["trả lời"], forms: ["答えました"] },
            { word: "本屋", reading: "ほんや", romaji: "honya", level: "N5", pos: "BẢN ỐC", meanings: ["hiệu sách"] },
            { word: "花屋", reading: "はなや", romaji: "hanaya", level: "N5", pos: "HOA ỐC", meanings: ["tiệm hoa"] },
            { word: "ハンカチ", reading: "ハンカチ", romaji: "hankachi", level: "N5", meanings: ["khăn tay"] },
            { word: "喜ぶ", reading: "よろこぶ", romaji: "yorokobu", level: "N4", pos: "HỶ", meanings: ["vui mừng, vui lòng"], forms: ["喜んで"] },
            { word: "心配", reading: "しんぱい", romaji: "shinpai", level: "N4", pos: "TÂM PHỐI", meanings: ["lo lắng"] },
            { word: "安心", reading: "あんしん", romaji: "anshin", level: "N4", pos: "AN TÂM", meanings: ["yên tâm, nhẹ nhõm"], forms: ["安心しました"] },
            { word: "にこにこ", reading: "にこにこ", romaji: "nikoniko", level: "N4", meanings: ["(cười) tươi, mỉm cười"] },
            { word: "思い出", reading: "おもいで", romaji: "omoide", level: "N4", pos: "TƯ XUẤT", meanings: ["kỷ niệm, hồi ức"] },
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