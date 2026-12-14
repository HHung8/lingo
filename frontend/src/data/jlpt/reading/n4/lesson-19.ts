import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "ジョンさんが日本語の勉強を始めたのはどうしてですか。",
        options: [
            "漢字をたくさんおぼえたかったから",
            "日本語でまんがを読みたいと思ったから",
            "友だちに日本のまんがをもらったから",
            "日本のまんががぜんぜんわからなかったから",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「日本語で読めるようになりたいと思って、自分で勉強を始めました」. John bắt đầu học vì muốn đọc được manga bằng tiếng Nhật. Anh ấy xem manga ở nhà bạn chứ không được bạn tặng; kanji thì nhớ được dần nhờ đọc manga chứ không phải mục đích ban đầu.",
    },
    {
        prompt: "ジョンさんはまんがについてどう思っていますか。",
        options: [
            "日本語の勉強のためにどんなまんがでも読んだほうがいい。",
            "サッカーやバスケットボールのまんが以外は読んではいけない。",
            "いろいろなまんががあるので、いいものだけえらんで読んだらいい。",
            "まんがばかり読むと人をいじめるようになるので、読まないほうがいい。",
        ],
        answerIndex: 2,
        explanation: "Bài viết: 「どんなものにもいいものと悪いものがあると思います。だから、まんがもえらんで読めばいいと思います」. Manga cũng có cái tốt cái xấu nên nên chọn lọc để đọc. Manga bắt nạt người khác là không tốt, còn manga thể thao thì chỉ là ví dụ về manga hay, không phải loại duy nhất được đọc.",
    },
    {
        prompt: "（　　　）には何を入れますか。",
        options: [
            "映画がきらいでも、毎日見ればわかるようになりますよ。",
            "日本語のまんがを読めば、漢字がおぼえられるようになりますよ。",
            "毎日れんしゅうすれば、サッカーやバスケットボールがじょうずになりますよ。",
            "英語を使って好きなことをすれば、勉強が楽しくなりますよ。",
        ],
        answerIndex: 3,
        explanation: "John là thầy dạy tiếng Anh, Takeshi thấy học tiếng Anh chán. John khuyên hãy bắt đầu từ điều mình thích, rồi hỏi Takeshi quan tâm đến gì (âm nhạc, phim). Vì vậy câu điền vào là: nếu dùng tiếng Anh để làm điều mình thích thì việc học sẽ trở nên vui.",
    },
];

