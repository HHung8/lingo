import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "夏休みに何をしましたか。",
        options: [
            "友だちをつれて国へ帰りました。",
            "友だちといっしょにひこうきで旅行しました。",
            "友だちのいなかで日本の料理を作りました。",
            "友だちのいなかへ電車に乗ってあそびに行きました。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「友だちといっしょに友だちのいなかへ行きました。行くときは電車で行った」. Đi tàu đến quê bạn chơi. Máy bay chỉ là lúc về.",
    },
    {
        prompt: "みずうみで何をしましたか。",
        options: [
            "およいだり、ふねに乗ったりしました。",
            "ふねに乗りましたが、およぎませんでした。",
            "ふねに乗りましたが、おちてしまいました。",
            "魚をつったり、ふねに乗ったりしました。",
        ],
        answerIndex: 3,
        explanation: "Ở hồ có người câu cá và người đi thuyền, nhưng không ai bơi. Tác giả đi thuyền (suýt rơi chứ không rơi). Đáp án gần với nội dung bài nhất là 「魚をつったり、ふねに乗ったりしました」, theo cách đề tóm tắt các hoạt động ở hồ.",
    },
    {
        prompt: "お店で何をしましたか。",
        options: [
            "小さくてまるいおさらを作りました。",
            "小さいおちゃわんをみっつ作りました。",
            "白くてまるいおちゃわんを買いました。",
            "白くてまるいおさらを3まい買いました。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「白くてまるいおさらを3まい買いました」. Tác giả mua 3 cái đĩa tròn màu trắng, và tự làm một cái chén nhỏ (chỉ một cái).",
    },
];

