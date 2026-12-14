import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "あしたこの人（私）はどうして早く出かけますか。",
        options: [
            "土曜日で、車が多いから。",
            "うつくしいみずうみがあるから。",
            "めずらしい花や鳥がいるから。",
            "あまり天気がよくないから。",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「あしたは土曜日で、道がこむから、少し早くうちを出たほうがいいだろう」. Thứ Bảy đường đông xe nên phải đi sớm.",
    },
    {
        prompt: "この人はあした天気がよかったら、何をしますか。",
        options: [
            "花や鳥を見ます。",
            "みずうみでおよぎます。",
            "ふねにのります。",
            "魚をつります。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「私は魚がつりたい」. Nếu trời đẹp, người viết muốn câu cá. Xem hoa và chim là kế hoạch khi trời xấu.",
    },
    {
        prompt: "この人はびじゅつかんに行きますか。",
        options: [
            "行かないつもりです。",
            "行くかもしれません。",
            "行きません。",
            "行きたくないです。",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「時間があったら、見てみたい」. Nếu có thời gian thì muốn xem, tức là chưa chắc chắn nên đáp án là 「行くかもしれません」.",
    },
];

const lesson: JlptContentLesson = {
    id: "14",
    level: "N4",
    category: "reading",
    lessonNumber: 14,
    title: "みどり山へ行く",
    content: `あした車でみどり山へ行く。みどり山は私のいなかにある。うちから山までふつうは3時間ぐらいかかる。でも、あしたは土曜日で、道がこむから、少し早くうちを出たほうがいいだろう。11時までには山に着きたい。着いたら、すぐひるごはんを食べるつもりだ。みどり山にはうつくしいみずうみがあって、たくさんの人があそびに来る。天気がよければ、およいだり、魚をつったりすることができる。ふねにも乗れる。私は魚がつりたい。でも、天気があまりよくなかったら、つりはやめて、山でめずらしい花や鳥を見ようと思う。みずうみのそばににんぎょうのびじゅつかんがある。日本のだけではなく、世界中のにんぎょうがかざってあるらしい。時間があったら、見てみたい。帰りにいなかのうちによって、りょうしんといっしょにばんごはんを食べるつもりだ。母の料理はひさしぶりなので、とても楽しみだ。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "あした{車|くるま}でみどり{山|やま}へ{行|い}く。みどり{山|やま}は{私|わたし}のいなかにある。うちから{山|やま}までふつうは3{時間|じかん}ぐらいかかる。でも、あしたは{土曜日|どようび}で、{道|みち}がこむから、{少|すこ}し{早|はや}くうちを{出|で}たほうがいいだろう。11{時|じ}までには{山|やま}に{着|つ}きたい。{着|つ}いたら、すぐひるごはんを{食|た}べるつもりだ。",
                vi: "Ngày mai tôi sẽ đi núi Midori bằng ô tô. Núi Midori ở quê tôi. Từ nhà đến núi thường mất khoảng 3 tiếng. Nhưng ngày mai là thứ Bảy, đường sẽ đông nên chắc nên ra khỏi nhà sớm một chút. Tôi muốn đến núi trước 11 giờ. Đến nơi tôi định ăn trưa ngay.",
            },
            {
                ja: "みどり{山|やま}にはうつくしいみずうみがあって、たくさんの{人|ひと}があそびに{来|く}る。{天気|てんき}がよければ、およいだり、{魚|さかな}をつったりすることができる。ふねにも{乗|の}れる。{私|わたし}は{魚|さかな}がつりたい。でも、{天気|てんき}があまりよくなかったら、つりはやめて、{山|やま}でめずらしい{花|はな}や{鳥|とり}を{見|み}ようと{思|おも}う。みずうみのそばににんぎょうのびじゅつかんがある。{日本|にほん}のだけではなく、{世界中|せかいじゅう}のにんぎょうがかざってあるらしい。{時間|じかん}があったら、{見|み}てみたい。",
                vi: "Núi Midori có một cái hồ rất đẹp, có nhiều người đến chơi. Nếu thời tiết tốt thì có thể bơi hoặc câu cá. Cũng đi thuyền được. Tôi muốn câu cá. Nhưng nếu thời tiết không tốt lắm thì tôi sẽ bỏ câu cá, và định ngắm những loài hoa, chim hiếm trên núi. Bên hồ có một bảo tàng búp bê. Nghe nói không chỉ búp bê Nhật Bản mà búp bê khắp thế giới đều được trưng bày. Nếu có thời gian, tôi muốn xem thử.",
            },
            {
                ja: "{帰|かえ}りにいなかのうちによって、りょうしんといっしょにばんごはんを{食|た}べるつもりだ。{母|はは}の{料理|りょうり}はひさしぶりなので、とても{楽|たの}しみだ。",
                vi: "Lúc về, tôi định ghé nhà ở quê và ăn tối cùng bố mẹ. Đã lâu rồi tôi mới được ăn món mẹ nấu nên rất mong chờ.",
            },
        ],
        vocab: [
            { word: "車", reading: "くるま", romaji: "kuruma", level: "N5", pos: "XA", meanings: ["xe ô tô"] },
            { word: "山", reading: "やま", romaji: "yama", level: "N5", pos: "SƠN", meanings: ["núi"] },
            { word: "いなか", reading: "いなか", romaji: "inaka", level: "N4", pos: "DÃ XÁ", meanings: ["quê"] },
            { word: "かかる", reading: "かかる", romaji: "kakaru", level: "N5", meanings: ["mất (thời gian)"] },
            { word: "土曜日", reading: "どようび", romaji: "doyoubi", level: "N5", pos: "THỔ DIỆU NHẬT", meanings: ["thứ Bảy"] },
            { word: "道", reading: "みち", romaji: "michi", level: "N4", pos: "ĐẠO", meanings: ["con đường"] },
            { word: "こむ", reading: "こむ", romaji: "komu", level: "N4", pos: "HỖN", meanings: ["đông đúc"] },
            { word: "着く", reading: "つく", romaji: "tsuku", level: "N5", pos: "TRƯỚC", meanings: ["đến nơi"], forms: ["着いたら"] },
            { word: "つもり", reading: "つもり", romaji: "tsumori", level: "N4", meanings: ["dự định"] },
            { word: "うつくしい", reading: "うつくしい", romaji: "utsukushii", level: "N4", pos: "MỸ", meanings: ["đẹp"] },
            { word: "めずらしい", reading: "めずらしい", romaji: "mezurashii", level: "N4", pos: "TRÂN", meanings: ["hiếm, lạ"] },
            { word: "びじゅつかん", reading: "びじゅつかん", romaji: "bijutsukan", level: "N4", pos: "MỸ THUẬT QUÁN", meanings: ["bảo tàng mỹ thuật"] },
            { word: "かざる", reading: "かざる", romaji: "kazaru", level: "N4", pos: "SỨC", meanings: ["trang trí, trưng bày"], forms: ["かざってある"] },
            { word: "世界中", reading: "せかいじゅう", romaji: "sekaijuu", level: "N4", pos: "THẾ GIỚI TRUNG", meanings: ["khắp thế giới"] },
            { word: "ひさしぶり", reading: "ひさしぶり", romaji: "hisashiburi", level: "N4", meanings: ["lâu rồi mới"] },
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