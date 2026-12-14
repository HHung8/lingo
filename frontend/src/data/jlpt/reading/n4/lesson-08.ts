import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "娘は絵をかくとき、いつもどうしていましたか。",
        options: [
            "一人でかいていました。",
            "母と二人でかいていました。",
            "「私」と二人でかいていました。",
            "「私」と母と三人でかいていました。",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「私は絵が上手ではないので娘と一緒に絵をかいたことはありません。ですから、娘はいつも一人で絵をかいています」. Con gái luôn vẽ một mình.",
    },
    {
        prompt: "テレビを見たあと、「私」はどうやって絵封筒を作りましたか。",
        options: [
            "封筒に鳥と木の絵をかきました。",
            "封筒に犬の絵の切手と、草と太陽の絵の切手をはりました。",
            "封筒にはった鳥の絵の切手の周りに、木の絵をかきました。",
            "封筒にはった犬の絵の切手の周りに、草や太陽の絵をかきました。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「犬の絵の切手をはって、周りに草や太陽をかきました」. Chị dán tem hình con chó rồi vẽ cỏ và mặt trời xung quanh. Hình chim và cây là phong bì chị thấy trên TV.",
    },
    {
        prompt: "娘はきっと喜んでくれるでしょうとありますが、どうして「私」は、娘が喜ぶと思っていますか。",
        options: [
            "「私」の絵が上手になったから。",
            "「私」がきれいな封筒を作ったから。",
            "これからは「私」が娘と一緒に絵をかくから。",
            "これからは「私」が娘に絵を教えるから。",
        ],
        answerIndex: 2,
        explanation: "Chị nghĩ sẽ vẽ thêm hình đơn giản quanh bức tranh con gái vẽ, giống phong bì tranh. Nghĩa là từ giờ chị sẽ vẽ cùng con, và chị tin con sẽ vui vì điều đó (con gái vốn vui hơn khi vẽ cùng bà).",
    },
];