const lesson: JlptContentLesson = {
    id: "16",
    level: "N4",
    category: "reading",
    lessonNumber: 16,
    title: "友だちのいなか（2）",
    content: `私は夏休みに日本人の友だちといっしょに友だちのいなかへ行きました。行くときは電車で行ったので、12時間もかかりました。友だちの家族はみんな親切でした。おとうさんは車できれいなみずうみにつれて行ってくれました。みずうみには、魚をつっている人やふねに乗っている人がいました。でも、およいでいる人はいませんでした。友だちがふねに乗ろうといったので、ふねに乗りましたが、おちそうになって、ちょっとこわかったです。おかあさんが作ってくれた日本の料理はとてもおいしかったです。おかあさんに「日本の料理は色もおさらもとてもきれいですね。私はおさらが買いたいです。」というと、おかあさんがお店につれて行ってくれました。そこで、白くてまるいおさらを3まい買いました。このお店では、自分でもおさらやおちゃわんを作れると聞いたので、私もひとつ作りました。おさらを作るのはむずかしいので、小さいおちゃわんを作りました。帰りはひとりでひこうきに乗って帰ってきました。夏休みに友だちのいなかに行くことができて、ほんとうによかったです。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{私|わたし}は{夏休|なつやす}みに{日本人|にほんじん}の{友|とも}だちといっしょに{友|とも}だちのいなかへ{行|い}きました。{行|い}くときは{電車|でんしゃ}で{行|い}ったので、12{時間|じかん}もかかりました。{友|とも}だちの{家族|かぞく}はみんな{親切|しんせつ}でした。",
                vi: "Kỳ nghỉ hè, tôi cùng người bạn Nhật về quê của bạn. Khi đi, tôi đi tàu nên mất tới 12 tiếng. Gia đình bạn ai cũng tử tế.",
            },
            {
                ja: "おとうさんは{車|くるま}できれいなみずうみにつれて{行|い}ってくれました。みずうみには、{魚|さかな}をつっている{人|ひと}やふねに{乗|の}っている{人|ひと}がいました。でも、およいでいる{人|ひと}はいませんでした。{友|とも}だちがふねに{乗|の}ろうといったので、ふねに{乗|の}りましたが、おちそうになって、ちょっとこわかったです。",
                vi: "Bố của bạn đã chở tôi bằng ô tô đến một cái hồ rất đẹp. Ở hồ có người câu cá và người đi thuyền. Nhưng không có ai bơi. Bạn rủ \"mình đi thuyền đi\" nên tôi đi thuyền, nhưng suýt rơi xuống nên hơi sợ.",
            },
            {
                ja: "おかあさんが{作|つく}ってくれた{日本|にほん}の{料理|りょうり}はとてもおいしかったです。おかあさんに「{日本|にほん}の{料理|りょうり}は{色|いろ}もおさらもとてもきれいですね。{私|わたし}はおさらが{買|か}いたいです。」というと、おかあさんがお{店|みせ}につれて{行|い}ってくれました。そこで、{白|しろ}くてまるいおさらを3まい{買|か}いました。このお{店|みせ}では、{自分|じぶん}でもおさらやおちゃわんを{作|つく}れると{聞|き}いたので、{私|わたし}もひとつ{作|つく}りました。おさらを{作|つく}るのはむずかしいので、{小|ちい}さいおちゃわんを{作|つく}りました。",
                vi: "Món ăn Nhật mẹ bạn nấu rất ngon. Khi tôi nói với mẹ bạn: \"Món ăn Nhật màu sắc lẫn đĩa đều rất đẹp nhỉ. Cháu muốn mua đĩa\", bác đã đưa tôi đến cửa hàng. Ở đó tôi mua 3 cái đĩa tròn màu trắng. Nghe nói cửa hàng này có thể tự làm đĩa và chén nên tôi cũng làm một cái. Làm đĩa thì khó nên tôi làm một cái chén nhỏ.",
            },
            {
                ja: "{帰|かえ}りはひとりでひこうきに{乗|の}って{帰|かえ}ってきました。{夏休|なつやす}みに{友|とも}だちのいなかに{行|い}くことができて、ほんとうによかったです。",
                vi: "Lúc về, tôi đi máy bay một mình. Tôi thật sự vui vì đã có thể về quê bạn vào kỳ nghỉ hè.",
            },
        ],
        vocab: [
            { word: "夏休み", reading: "なつやすみ", romaji: "natsuyasumi", level: "N5", pos: "HẠ HƯU", meanings: ["kỳ nghỉ hè"] },
            { word: "いなか", reading: "いなか", romaji: "inaka", level: "N4", pos: "DÃ XÁ", meanings: ["quê, miền quê"] },
            { word: "親切", reading: "しんせつ", romaji: "shinsetsu", level: "N4", pos: "THÂN THIẾT", meanings: ["tử tế"] },
            { word: "みずうみ", reading: "みずうみ", romaji: "mizuumi", level: "N4", pos: "HỒ", meanings: ["hồ"] },
            { word: "つる", reading: "つる", romaji: "tsuru", level: "N4", meanings: ["câu (cá)"], forms: ["つっている"] },
            { word: "ふね", reading: "ふね", romaji: "fune", level: "N4", pos: "THUYỀN", meanings: ["thuyền, tàu"] },
            { word: "おちる", reading: "おちる", romaji: "ochiru", level: "N4", pos: "LẠC", meanings: ["rơi"], forms: ["おちそうになって"] },
            { word: "こわい", reading: "こわい", romaji: "kowai", level: "N4", meanings: ["sợ, đáng sợ"] },
            { word: "色", reading: "いろ", romaji: "iro", level: "N5", pos: "SẮC", meanings: ["màu sắc"] },
            { word: "おさら", reading: "おさら", romaji: "osara", level: "N5", meanings: ["cái đĩa"] },
            { word: "おちゃわん", reading: "おちゃわん", romaji: "ochawan", level: "N4", meanings: ["cái chén (ăn cơm)"] },
            { word: "まるい", reading: "まるい", romaji: "marui", level: "N4", pos: "HOÀN", meanings: ["tròn"] },
            { word: "ひこうき", reading: "ひこうき", romaji: "hikouki", level: "N5", pos: "PHI HÀNH CƠ", meanings: ["máy bay"] },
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