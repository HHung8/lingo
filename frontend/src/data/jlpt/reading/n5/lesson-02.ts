import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    { prompt: "ハンさんは どこの ひとですか。", options: ["にほんじん", "ベトナムじん", "アメリカじん"], answerIndex: 1, explanation: "Bài viết: 「ベトナムじんです」。" },
    { prompt: "へやは おおきいですか。", options: ["はい、とても おおきいです", "いいえ、あまり おおきくないです", "わかりません"], answerIndex: 1, explanation: "Bài viết: 「あまり おおきくないです」。" },
    { prompt: "つくえの うえに なにが ありますか。", options: ["ほんと ノート", "かばんと ペン", "じしょと けしゴム"], answerIndex: 0, explanation: "Bài viết: 「つくえの うえに ほんと ノートが あります」。" },
    { prompt: "あれは なんの ほんですか。", options: ["えいごの ほん", "にほんごの ほん", "かんじの ほん"], answerIndex: 2, explanation: "Bài viết: 「あれは かんじの ほんです」。" },
    { prompt: "じしょは あたらしいですか。", options: ["はい、あたらしいです", "いいえ、ふるいです", "わかりません"], answerIndex: 0, explanation: "Bài viết: 「その じしょは あたらしいです」。" },
    { prompt: "かばんの なかに なにが ありますか。", options: ["ほんと ノート", "ペンと けしゴム", "つくえと いす"], answerIndex: 1, explanation: "Bài viết: 「かばんの なかに ペンと けしゴムが あります」。" },
    { prompt: "タンさんは だれですか。", options: ["せんせい", "ハンさんの ともだち", "ハンさんの おとうさん"], answerIndex: 1, explanation: "Bài viết: 「わたしの ともだちです。なまえは タンさんです」。" },
    { prompt: "ハンさんの へやは どうですか。", options: ["にぎやかです", "きたないです", "しずかです"], answerIndex: 2, explanation: "Bài viết: 「わたしの へやは しずかです」。" },
];

