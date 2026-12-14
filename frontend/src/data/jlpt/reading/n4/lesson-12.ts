import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "アンさんは日本へ来る前、何をしていましたか。",
        options: [
            "会社ではたらいていました。",
            "店でケーキを作っていました。",
            "にんぎょうを作っていました。",
            "高校に通っていました。",
        ],
        answerIndex: 0,
        explanation: "Mariko hỏi 「今も前と同じ会社で仕事をしていますか」, nghĩa là An đang làm việc ở công ty cũ, cùng công ty như trước. Vậy trước đó An đã làm việc ở công ty.",
    },
    {
        prompt: "正しいものはどれですか。",
        options: [
            "まりこさんは今友だちがあまりいません。",
            "まりこさんは高校へ行くのに時間がかかります。",
            "まりこさんは今勉強がむずかしくてたいへんです。",
            "まりこさんは高校に入ってからバスケットボールをはじめました。",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「高校は家から遠いので、電車に乗って通わなければなりません。一時間もかかるので、少したいへんです」. Mariko mất 1 tiếng để đến trường. Các ý khác sai: bạn mới nhiều, học chưa khó, và chơi bóng rổ ở trường cấp 3 là tiếp tục chứ không phải mới bắt đầu.",
    },
    {
        prompt: "手紙をいっしょに何の写真を送りますか。",
        options: [
            "まりこさんがとったアンさんの写真。",
            "まりこさんとりょうしんの写真。",
            "まりこさんと友だちの写真。",
            "まりこさんの高校の写真。",
        ],
        answerIndex: 2,
        explanation: "Bài viết: 「その時に友だちととった写真をいっしょに送ります」. Đó là ảnh Mariko chụp cùng bạn ở công viên.",
    },
];

