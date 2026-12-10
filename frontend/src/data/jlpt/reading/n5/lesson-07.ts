import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "どうして①けさは5時に起きましたか。",
        options: [
            "朝からゆうがたまでサッカーをしたかったから",
            "かんじテストのべんきょうがしたかったから",
            "シャワーをあびて、朝ご飯を食べたかったから",
            "学校へ行って、べんきょうがしたかったから",
        ],
        answerIndex: 1,
        explanation: "Hôm qua đá bóng mệt nên không học được bài cho bài kiểm tra Hán tự hôm nay. Vì vậy sáng nay dậy lúc 5 giờ để học 「かんじのテキスト」 (từ trang 41 đến 60).",
    },
    {
        prompt: "チンさんは何を②まちがえましたか。",
        options: [
            "かんじのテキスト",
            "かんじのテキストのページ",
            "かんじのテストがある日",
            "かんじのテストをするきょうしつ",
        ],
        answerIndex: 2,
        explanation: "Bài viết: 「テストは今日ではなくて、あしたでした」. Chin nhầm ngày có bài kiểm tra Hán tự.",
    },
];

const lesson: JlptContentLesson = {
    id: "7",
    level: "N5",
    category: "reading",
    lessonNumber: 7,
    title: "まちがえました",
    content: `チン・シュン

わたしはきのうの日曜日、友だちとサッカーをしました。朝からゆうがたまでしましたから、とてもつかれました。ゆうべはばんご飯を食べたあとで、すぐにねました。ですから、今日のかんじテストのべんきょうができませんでした。
①けさは5時に起きました。シャワーをあびて、朝ご飯を食べました。それから、すぐかんじのテキストの41ページから60ページまでべんきょうしました。それから学校へ行きました。とてもいそがしい朝でした。
しかし、きょうしつでかんじをべんきょうしている人はいませんでした。②まちがえました。テストは今日ではなくて、あしたでした。

出典：日本語能力試験 公式問題集 第二集（2018）・日本語能力試験公式ウェブサイト（https://www.jlpt.jp/）`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "わたしはきのうの{日曜日|にちようび}、{友|とも}だちとサッカーをしました。{朝|あさ}からゆうがたまでしましたから、とてもつかれました。ゆうべはばんご{飯|はん}を{食|た}べたあとで、すぐにねました。ですから、{今日|きょう}のかんじテストのべんきょうができませんでした。",
                vi: "Hôm qua là Chủ nhật, tôi đã chơi bóng đá với bạn. Vì chơi từ sáng đến chiều tối nên tôi rất mệt. Tối qua sau khi ăn cơm tối, tôi đi ngủ ngay. Vì vậy, tôi đã không học được bài cho bài kiểm tra Hán tự hôm nay.",
            },
            {
                ja: "①けさは5{時|じ}に{起|お}きました。シャワーをあびて、{朝|あさ}ご{飯|はん}を{食|た}べました。それから、すぐかんじのテキストの41ページから60ページまでべんきょうしました。それから{学校|がっこう}へ{行|い}きました。とてもいそがしい{朝|あさ}でした。",
                vi: "① Sáng nay tôi dậy lúc 5 giờ. Tôi tắm vòi sen, rồi ăn sáng. Sau đó tôi học ngay giáo trình Hán tự từ trang 41 đến trang 60. Rồi tôi đến trường. Đó là một buổi sáng rất bận rộn.",
            },
            {
                ja: "しかし、きょうしつでかんじをべんきょうしている{人|ひと}はいませんでした。②まちがえました。テストは{今日|きょう}ではなくて、あしたでした。",
                vi: "Nhưng trong lớp học không có ai đang học Hán tự cả. ② Tôi đã nhầm. Bài kiểm tra không phải hôm nay mà là ngày mai.",
            },
        ],
        vocab: [
            { word: "日曜日", reading: "にちようび", romaji: "nichiyoubi", level: "N5", pos: "NHẬT DIỆU NHẬT", meanings: ["Chủ nhật"] },
            { word: "友だち", reading: "ともだち", romaji: "tomodachi", level: "N5", pos: "HỮU", meanings: ["bạn bè"] },
            { word: "サッカー", reading: "サッカー", romaji: "sakkaa", level: "N5", meanings: ["bóng đá"] },
            { word: "ゆうがた", reading: "ゆうがた", romaji: "yuugata", level: "N5", meanings: ["chiều tối"] },
            { word: "つかれる", reading: "つかれる", romaji: "tsukareru", level: "N5", meanings: ["mệt"], forms: ["つかれました"] },
            { word: "ゆうべ", reading: "ゆうべ", romaji: "yuube", level: "N5", meanings: ["tối qua"] },
            { word: "ばんご飯", reading: "ばんごはん", romaji: "bangohan", level: "N5", meanings: ["cơm tối"] },
            { word: "ねる", reading: "ねる", romaji: "neru", level: "N5", meanings: ["ngủ"], forms: ["ねました"] },
            { word: "かんじ", reading: "かんじ", romaji: "kanji", level: "N5", meanings: ["chữ Hán"] },
            { word: "テスト", reading: "テスト", romaji: "tesuto", level: "N5", meanings: ["bài kiểm tra"] },
            { word: "けさ", reading: "けさ", romaji: "kesa", level: "N5", meanings: ["sáng nay"] },
            { word: "起きる", reading: "おきる", romaji: "okiru", level: "N5", pos: "KHỞI", meanings: ["thức dậy"], forms: ["起きました"] },
            { word: "シャワーをあびる", reading: "シャワーをあびる", romaji: "shawaa o abiru", level: "N5", meanings: ["tắm vòi sen"], forms: ["あびて"] },
            { word: "いそがしい", reading: "いそがしい", romaji: "isogashii", level: "N5", meanings: ["bận"] },
            { word: "きょうしつ", reading: "きょうしつ", romaji: "kyoushitsu", level: "N5", meanings: ["lớp học"] },
            { word: "まちがえる", reading: "まちがえる", romaji: "machigaeru", level: "N5", meanings: ["nhầm, sai"], forms: ["まちがえました"] },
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