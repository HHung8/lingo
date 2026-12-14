import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "東京では人々はどうしてそんなにたくさんゴミを捨てるのか。",
        options: [
            "東京にはゴミ捨て場がたくさんあって、捨てるのに便利だから。",
            "プラスチック用品はゴミになるのがとても速いから。",
            "経済の発展で生活がゆたかになって、物を大切にしないから。",
            "店では売っている商品を不必要な紙で何度も包んでいるから。",
        ],
        answerIndex: 2,
        explanation: "Bài viết: 「経済は早いスピードで発展し始めた。…みんながものを大切に使うより、捨てるほうがいいと思って何でも捨てるようになった」. Kinh tế phát triển, đời sống sung túc hơn nên người ta không còn trân trọng đồ vật.",
    },
    {
        prompt: "このようにとあるが、どのようにすることか。",
        options: [
            "物を少なく作ること。",
            "物をたくさん作ること。",
            "使ったものをもう一度利用すること。",
            "使った物をゴミ捨て場に捨てないこと。",
        ],
        answerIndex: 2,
        explanation: "Bài viết: 「新聞紙からはトイレットペーパーやノートを作ることができます。このようにこれからは使ったものをもう一度使うことを考えなければならない」. 「このように」 chỉ việc tái sử dụng đồ đã dùng.",
    },
    {
        prompt: "著者の考えに合うものはどれか。",
        options: [
            "資源の少ない日本では、市民達にゴミの捨て方をもう一度考え直してほしい。",
            "東京のような都市では人が多いので、たくさんのゴミが出てもしかたがない。",
            "品物にはできるだけ紙や袋などを使わないようにしてほしい。",
            "外国から石油を輸入する一方、ゴミを外国へ輸出すればいい。",
        ],
        answerIndex: 0,
        explanation: "Tác giả nói Nhật nhập khẩu nhiều tài nguyên như dầu mỏ, gỗ, và nếu dùng lại đồ đã dùng thì có thể dùng tài nguyên một cách quý trọng. Vì vậy tác giả muốn người dân nghĩ lại cách vứt rác.",
    },
];