const lesson: JlptContentLesson = {
    id: "2",
    level: "N5",
    category: "reading",
    lessonNumber: 2,
    title: "私の部屋",
    content: `私はハンです。ベトナム人です。私は学生です。
これは私の部屋です。部屋はあまり大きくないです。でも、とてもきれいです。
これは机です。机の上に本とノートがあります。これは日本語の本です。それは英語の本です。あの本は何の本ですか。あれは漢字の本です。
これは私の辞書です。日本語の辞書です。その辞書は新しいです。これは誰のノートですか。それは私のノートです。
あそこに鞄があります。これは私の鞄です。鞄の中にペンと消しゴムがあります。ペンは新しいです。消しゴムは古いです。
あの人は誰ですか。あの人は私の友達です。名前はタンさんです。タンさんも学生です。これはタンさんの鞄です。
私の部屋は静かです。私はここで日本語を勉強します。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{私|わたし}はハンです。ベトナム{人|じん}です。{私|わたし}は{学生|がくせい}です。",
                vi: "Tôi là Hân. Tôi là người Việt Nam. Tôi là sinh viên.",
            },
            {
                ja: "これは{私|わたし}の{部屋|へや}です。{部屋|へや}はあまり{大|おお}きくないです。でも、とてもきれいです。",
                vi: "Đây là phòng của tôi. Phòng không lớn lắm. Nhưng rất sạch đẹp.",
            },
            {
                ja: "これは{机|つくえ}です。{机|つくえ}の{上|うえ}に{本|ほん}とノートがあります。これは{日本語|にほんご}の{本|ほん}です。それは{英語|えいご}の{本|ほん}です。あの{本|ほん}は{何|なん}の{本|ほん}ですか。あれは{漢字|かんじ}の{本|ほん}です。",
                vi: "Đây là cái bàn. Trên bàn có sách và vở. Đây là sách tiếng Nhật. Đó là sách tiếng Anh. Quyển sách kia là sách gì vậy? Kia là sách Hán tự.",
            },
            {
                ja: "これは{私|わたし}の{辞書|じしょ}です。{日本語|にほんご}の{辞書|じしょ}です。その{辞書|じしょ}は{新|あたら}しいです。これは{誰|だれ}のノートですか。それは{私|わたし}のノートです。",
                vi: "Đây là từ điển của tôi. Là từ điển tiếng Nhật. Cuốn từ điển đó mới. Đây là vở của ai vậy? Đó là vở của tôi.",
            },
            {
                ja: "あそこに{鞄|かばん}があります。これは{私|わたし}の{鞄|かばん}です。{鞄|かばん}の{中|なか}にペンと{消|け}しゴムがあります。ペンは{新|あたら}しいです。{消|け}しゴムは{古|ふる}いです。",
                vi: "Ở đằng kia có cái cặp. Đây là cặp của tôi. Trong cặp có bút và cục tẩy. Bút thì mới. Cục tẩy thì cũ.",
            },
            {
                ja: "あの{人|ひと}は{誰|だれ}ですか。あの{人|ひと}は{私|わたし}の{友達|ともだち}です。{名前|なまえ}はタンさんです。タンさんも{学生|がくせい}です。これはタンさんの{鞄|かばん}です。",
                vi: "Người kia là ai vậy? Người đó là bạn của tôi. Tên là Tân. Tân cũng là sinh viên. Đây là cặp của Tân.",
            },
            {
                ja: "{私|わたし}の{部屋|へや}は{静|しず}かです。{私|わたし}はここで{日本語|にほんご}を{勉強|べんきょう}します。",
                vi: "Phòng của tôi yên tĩnh. Tôi học tiếng Nhật ở đây.",
            },
        ],
        vocab: [
            { word: "私", reading: "わたし", romaji: "watashi", level: "N5", pos: "TƯ", meanings: ["tôi"] },
            { word: "学生", reading: "がくせい", romaji: "gakusei", level: "N5", pos: "HỌC SINH", meanings: ["học sinh, sinh viên"] },
            { word: "ベトナム人", reading: "ベトナムじん", romaji: "betonamujin", level: "N5", meanings: ["người Việt Nam"] },
            { word: "部屋", reading: "へや", romaji: "heya", level: "N5", meanings: ["căn phòng"] },
            { word: "大きい", reading: "おおきい", romaji: "ookii", level: "N5", pos: "ĐẠI", meanings: ["to, lớn"], forms: ["大きく"] },
            { word: "きれい", reading: "きれい", romaji: "kirei", level: "N5", meanings: ["đẹp, sạch sẽ"] },
            { word: "机", reading: "つくえ", romaji: "tsukue", level: "N5", pos: "KỶ", meanings: ["cái bàn"] },
            { word: "上", reading: "うえ", romaji: "ue", level: "N5", pos: "THƯỢNG", meanings: ["trên, phía trên"] },
            { word: "本", reading: "ほん", romaji: "hon", level: "N5", pos: "BẢN", meanings: ["sách"] },
            { word: "日本語", reading: "にほんご", romaji: "nihongo", level: "N5", pos: "NHẬT BẢN NGỮ", meanings: ["tiếng Nhật"] },
            { word: "英語", reading: "えいご", romaji: "eigo", level: "N5", pos: "ANH NGỮ", meanings: ["tiếng Anh"] },
            { word: "何", reading: "なに / なん", romaji: "nani / nan", level: "N5", pos: "HÀ", meanings: ["cái gì"] },
            { word: "漢字", reading: "かんじ", romaji: "kanji", level: "N5", pos: "HÁN TỰ", meanings: ["chữ Hán"] },
            { word: "辞書", reading: "じしょ", romaji: "jisho", level: "N5", pos: "TỪ THƯ", meanings: ["từ điển"] },
            { word: "新しい", reading: "あたらしい", romaji: "atarashii", level: "N5", pos: "TÂN", meanings: ["mới"] },
            { word: "誰", reading: "だれ", romaji: "dare", level: "N5", pos: "THUỲ", meanings: ["ai"] },
            { word: "鞄", reading: "かばん", romaji: "kaban", level: "N5", meanings: ["cái cặp, túi xách"] },
            { word: "中", reading: "なか", romaji: "naka", level: "N5", pos: "TRUNG", meanings: ["bên trong"] },
            { word: "消しゴム", reading: "けしゴム", romaji: "keshigomu", level: "N5", meanings: ["cục tẩy"] },
            { word: "古い", reading: "ふるい", romaji: "furui", level: "N5", pos: "CỔ", meanings: ["cũ"] },
            { word: "人", reading: "ひと", romaji: "hito", level: "N5", pos: "NHÂN", meanings: ["người"] },
            { word: "友達", reading: "ともだち", romaji: "tomodachi", level: "N5", pos: "HỮU ĐẠT", meanings: ["bạn bè"] },
            { word: "名前", reading: "なまえ", romaji: "namae", level: "N5", pos: "DANH TIỀN", meanings: ["tên"] },
            { word: "静か", reading: "しずか", romaji: "shizuka", level: "N5", pos: "TĨNH", meanings: ["yên tĩnh"] },
            { word: "勉強", reading: "べんきょう", romaji: "benkyou", level: "N5", pos: "MIỄN CƯỜNG", meanings: ["học, việc học (勉強する: học)"] },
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