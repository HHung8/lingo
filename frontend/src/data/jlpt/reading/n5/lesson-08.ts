import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "明日この人はどうして早く出かけますか。",
        options: [
            "土曜日で車が多いから",
            "美しい湖があるから",
            "めずらしい花や鳥がいるから",
            "あまり天気がよくないから",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「明日は土曜日で、道がこむから、少し早く家を出たほうがいいだろう」. Vì thứ Bảy đường đông nên người viết đi sớm.",
    },
    {
        prompt: "この人は明日天気がよかったら、何をしますか。",
        options: ["花や鳥を見ます", "湖で泳ぎます", "ふねに乗ります", "魚をつります"],
        answerIndex: 3,
        explanation: "Bài viết: 「天気がよければ…わたしは、魚がつりたい」. Nếu trời đẹp, người viết muốn câu cá. Ngắm hoa và chim là kế hoạch khi trời không đẹp.",
    },
    {
        prompt: "この人は美術館に行きますか。",
        options: ["行かないつもりです", "行くかもしれません", "行きません", "行きたくないです"],
        answerIndex: 1,
        explanation: "Bài viết: 「時間があったら、見てみたい」. Nếu có thời gian thì muốn xem, nghĩa là có thể đi (行くかもしれません).",
    },
];

const lesson: JlptContentLesson = {
    id: "8",
    level: "N5",
    category: "reading",
    lessonNumber: 8,
    title: "中山へ行く",
    content: `明日車で中山へ行く。うちから山までふつうは3時間ぐらいかかる。でも、明日は土曜日で、道がこむから、少し早く家を出たほうがいいだろう。11時までには山に着きたい。着いたら、すぐ昼ごはんを食べるつもりだ。
中山には美しい湖があって、たくさんの人が遊びに来る。天気がよければ、泳いだり、魚をつったりすることができる。ふねにも乗れる。わたしは、魚がつりたい。でも、天気があまりよくなかったら、つりはやめて、山でめずらしい花や鳥を見ようと思う。
湖のそばににんぎょうの美術館がある。日本のだけでなく、世界中のにんぎょうがかざってあるらしい。時間があったら、見てみたい。帰りにいなかの家によって、両親と一緒に晩ご飯を食べるつもりだ。母の料理はひさしぶりなので、とてもたのしみだ。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{明日|あした}{車|くるま}で{中山|なかやま}へ{行|い}く。うちから{山|やま}までふつうは3{時間|じかん}ぐらいかかる。でも、{明日|あした}は{土曜日|どようび}で、{道|みち}がこむから、{少|すこ}し{早|はや}く{家|いえ}を{出|で}たほうがいいだろう。11{時|じ}までには{山|やま}に{着|つ}きたい。{着|つ}いたら、すぐ{昼|ひる}ごはんを{食|た}べるつもりだ。",
                vi: "Ngày mai tôi sẽ đi Nakayama bằng ô tô. Từ nhà đến núi thường mất khoảng 3 tiếng. Nhưng ngày mai là thứ Bảy, đường sẽ đông, nên có lẽ nên ra khỏi nhà sớm hơn một chút. Tôi muốn đến núi trước 11 giờ. Đến nơi là tôi định ăn trưa ngay.",
            },
            {
                ja: "{中山|なかやま}には{美|うつく}しい{湖|みずうみ}があって、たくさんの{人|ひと}が{遊|あそ}びに{来|く}る。{天気|てんき}がよければ、{泳|およ}いだり、{魚|さかな}をつったりすることができる。ふねにも{乗|の}れる。わたしは、{魚|さかな}がつりたい。でも、{天気|てんき}があまりよくなかったら、つりはやめて、{山|やま}でめずらしい{花|はな}や{鳥|とり}を{見|み}ようと{思|おも}う。",
                vi: "Ở Nakayama có một cái hồ đẹp, nhiều người đến chơi. Nếu thời tiết tốt thì có thể bơi hoặc câu cá. Cũng có thể đi thuyền. Tôi muốn câu cá. Nhưng nếu thời tiết không tốt lắm thì tôi sẽ bỏ việc câu cá, và định ngắm những loài hoa, loài chim hiếm trên núi.",
            },
            {
                ja: "{湖|みずうみ}のそばににんぎょうの{美術館|びじゅつかん}がある。{日本|にほん}のだけでなく、{世界中|せかいじゅう}のにんぎょうがかざってあるらしい。{時間|じかん}があったら、{見|み}てみたい。{帰|かえ}りにいなかの{家|いえ}によって、{両親|りょうしん}と{一緒|いっしょ}に{晩|ばん}ご{飯|はん}を{食|た}べるつもりだ。{母|はは}の{料理|りょうり}はひさしぶりなので、とてもたのしみだ。",
                vi: "Bên cạnh hồ có bảo tàng búp bê. Nghe nói không chỉ búp bê Nhật Bản mà búp bê trên khắp thế giới cũng được trưng bày. Nếu có thời gian, tôi muốn xem thử. Trên đường về, tôi định ghé nhà ở quê, ăn cơm tối cùng bố mẹ. Đã lâu rồi mới được ăn món mẹ nấu nên tôi rất mong chờ.",
            },
        ],
        vocab: [
            { word: "明日", reading: "あした", romaji: "ashita", level: "N5", pos: "MINH NHẬT", meanings: ["ngày mai"] },
            { word: "車", reading: "くるま", romaji: "kuruma", level: "N5", pos: "XA", meanings: ["xe ô tô"] },
            { word: "ふつう", reading: "ふつう", romaji: "futsuu", level: "N5", meanings: ["thông thường"] },
            { word: "道", reading: "みち", romaji: "michi", level: "N5", pos: "ĐẠO", meanings: ["con đường"] },
            { word: "こむ", reading: "こむ", romaji: "komu", level: "N5", meanings: ["đông đúc"] },
            { word: "早い", reading: "はやい", romaji: "hayai", level: "N5", pos: "TẢO", meanings: ["sớm"], forms: ["早く"] },
            { word: "着く", reading: "つく", romaji: "tsuku", level: "N5", pos: "TRƯỚC", meanings: ["đến nơi"], forms: ["着きたい", "着いたら"] },
            { word: "昼ごはん", reading: "ひるごはん", romaji: "hirugohan", level: "N5", pos: "TRÚ", meanings: ["cơm trưa"] },
            { word: "つもり", reading: "つもり", romaji: "tsumori", level: "N5", meanings: ["dự định"] },
            { word: "美しい", reading: "うつくしい", romaji: "utsukushii", level: "N5", pos: "MỸ", meanings: ["đẹp"] },
            { word: "湖", reading: "みずうみ", romaji: "mizuumi", level: "N5", pos: "HỒ", meanings: ["hồ"] },
            { word: "遊ぶ", reading: "あそぶ", romaji: "asobu", level: "N5", pos: "DU", meanings: ["chơi"], forms: ["遊びに"] },
            { word: "天気", reading: "てんき", romaji: "tenki", level: "N5", pos: "THIÊN KHÍ", meanings: ["thời tiết"] },
            { word: "魚", reading: "さかな", romaji: "sakana", level: "N5", pos: "NGƯ", meanings: ["cá"] },
            { word: "つる", reading: "つる", romaji: "tsuru", level: "N5", meanings: ["câu (cá)"], forms: ["つった", "つり"] },
            { word: "ふね", reading: "ふね", romaji: "fune", level: "N5", meanings: ["thuyền, tàu"] },
            { word: "めずらしい", reading: "めずらしい", romaji: "mezurashii", level: "N5", meanings: ["hiếm, lạ"] },
            { word: "鳥", reading: "とり", romaji: "tori", level: "N5", pos: "ĐIỂU", meanings: ["chim"] },
            { word: "美術館", reading: "びじゅつかん", romaji: "bijutsukan", level: "N5", pos: "MỸ THUẬT QUÁN", meanings: ["bảo tàng mỹ thuật"] },
            { word: "世界中", reading: "せかいじゅう", romaji: "sekaijuu", level: "N5", pos: "THẾ GIỚI TRUNG", meanings: ["khắp thế giới"] },
            { word: "両親", reading: "りょうしん", romaji: "ryoushin", level: "N5", pos: "LƯỠNG THÂN", meanings: ["bố mẹ"] },
            { word: "ひさしぶり", reading: "ひさしぶり", romaji: "hisashiburi", level: "N5", meanings: ["lâu rồi mới"] },
            { word: "たのしみ", reading: "たのしみ", romaji: "tanoshimi", level: "N5", meanings: ["sự mong chờ"] },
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