const lesson: JlptContentLesson = {
    id: "12",
    level: "N4",
    category: "reading",
    lessonNumber: 12,
    title: "アンさんへの手紙",
    content: `アンさん、こんにちは。お元気ですか。今も前と同じ会社で仕事をしていますか。毎日いそがしいですか。アンさんが、三月に国へ帰ってから、私の家は少しさびしくなりました。アンさんが使っていたへやは今はだれも使っていません。父も母もよくアンさんのことを話しています。私もアンさんにいただいたにんぎょうを見て楽しかった時のことを思い出しています。そしてアンさんに教えていただいたケーキをときどき作っています。私は四月に高校生になりました。高校は家から遠いので、電車に乗って通わなければなりません。一時間もかかるので、少したいへんです。勉強はまだそれほどむずかしくありません。高校でもバスケットボールをつづけています。新しい友だちがたくさんできました。おととい、アンさんといっしょに行ったこうえんへ高校の友だちと行きました。いろいろな花が咲いていて、とてもきれいでした。その時に友だちととった写真をいっしょに送ります。それでは、また手紙を書きます。5月7日。さとうまりこ。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "アンさん、こんにちは。お{元気|げんき}ですか。{今|いま}も{前|まえ}と{同|おな}じ{会社|かいしゃ}で{仕事|しごと}をしていますか。{毎日|まいにち}いそがしいですか。アンさんが、{三月|さんがつ}に{国|くに}へ{帰|かえ}ってから、{私|わたし}の{家|いえ}は{少|すこ}しさびしくなりました。アンさんが{使|つか}っていたへやは{今|いま}はだれも{使|つか}っていません。{父|ちち}も{母|はは}もよくアンさんのことを{話|はな}しています。{私|わたし}もアンさんにいただいたにんぎょうを{見|み}て{楽|たの}しかった{時|とき}のことを{思|おも}い{出|だ}しています。そしてアンさんに{教|おし}えていただいたケーキをときどき{作|つく}っています。",
                vi: "Chào An. Bạn có khỏe không? Bây giờ bạn vẫn làm việc ở công ty như trước chứ? Mỗi ngày bạn có bận không? Từ khi bạn về nước vào tháng Ba, nhà mình trở nên hơi vắng vẻ. Căn phòng bạn từng dùng bây giờ không ai dùng. Bố mẹ mình cũng hay nhắc đến bạn. Mình cũng nhìn con búp bê bạn tặng và nhớ lại những lúc vui. Và thỉnh thoảng mình làm bánh kem bạn đã dạy.",
            },
            {
                ja: "{私|わたし}は{四月|しがつ}に{高校生|こうこうせい}になりました。{高校|こうこう}は{家|いえ}から{遠|とお}いので、{電車|でんしゃ}に{乗|の}って{通|かよ}わなければなりません。{一時間|いちじかん}もかかるので、{少|すこ}したいへんです。{勉強|べんきょう}はまだそれほどむずかしくありません。{高校|こうこう}でもバスケットボールをつづけています。{新|あたら}しい{友|とも}だちがたくさんできました。",
                vi: "Mình đã trở thành học sinh cấp 3 vào tháng Tư. Trường cấp 3 xa nhà nên mình phải đi tàu điện đến trường. Mất tận 1 tiếng nên hơi vất vả. Việc học thì chưa khó lắm. Ở cấp 3 mình vẫn tiếp tục chơi bóng rổ. Mình có nhiều bạn mới.",
            },
            {
                ja: "おととい、アンさんといっしょに{行|い}ったこうえんへ{高校|こうこう}の{友|とも}だちと{行|い}きました。いろいろな{花|はな}が{咲|さ}いていて、とてもきれいでした。その{時|とき}に{友|とも}だちととった{写真|しゃしん}をいっしょに{送|おく}ります。それでは、また{手紙|てがみ}を{書|か}きます。",
                vi: "Hôm kia, mình cùng bạn cấp 3 đến công viên mà trước đây mình từng đi cùng bạn. Nhiều loài hoa đang nở, rất đẹp. Mình gửi kèm ảnh chụp cùng bạn bè hôm đó. Vậy nhé, mình sẽ lại viết thư cho bạn.",
            },
            {
                ja: "5{月|がつ}7{日|か}。さとうまりこ。",
                vi: "Ngày 7 tháng 5. Satou Mariko.",
            },
        ],
        vocab: [
            { word: "元気", reading: "げんき", romaji: "genki", level: "N5", pos: "NGUYÊN KHÍ", meanings: ["khỏe"] },
            { word: "同じ", reading: "おなじ", romaji: "onaji", level: "N5", pos: "ĐỒNG", meanings: ["giống, cùng"] },
            { word: "さびしい", reading: "さびしい", romaji: "sabishii", level: "N4", meanings: ["cô đơn, vắng vẻ"], forms: ["さびしくなりました"] },
            { word: "使う", reading: "つかう", romaji: "tsukau", level: "N5", pos: "SỬ", meanings: ["dùng"], forms: ["使っていた"] },
            { word: "にんぎょう", reading: "にんぎょう", romaji: "ningyou", level: "N4", pos: "NHÂN HÌNH", meanings: ["búp bê"] },
            { word: "思い出す", reading: "おもいだす", romaji: "omoidasu", level: "N4", pos: "TƯ XUẤT", meanings: ["nhớ lại"], forms: ["思い出して"] },
            { word: "高校生", reading: "こうこうせい", romaji: "koukousei", level: "N4", pos: "CAO HIỆU SINH", meanings: ["học sinh cấp 3"] },
            { word: "遠い", reading: "とおい", romaji: "tooi", level: "N5", pos: "VIỄN", meanings: ["xa"] },
            { word: "通う", reading: "かよう", romaji: "kayou", level: "N4", pos: "THÔNG", meanings: ["đi đi về về (trường, chỗ làm)"], forms: ["通わなければ"] },
            { word: "かかる", reading: "かかる", romaji: "kakaru", level: "N5", meanings: ["mất (thời gian, tiền)"] },
            { word: "たいへん", reading: "たいへん", romaji: "taihen", level: "N4", meanings: ["vất vả, khó khăn"] },
            { word: "それほど", reading: "それほど", romaji: "sorehodo", level: "N4", meanings: ["đến mức đó, không... lắm"] },
            { word: "つづける", reading: "つづける", romaji: "tsuzukeru", level: "N4", pos: "TỤC", meanings: ["tiếp tục"], forms: ["つづけています"] },
            { word: "バスケットボール", reading: "バスケットボール", romaji: "basukettobooru", level: "N4", meanings: ["bóng rổ"] },
            { word: "おととい", reading: "おととい", romaji: "ototoi", level: "N5", meanings: ["hôm kia"] },
            { word: "咲く", reading: "さく", romaji: "saku", level: "N4", pos: "TIẾU", meanings: ["nở (hoa)"], forms: ["咲いて"] },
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