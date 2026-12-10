import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "「わたし」はホテルをでたあとで、はじめになにをしましたか。",
        options: [
            "あるいてきょうとえきにいきました。",
            "タクシーできょうとえきにいきました。",
            "あるいてゆうめいなにわをみにいきました。",
            "タクシーでゆうめいなにわを見に行きました。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「ゆうめいなにわを見に行きました。ホテルからにわまでタクシーにのりました」. Sau khi rời khách sạn, việc đầu tiên là đi taxi đến xem khu vườn nổi tiếng.",
    },
    {
        prompt: "どうしてとてもうれしかったですか。",
        options: [
            "はじめて一人でタクシーにのったから",
            "ホテルのひとのにほんごがわかったから",
            "パスポートがホテルにあったから",
            "とてもきれいでいいホテルだったから",
        ],
        answerIndex: 2,
        explanation: "Bài viết: 「パスポートはホテルにありました。とてもうれしかったです」. Hộ chiếu bị mất đã được tìm thấy ở khách sạn nên người viết rất vui.",
    },
];

const lesson: JlptContentLesson = {
    id: "5",
    level: "N5",
    category: "reading",
    lessonNumber: 5,
    title: "きょうとのりょこう",
    content: `せんしゅうきょうとへ一人でりょこうに行きました。
ホテルはきょうとえきのまえにある大きなホテルでした。私はへやににもつをおいて、小さなかばんにさいふやパスポートをいれて、ゆうめいなにわを見に行きました。ホテルからにわまでタクシーにのりました。いけにはさかながおよいでいて、さくらがきれいでした。
それから、きょうとのまちをあるいてざっしでみたおかしをかいにいきました。みせでかばんからさいふをだしましたが、かばんにはパスポートがありませんでした。
わたしはすぐにホテルにかえりました。
パスポートはホテルにありました。とてもうれしかったです。ホテルの人が「タクシーかいしゃのひとがもってきましたよ。」といいました。
きょうとはいいまちでした。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "せんしゅうきょうとへ{一人|ひとり}でりょこうに{行|い}きました。",
                vi: "Tuần trước tôi đi du lịch Kyoto một mình.",
            },
            {
                ja: "ホテルはきょうとえきのまえにある{大|おお}きなホテルでした。{私|わたし}はへやににもつをおいて、{小|ちい}さなかばんにさいふやパスポートをいれて、ゆうめいなにわを{見|み}に{行|い}きました。ホテルからにわまでタクシーにのりました。いけにはさかながおよいでいて、さくらがきれいでした。",
                vi: "Khách sạn là một khách sạn lớn nằm trước ga Kyoto. Tôi để hành lý trong phòng, bỏ ví và hộ chiếu vào chiếc cặp nhỏ rồi đi xem khu vườn nổi tiếng. Từ khách sạn đến khu vườn tôi đi bằng taxi. Trong hồ có cá đang bơi, và hoa anh đào rất đẹp.",
            },
            {
                ja: "それから、きょうとのまちをあるいてざっしでみたおかしをかいにいきました。みせでかばんからさいふをだしましたが、かばんにはパスポートがありませんでした。",
                vi: "Sau đó, tôi đi bộ trong thành phố Kyoto để mua món bánh kẹo đã thấy trên tạp chí. Ở cửa hàng tôi lấy ví từ trong cặp ra, nhưng trong cặp không có hộ chiếu.",
            },
            {
                ja: "わたしはすぐにホテルにかえりました。",
                vi: "Tôi lập tức quay về khách sạn.",
            },
            {
                ja: "パスポートはホテルにありました。とてもうれしかったです。ホテルの{人|ひと}が「タクシーかいしゃのひとがもってきましたよ。」といいました。",
                vi: "Hộ chiếu đang ở khách sạn. Tôi rất vui. Nhân viên khách sạn nói: \"Người của công ty taxi đã mang đến đấy ạ.\"",
            },
            {
                ja: "きょうとはいいまちでした。",
                vi: "Kyoto là một thành phố tuyệt vời.",
            },
        ],
        vocab: [
            { word: "一人", reading: "ひとり", romaji: "hitori", level: "N5", pos: "NHẤT NHÂN", meanings: ["một người, một mình"] },
            { word: "りょこう", reading: "りょこう", romaji: "ryokou", level: "N5", meanings: ["du lịch"] },
            { word: "ホテル", reading: "ホテル", romaji: "hoteru", level: "N5", meanings: ["khách sạn"] },
            { word: "えき", reading: "えき", romaji: "eki", level: "N5", meanings: ["nhà ga"] },
            { word: "にもつ", reading: "にもつ", romaji: "nimotsu", level: "N5", meanings: ["hành lý"] },
            { word: "おく", reading: "おく", romaji: "oku", level: "N5", meanings: ["đặt, để"], forms: ["おいて"] },
            { word: "さいふ", reading: "さいふ", romaji: "saifu", level: "N5", meanings: ["ví"] },
            { word: "パスポート", reading: "パスポート", romaji: "pasupooto", level: "N5", meanings: ["hộ chiếu"] },
            { word: "いれる", reading: "いれる", romaji: "ireru", level: "N5", meanings: ["cho vào, bỏ vào"], forms: ["いれて"] },
            { word: "ゆうめい", reading: "ゆうめい", romaji: "yuumei", level: "N5", meanings: ["nổi tiếng"] },
            { word: "にわ", reading: "にわ", romaji: "niwa", level: "N5", meanings: ["vườn"] },
            { word: "タクシー", reading: "タクシー", romaji: "takushii", level: "N5", meanings: ["taxi"] },
            { word: "いけ", reading: "いけ", romaji: "ike", level: "N5", meanings: ["cái hồ, ao"] },
            { word: "さかな", reading: "さかな", romaji: "sakana", level: "N5", meanings: ["cá"] },
            { word: "およぐ", reading: "およぐ", romaji: "oyogu", level: "N5", meanings: ["bơi"], forms: ["およいで"] },
            { word: "まち", reading: "まち", romaji: "machi", level: "N5", meanings: ["thị trấn, thành phố"] },
            { word: "あるく", reading: "あるく", romaji: "aruku", level: "N5", meanings: ["đi bộ"], forms: ["あるいて"] },
            { word: "ざっし", reading: "ざっし", romaji: "zasshi", level: "N5", meanings: ["tạp chí"] },
            { word: "おかし", reading: "おかし", romaji: "okashi", level: "N5", meanings: ["bánh kẹo"] },
            { word: "かう", reading: "かう", romaji: "kau", level: "N5", meanings: ["mua"], forms: ["かい"] },
            { word: "みせ", reading: "みせ", romaji: "mise", level: "N5", meanings: ["cửa hàng"] },
            { word: "だす", reading: "だす", romaji: "dasu", level: "N5", meanings: ["lấy ra, đưa ra"], forms: ["だしました"] },
            { word: "かえる", reading: "かえる", romaji: "kaeru", level: "N5", meanings: ["trở về"], forms: ["かえりました"] },
            { word: "もってくる", reading: "もってくる", romaji: "motte kuru", level: "N5", meanings: ["mang đến"], forms: ["もってきました"] },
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