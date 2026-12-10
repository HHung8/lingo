import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "_______には何を入れますか。",
        options: ["けっこうです", "こちらこそ", "いいですね", "よかった"],
        answerIndex: 3,
        explanation: "Suzuki vừa tìm lại được chiếc ô của mình nên nói 「よかった！」 (May quá!) rồi cảm ơn. けっこうです là từ chối, こちらこそ là đáp lại lời cảm ơn, いいですね không hợp ngữ cảnh.",
    },
    {
        prompt: "今日すずきさんはどうして駅の人と話しましたか。",
        options: [
            "かさに名前を書いたから",
            "かさをわすれたから",
            "電車にのりたかったから",
            "さくら駅に行きたかったから",
        ],
        answerIndex: 1,
        explanation: "Câu đầu tiên của Suzuki: 「きのう電車にかさをわすれました」. Suzuki nói chuyện với nhân viên nhà ga để tìm chiếc ô để quên trên tàu.",
    },
    {
        prompt: "すずきさんのかさはつぎのどれですか。",
        options: [
            "みじかいかさで、名前が書いてあります。",
            "くろいかさで、名前が書いてあります。",
            "長いかさで、名前は書いてありません。",
            "大きいかさで、名前は書いてありません。",
        ],
        answerIndex: 1,
        explanation: "Suzuki nói ô dài, to, màu đen, và có viết 「すずき」. Trong các đáp án, chỉ có 「くろいかさで、名前が書いてあります」 đúng với đặc điểm này.",
    },
];

const lesson: JlptContentLesson = {
    id: "10",
    level: "N5",
    category: "reading",
    lessonNumber: 10,
    title: "かさをわすれました",
    content: `すずき「あのう、すみません。きのう電車にかさをわすれました。」
駅の人「どこに行く電車ですか。」
すずき「さくら駅に行く電車です。9時15分につばき駅でのって、あやめ駅でおりました。」
駅の人「そうですか。どんなかさですか。」
すずき「長くて大きいかさです。いろはくろです。」
駅の人「長くてくろいかさですね。」
すずき「はい。」
駅の人「ちょっとまってください…これはみじかいですね…あ、ありました。えー、2本あります。かさには名前が書いてありますか。」
すずき「はい、すずきと書いてあります。」
駅の人「すずき……。ああ、こちらですね。」
すずき「そうです。_______！ありがとうございました。」`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "すずき「あのう、すみません。きのう{電車|でんしゃ}にかさをわすれました。」",
                vi: "Suzuki: \"À, xin lỗi. Hôm qua tôi để quên cái ô trên tàu điện.\"",
            },
            {
                ja: "{駅|えき}の{人|ひと}「どこに{行|い}く{電車|でんしゃ}ですか。」",
                vi: "Nhân viên nhà ga: \"Là chuyến tàu đi đâu vậy ạ?\"",
            },
            {
                ja: "すずき「さくら{駅|えき}に{行|い}く{電車|でんしゃ}です。9{時|じ}15{分|ふん}につばき{駅|えき}でのって、あやめ{駅|えき}でおりました。」",
                vi: "Suzuki: \"Là chuyến tàu đi ga Sakura. Tôi lên tàu ở ga Tsubaki lúc 9 giờ 15 phút và xuống ở ga Ayame.\"",
            },
            {
                ja: "{駅|えき}の{人|ひと}「そうですか。どんなかさですか。」",
                vi: "Nhân viên nhà ga: \"Vậy à. Chiếc ô như thế nào ạ?\"",
            },
            {
                ja: "すずき「{長|なが}くて{大|おお}きいかさです。いろはくろです。」",
                vi: "Suzuki: \"Là chiếc ô dài và to. Màu đen ạ.\"",
            },
            {
                ja: "{駅|えき}の{人|ひと}「{長|なが}くてくろいかさですね。」",
                vi: "Nhân viên nhà ga: \"Ô dài và màu đen nhỉ.\"",
            },
            {
                ja: "すずき「はい。」",
                vi: "Suzuki: \"Vâng.\"",
            },
            {
                ja: "{駅|えき}の{人|ひと}「ちょっとまってください…これはみじかいですね…あ、ありました。えー、2{本|ほん}あります。かさには{名前|なまえ}が{書|か}いてありますか。」",
                vi: "Nhân viên nhà ga: \"Xin chờ một chút... Cái này ngắn nhỉ... À, có rồi. Ừm, có 2 chiếc. Trên ô có viết tên không ạ?\"",
            },
            {
                ja: "すずき「はい、すずきと{書|か}いてあります。」",
                vi: "Suzuki: \"Có, có viết là Suzuki.\"",
            },
            {
                ja: "{駅|えき}の{人|ひと}「すずき……。ああ、こちらですね。」",
                vi: "Nhân viên nhà ga: \"Suzuki... À, là chiếc này nhỉ.\"",
            },
            {
                ja: "すずき「そうです。_______！ありがとうございました。」",
                vi: "Suzuki: \"Đúng rồi ạ. _______! Cảm ơn anh nhiều.\"",
            },
        ],
        vocab: [
            { word: "電車", reading: "でんしゃ", romaji: "densha", level: "N5", pos: "ĐIỆN XA", meanings: ["tàu điện"] },
            { word: "かさ", reading: "かさ", romaji: "kasa", level: "N5", meanings: ["cái ô, cái dù"] },
            { word: "わすれる", reading: "わすれる", romaji: "wasureru", level: "N5", meanings: ["quên"], forms: ["わすれました"] },
            { word: "駅", reading: "えき", romaji: "eki", level: "N5", pos: "DỊCH", meanings: ["nhà ga"] },
            { word: "のる", reading: "のる", romaji: "noru", level: "N5", meanings: ["lên (tàu, xe)"], forms: ["のって"] },
            { word: "おりる", reading: "おりる", romaji: "oriru", level: "N5", meanings: ["xuống (tàu, xe)"], forms: ["おりました"] },
            { word: "長い", reading: "ながい", romaji: "nagai", level: "N5", pos: "TRƯỜNG", meanings: ["dài"], forms: ["長くて"] },
            { word: "大きい", reading: "おおきい", romaji: "ookii", level: "N5", pos: "ĐẠI", meanings: ["to, lớn"] },
            { word: "いろ", reading: "いろ", romaji: "iro", level: "N5", meanings: ["màu sắc"] },
            { word: "くろい", reading: "くろい", romaji: "kuroi", level: "N5", meanings: ["đen"] },
            { word: "みじかい", reading: "みじかい", romaji: "mijikai", level: "N5", meanings: ["ngắn"] },
            { word: "本", reading: "ほん", romaji: "hon", level: "N5", pos: "BẢN", meanings: ["đơn vị đếm vật dài (2本: 2 chiếc)"] },
            { word: "名前", reading: "なまえ", romaji: "namae", level: "N5", pos: "DANH TIỀN", meanings: ["tên"] },
            { word: "書いてある", reading: "かいてある", romaji: "kaite aru", level: "N5", meanings: ["có viết (trạng thái)"], forms: ["書いてあります"] },
            { word: "よかった", reading: "よかった", romaji: "yokatta", level: "N5", meanings: ["may quá, tốt quá"] },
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