const lesson: JlptContentLesson = {
    id: "19",
    level: "N4",
    category: "reading",
    lessonNumber: 19,
    title: "ジョンさんのメール",
    content: `（ジョンさんはたけしくんの中学校で英語を教えていました。つぎのぶんはジョンさんからたけしくんへのメールです。）

たけしくん
メール、ありがとう。前のメールに「英語の勉強はつまらない」と書いてありましたが、まず好きなことから始めたらどうですか。

ぼくが日本語の勉強を始めたのは中学1年のときです。友だちの家ではじめて日本のまんがを見ました。そのときは日本語がぜんぜんわからなかったのですが、えがあるから話はだいたいわかりました。日本語で読めるようになりたいと思って、自分で勉強を始めました。かんじは、むずかしかったですが、まんがを何さつも読んでいたら、かんたんなかんじはおぼえていました。

まんがはよくないと言う人もいますが、どんなものにもいいものと悪いものがあると思います。だから、まんがもえらんで読めばいいと思います。人をいじめるようなまんがはよくないですが、サッカーやバスケットボールなどスポーツのまんがはおもしろいし、読むと元気になります。

たけしくんは、何にきょうみがありますか。音楽ですか、映画ですか。（　　　）

じゃ、またメールします。
ジョン`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "（ジョンさんはたけしくんの{中学校|ちゅうがっこう}で{英語|えいご}を{教|おし}えていました。つぎのぶんはジョンさんからたけしくんへのメールです。）",
                vi: "(Anh John từng dạy tiếng Anh ở trường cấp 2 của Takeshi. Đoạn văn sau là email từ anh John gửi cho Takeshi.)",
            },
            {
                ja: "たけしくん\nメール、ありがとう。{前|まえ}のメールに「{英語|えいご}の{勉強|べんきょう}はつまらない」と{書|か}いてありましたが、まず{好|す}きなことから{始|はじ}めたらどうですか。",
                vi: "Takeshi này, cảm ơn em đã gửi email. Trong email trước em có viết \"học tiếng Anh chán\", vậy trước hết em thử bắt đầu từ những điều mình thích thì sao?",
            },
            {
                ja: "ぼくが{日本語|にほんご}の{勉強|べんきょう}を{始|はじ}めたのは{中学|ちゅうがく}1{年|ねん}のときです。{友|とも}だちの{家|いえ}ではじめて{日本|にほん}のまんがを{見|み}ました。そのときは{日本語|にほんご}がぜんぜんわからなかったのですが、えがあるから{話|はなし}はだいたいわかりました。{日本語|にほんご}で{読|よ}めるようになりたいと{思|おも}って、{自分|じぶん}で{勉強|べんきょう}を{始|はじ}めました。かんじは、むずかしかったですが、まんがを{何|なん}さつも{読|よ}んでいたら、かんたんなかんじはおぼえていました。",
                vi: "Anh bắt đầu học tiếng Nhật từ năm lớp 7. Lần đầu tiên anh xem truyện tranh Nhật ở nhà bạn. Lúc đó anh hoàn toàn không hiểu tiếng Nhật, nhưng vì có tranh nên anh cũng hiểu đại khái câu chuyện. Anh muốn có thể đọc bằng tiếng Nhật nên đã tự bắt đầu học. Chữ Hán thì khó, nhưng khi đọc nhiều cuốn manga, anh đã nhớ được những chữ Hán đơn giản.",
            },
            {
                ja: "まんがはよくないと{言|い}う{人|ひと}もいますが、どんなものにもいいものと{悪|わる}いものがあると{思|おも}います。だから、まんがもえらんで{読|よ}めばいいと{思|おも}います。{人|ひと}をいじめるようなまんがはよくないですが、サッカーやバスケットボールなどスポーツのまんがはおもしろいし、{読|よ}むと{元気|げんき}になります。",
                vi: "Có người nói manga không tốt, nhưng anh nghĩ cái gì cũng có cái tốt và cái xấu. Vì vậy, manga cũng chỉ cần chọn lọc rồi đọc là được. Những manga như bắt nạt người khác thì không tốt, nhưng manga thể thao như bóng đá, bóng rổ thì vừa thú vị, đọc xong lại thấy khỏe khoắn hẳn lên.",
            },
            {
                ja: "たけしくんは、{何|なに}にきょうみがありますか。{音楽|おんがく}ですか、{映画|えいが}ですか。（　　　）",
                vi: "Takeshi quan tâm đến điều gì? Âm nhạc hay phim ảnh? (　　　)",
            },
            {
                ja: "じゃ、またメールします。\nジョン",
                vi: "Vậy nhé, anh sẽ gửi email lại. John.",
            },
        ],
        vocab: [
            { word: "中学校", reading: "ちゅうがっこう", romaji: "chuugakkou", level: "N5", pos: "TRUNG HỌC HIỆU", meanings: ["trường cấp 2"] },
            { word: "教える", reading: "おしえる", romaji: "oshieru", level: "N5", pos: "GIÁO", meanings: ["dạy"], forms: ["教えていました"] },
            { word: "つまらない", reading: "つまらない", romaji: "tsumaranai", level: "N4", meanings: ["chán, không thú vị"] },
            { word: "まず", reading: "まず", romaji: "mazu", level: "N4", meanings: ["trước hết"] },
            { word: "始める", reading: "はじめる", romaji: "hajimeru", level: "N4", pos: "THỦY", meanings: ["bắt đầu"], forms: ["始めたら", "始めた", "始めました"] },
            { word: "まんが", reading: "まんが", romaji: "manga", level: "N5", meanings: ["truyện tranh, manga"] },
            { word: "ぜんぜん", reading: "ぜんぜん", romaji: "zenzen", level: "N5", meanings: ["hoàn toàn không (đi với phủ định)"] },
            { word: "え", reading: "え", romaji: "e", level: "N4", pos: "HỘI", meanings: ["tranh, hình vẽ"] },
            { word: "だいたい", reading: "だいたい", romaji: "daitai", level: "N4", meanings: ["đại khái, hầu hết"] },
            { word: "自分で", reading: "じぶんで", romaji: "jibun de", level: "N4", pos: "TỰ PHÂN", meanings: ["tự mình"] },
            { word: "かんじ", reading: "かんじ", romaji: "kanji", level: "N5", pos: "HÁN TỰ", meanings: ["chữ Hán"] },
            { word: "おぼえる", reading: "おぼえる", romaji: "oboeru", level: "N4", meanings: ["nhớ, ghi nhớ"], forms: ["おぼえていました"] },
            { word: "えらぶ", reading: "えらぶ", romaji: "erabu", level: "N4", pos: "TUYỂN", meanings: ["chọn"], forms: ["えらんで"] },
            { word: "いじめる", reading: "いじめる", romaji: "ijimeru", level: "N4", meanings: ["bắt nạt"] },
            { word: "きょうみ", reading: "きょうみ", romaji: "kyoumi", level: "N4", pos: "HỨNG VỊ", meanings: ["sự quan tâm, hứng thú"] },
            { word: "元気になる", reading: "げんきになる", romaji: "genki ni naru", level: "N5", pos: "NGUYÊN KHÍ", meanings: ["trở nên khỏe khoắn, có tinh thần"], forms: ["元気になります"] },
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