const lesson: JlptContentLesson = {
    id: "15",
    level: "N4",
    category: "reading",
    lessonNumber: 15,
    title: "東京のごみ問題",
    content: `1964年の東京オリンピックのころから、日本の経済は早いスピードで発展し始めた。それと一緒に東京はごみがどんどん多くなってきました。みんながものを大切に使うより、捨てるほうがいいと思って何でも捨てるようになったからです。

東京の町のごみ置き場にはいろいろなものが捨てられています。まだ使えるテレビやステレオ、冷蔵庫や椅子などが捨ててあります。そのほか、家庭ではプラスチック製品をたくさん使っています。スーパーでは肉も果物もプラスチックに入れて売っています。ですから、それを毎日買うとプラスチックのごみが増えてしまいます。スーパーでの買い物は便利でいいのですが、これが困った問題です。若い人はコーラやジュースをよく飲みますが、飲んだ後の缶もごみになります。また、会社ではコピーやファクシミリを使うので、紙がたくさん捨てられます。

それで、東京にごみを捨てる場所がなくなって困っています。今までは、何も考えないですぐ捨てていました。しかし、新聞紙からはトイレットペーパーやノートを作ることができます。このようにこれからは使ったものをもう一度使うことを考えなければならないでしょう。日本は外国から石油・木材などたくさんの資源を輸入して、いろいろなものを作っています。一度使ったものをまた使えば、その資源を大切に使うことができるのです。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "1964{年|ねん}の{東京|とうきょう}オリンピックのころから、{日本|にほん}の{経済|けいざい}は{早|はや}いスピードで{発展|はってん}し{始|はじ}めた。それと{一緒|いっしょ}に{東京|とうきょう}はごみがどんどん{多|おお}くなってきました。みんながものを{大切|たいせつ}に{使|つか}うより、{捨|す}てるほうがいいと{思|おも}って{何|なん}でも{捨|す}てるようになったからです。",
                vi: "Từ khoảng thời gian Olympic Tokyo năm 1964, kinh tế Nhật Bản bắt đầu phát triển với tốc độ nhanh. Cùng với đó, rác ở Tokyo ngày càng nhiều lên. Đó là vì mọi người nghĩ vứt đi thì tốt hơn là dùng đồ một cách trân trọng, nên cái gì cũng vứt.",
            },
            {
                ja: "{東京|とうきょう}の{町|まち}のごみ{置|お}き{場|ば}にはいろいろなものが{捨|す}てられています。まだ{使|つか}えるテレビやステレオ、{冷蔵庫|れいぞうこ}や{椅子|いす}などが{捨|す}ててあります。そのほか、{家庭|かてい}ではプラスチック{製品|せいひん}をたくさん{使|つか}っています。スーパーでは{肉|にく}も{果物|くだもの}もプラスチックに{入|い}れて{売|う}っています。ですから、それを{毎日|まいにち}{買|か}うとプラスチックのごみが{増|ふ}えてしまいます。スーパーでの{買|か}い{物|もの}は{便利|べんり}でいいのですが、これが{困|こま}った{問題|もんだい}です。{若|わか}い{人|ひと}はコーラやジュースをよく{飲|の}みますが、{飲|の}んだ{後|あと}の{缶|かん}もごみになります。また、{会社|かいしゃ}ではコピーやファクシミリを{使|つか}うので、{紙|かみ}がたくさん{捨|す}てられます。",
                vi: "Ở bãi rác của các khu phố Tokyo có vứt đủ thứ. Tivi, dàn âm thanh, tủ lạnh, ghế... còn dùng được vẫn bị vứt. Ngoài ra, các gia đình dùng rất nhiều sản phẩm nhựa. Ở siêu thị, cả thịt lẫn trái cây đều được đựng trong nhựa để bán. Vì vậy mua hằng ngày thì rác nhựa sẽ tăng lên. Mua sắm ở siêu thị tiện lợi và tốt, nhưng đây lại là vấn đề đáng lo. Người trẻ hay uống cola, nước ngọt, và lon sau khi uống cũng thành rác. Ngoài ra, ở công ty dùng máy photo và fax nên giấy bị vứt rất nhiều.",
            },
            {
                ja: "それで、{東京|とうきょう}にごみを{捨|す}てる{場所|ばしょ}がなくなって{困|こま}っています。{今|いま}までは、{何|なに}も{考|かんが}えないですぐ{捨|す}てていました。しかし、{新聞紙|しんぶんし}からはトイレットペーパーやノートを{作|つく}ることができます。このようにこれからは{使|つか}ったものをもう{一度|いちど}{使|つか}うことを{考|かんが}えなければならないでしょう。{日本|にほん}は{外国|がいこく}から{石油|せきゆ}・{木材|もくざい}などたくさんの{資源|しげん}を{輸入|ゆにゅう}して、いろいろなものを{作|つく}っています。{一度|いちど}{使|つか}ったものをまた{使|つか}えば、その{資源|しげん}を{大切|たいせつ}に{使|つか}うことができるのです。",
                vi: "Vì vậy, Tokyo đang gặp khó vì không còn chỗ để vứt rác. Trước giờ người ta vứt ngay mà không suy nghĩ gì. Nhưng từ giấy báo có thể làm ra giấy vệ sinh và vở. Như vậy, từ nay chúng ta phải nghĩ đến việc dùng lại những thứ đã dùng. Nhật Bản nhập khẩu nhiều tài nguyên như dầu mỏ, gỗ từ nước ngoài để làm ra đủ loại đồ vật. Nếu dùng lại đồ đã dùng một lần thì có thể sử dụng tài nguyên đó một cách trân trọng.",
            },
        ],
        vocab: [
            { word: "経済", reading: "けいざい", romaji: "keizai", level: "N4", pos: "KINH TẾ", meanings: ["kinh tế"] },
            { word: "発展", reading: "はってん", romaji: "hatten", level: "N4", pos: "PHÁT TRIỂN", meanings: ["phát triển"], forms: ["発展し始めた"] },
            { word: "どんどん", reading: "どんどん", romaji: "dondon", level: "N4", meanings: ["ngày càng, liên tục"] },
            { word: "大切", reading: "たいせつ", romaji: "taisetsu", level: "N4", pos: "ĐẠI THIẾT", meanings: ["quan trọng, trân trọng"] },
            { word: "捨てる", reading: "すてる", romaji: "suteru", level: "N4", pos: "XẢ", meanings: ["vứt"], forms: ["捨てて", "捨てられて"] },
            { word: "ごみ置き場", reading: "ごみおきば", romaji: "gomi okiba", level: "N4", pos: "TRÍ TRƯỜNG", meanings: ["chỗ để rác"] },
            { word: "冷蔵庫", reading: "れいぞうこ", romaji: "reizouko", level: "N4", pos: "LÃNH TÀNG KHỐ", meanings: ["tủ lạnh"] },
            { word: "家庭", reading: "かてい", romaji: "katei", level: "N4", pos: "GIA ĐÌNH", meanings: ["gia đình, hộ gia đình"] },
            { word: "製品", reading: "せいひん", romaji: "seihin", level: "N4", pos: "CHẾ PHẨM", meanings: ["sản phẩm"] },
            { word: "増える", reading: "ふえる", romaji: "fueru", level: "N4", pos: "TĂNG", meanings: ["tăng lên"], forms: ["増えてしまいます"] },
            { word: "問題", reading: "もんだい", romaji: "mondai", level: "N5", pos: "VẤN ĐỀ", meanings: ["vấn đề"] },
            { word: "缶", reading: "かん", romaji: "kan", level: "N4", pos: "PHỮU", meanings: ["lon, hộp kim loại"] },
            { word: "新聞紙", reading: "しんぶんし", romaji: "shinbunshi", level: "N4", pos: "TÂN VĂN CHỈ", meanings: ["giấy báo"] },
            { word: "石油", reading: "せきゆ", romaji: "sekiyu", level: "N4", pos: "THẠCH DU", meanings: ["dầu mỏ"] },
            { word: "資源", reading: "しげん", romaji: "shigen", level: "N4", pos: "TƯ NGUYÊN", meanings: ["tài nguyên"] },
            { word: "輸入", reading: "ゆにゅう", romaji: "yunyuu", level: "N4", pos: "THÂU NHẬP", meanings: ["nhập khẩu"] },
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