const lesson: JlptContentLesson = {
    id: "8",
    level: "N4",
    category: "reading",
    lessonNumber: 8,
    title: "絵封筒",
    content: `3歳になる私の娘は絵をかくのが大好きです。でも、私は絵が上手ではないので娘と一緒に絵をかいたことはありません。ですから、娘はいつも一人で絵をかいています。先週、母がうちに来たとき、娘と絵をかいて遊んでくれました。母と二人で絵をかいている娘は、いつもよりずっと楽しそうでした。

私も娘と一緒に絵をかいてあげたほうがいいかもしれないと考えていたとき、テレビで面白いものを見ました。「絵封筒」です。「絵封筒」は、封筒にはった切手の周りに自分で絵をかいて作ります。テレビで見た絵封筒の中には、上手な絵ではなくても、とてもいいものがありました。鳥の絵の切手の周りに、木をかいたものです。簡単にかいたものでしたが、かわいいと思いました。

絵封筒なら、私にもできるかもしれないと思いました。ちょうど、母に娘の写真を送ろうと思っていたので、私もやってみました。犬の絵の切手をはって、周りに草や太陽をかきました。けっこううまくできました。

絵封筒みたいに、娘のかいている絵の周りに私が簡単に絵をかくやり方だったら、私でもできそうです。娘はきっと喜んでくれるでしょう。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "3{歳|さい}になる{私|わたし}の{娘|むすめ}は{絵|え}をかくのが{大好|だいす}きです。でも、{私|わたし}は{絵|え}が{上手|じょうず}ではないので{娘|むすめ}と{一緒|いっしょ}に{絵|え}をかいたことはありません。ですから、{娘|むすめ}はいつも{一人|ひとり}で{絵|え}をかいています。{先週|せんしゅう}、{母|はは}がうちに{来|き}たとき、{娘|むすめ}と{絵|え}をかいて{遊|あそ}んでくれました。{母|はは}と{二人|ふたり}で{絵|え}をかいている{娘|むすめ}は、いつもよりずっと{楽|たの}しそうでした。",
                vi: "Con gái 3 tuổi của tôi rất thích vẽ tranh. Nhưng tôi vẽ không giỏi nên chưa bao giờ vẽ cùng con. Vì vậy con lúc nào cũng vẽ một mình. Tuần trước, khi mẹ tôi đến nhà, bà đã vẽ tranh chơi cùng con. Con gái vẽ cùng bà trông vui hơn mọi khi rất nhiều.",
            },
            {
                ja: "{私|わたし}も{娘|むすめ}と{一緒|いっしょ}に{絵|え}をかいてあげたほうがいいかもしれないと{考|かんが}えていたとき、テレビで{面白|おもしろ}いものを{見|み}ました。「{絵封筒|えふうとう}」です。「{絵封筒|えふうとう}」は、{封筒|ふうとう}にはった{切手|きって}の{周|まわ}りに{自分|じぶん}で{絵|え}をかいて{作|つく}ります。テレビで{見|み}た{絵封筒|えふうとう}の{中|なか}には、{上手|じょうず}な{絵|え}ではなくても、とてもいいものがありました。{鳥|とり}の{絵|え}の{切手|きって}の{周|まわ}りに、{木|き}をかいたものです。{簡単|かんたん}にかいたものでしたが、かわいいと{思|おも}いました。",
                vi: "Khi tôi đang nghĩ có lẽ mình cũng nên vẽ cùng con, tôi xem được một thứ thú vị trên TV. Đó là \"phong bì tranh\". \"Phong bì tranh\" được làm bằng cách tự vẽ xung quanh con tem dán trên phong bì. Trong những phong bì tranh xem trên TV, có cái rất đẹp dù không phải tranh vẽ giỏi. Đó là cái có vẽ cây xung quanh con tem hình chim. Tuy vẽ đơn giản nhưng tôi thấy rất dễ thương.",
            },
            {
                ja: "{絵封筒|えふうとう}なら、{私|わたし}にもできるかもしれないと{思|おも}いました。ちょうど、{母|はは}に{娘|むすめ}の{写真|しゃしん}を{送|おく}ろうと{思|おも}っていたので、{私|わたし}もやってみました。{犬|いぬ}の{絵|え}の{切手|きって}をはって、{周|まわ}りに{草|くさ}や{太陽|たいよう}をかきました。けっこううまくできました。",
                vi: "Tôi nghĩ nếu là phong bì tranh thì có lẽ mình cũng làm được. Đúng lúc đang định gửi ảnh con gái cho mẹ nên tôi cũng thử làm. Tôi dán con tem hình chó, rồi vẽ cỏ và mặt trời xung quanh. Làm được khá đẹp.",
            },
            {
                ja: "{絵封筒|えふうとう}みたいに、{娘|むすめ}のかいている{絵|え}の{周|まわ}りに{私|わたし}が{簡単|かんたん}に{絵|え}をかくやり{方|かた}だったら、{私|わたし}でもできそうです。{娘|むすめ}はきっと{喜|よろこ}んでくれるでしょう。",
                vi: "Nếu là cách vẽ đơn giản xung quanh bức tranh con đang vẽ, giống như phong bì tranh, thì có vẻ tôi cũng làm được. Con chắc chắn sẽ vui.",
            },
        ],
        vocab: [
            { word: "娘", reading: "むすめ", romaji: "musume", level: "N4", pos: "NƯƠNG", meanings: ["con gái"] },
            { word: "大好き", reading: "だいすき", romaji: "daisuki", level: "N5", pos: "ĐẠI HIẾU", meanings: ["rất thích"] },
            { word: "上手", reading: "じょうず", romaji: "jouzu", level: "N5", pos: "THƯỢNG THỦ", meanings: ["giỏi"] },
            { word: "絵", reading: "え", romaji: "e", level: "N5", pos: "HỘI", meanings: ["tranh"], forms: ["絵をかく"] },
            { word: "考える", reading: "かんがえる", romaji: "kangaeru", level: "N4", pos: "KHẢO", meanings: ["suy nghĩ"], forms: ["考えていた"] },
            { word: "面白い", reading: "おもしろい", romaji: "omoshiroi", level: "N5", pos: "DIỆN BẠCH", meanings: ["thú vị"] },
            { word: "封筒", reading: "ふうとう", romaji: "fuutou", level: "N4", pos: "PHONG ĐỒNG", meanings: ["phong bì"] },
            { word: "切手", reading: "きって", romaji: "kitte", level: "N4", pos: "THIẾT THỦ", meanings: ["tem"] },
            { word: "周り", reading: "まわり", romaji: "mawari", level: "N4", pos: "CHU", meanings: ["xung quanh"] },
            { word: "簡単", reading: "かんたん", romaji: "kantan", level: "N5", pos: "GIẢN ĐƠN", meanings: ["đơn giản, dễ"] },
            { word: "送る", reading: "おくる", romaji: "okuru", level: "N4", pos: "TỐNG", meanings: ["gửi"], forms: ["送ろう"] },
            { word: "草", reading: "くさ", romaji: "kusa", level: "N4", pos: "THẢO", meanings: ["cỏ"] },
            { word: "太陽", reading: "たいよう", romaji: "taiyou", level: "N4", pos: "THÁI DƯƠNG", meanings: ["mặt trời"] },
            { word: "けっこう", reading: "けっこう", romaji: "kekkou", level: "N4", meanings: ["khá là"] },
            { word: "喜ぶ", reading: "よろこぶ", romaji: "yorokobu", level: "N4", pos: "HỶ", meanings: ["vui mừng"], forms: ["喜んでくれる"] },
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