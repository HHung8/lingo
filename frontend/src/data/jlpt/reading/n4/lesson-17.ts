import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "おまつりのひに男の人は何をしますか。",
        options: [
            "神社までできるだけはやく走る。",
            "白い服を着てから水をあびる。",
            "走る前にみんなで飲んだり食べたりする。",
            "ねないで野菜料理をたくさん作る。",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「町の男の人は水をあびて白い服を着る。そして、山の上の神社まで走る。いちばん先に神社についた人がいちばん強い」. Đàn ông chạy lên đền càng nhanh càng tốt. Ăn uống là sau khi chạy xong, và nấu ăn là việc của phụ nữ.",
    },
    {
        prompt: "おまつりのひに子どもは何をしますか。",
        options: [
            "じんじゃに集った子どもが大人といっしょにおどる。",
            "歌やおどりが上手な子どもがえらばれる。",
            "町じゅうの子どもが歌やおどりをれんしゅうする。",
            "えらばれた子どもが歌ったりおどったりする。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「歌やおどりが上手な子どもが、みんなの前で歌ったりおどったりする」. Vào ngày hội, những đứa trẻ đã được chọn sẽ hát và nhảy trước mọi người. Việc được chọn và luyện tập diễn ra từ 2 tháng trước.",
    },
    {
        prompt: "この町では秋にどんなおまつりをしますか。",
        options: [
            "この町の女の子を強くするおまつり。",
            "こめや野菜ができたことをよろこぶおまつり。",
            "子どもの歌やおどりを上手にするためのおまつり。",
            "みんなで特別な野菜料理を食べるためのおまつり。",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「このおまつりは、こめや野菜がたくさんできたことをよろこぶもので、毎年10月に行われる」. Đó là lễ hội mừng được mùa gạo và rau.",
    },
];

const lesson: JlptContentLesson = {
    id: "17",
    level: "N4",
    category: "reading",
    lessonNumber: 17,
    title: "秋のおまつり",
    content: `私の町は、秋のおまつりで有名だ。このおまつりは、こめや野菜がたくさんできたことをよろこぶもので、毎年10月に行われる。

この日、町の男の人は水をあびて白い服を着る。そして、山の上の神社まで走る。いちばん先に神社についた人がいちばん強い男の人だ。いちばんになろうとして、みんな一生懸命走る。さいごのひとがじんじゃに着いてから、みんなでお酒を飲んで、特別な野菜料理を食べる。みんなたくさん食べるから、女の人は前の日の夜からねないで野菜料理を作る。

おまつりの日には町じゅうの子どもたちがじんじゃに集まって、大人と、いっしょに楽しむ。歌やおどりが上手な子どもが、みんなの前で歌ったりおどったりする。この子どもたちは2か月前にえらばれて、毎日れんしゅうするので、歌もおどりもとてもりっぱだ。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{私|わたし}の{町|まち}は、{秋|あき}のおまつりで{有名|ゆうめい}だ。このおまつりは、こめや{野菜|やさい}がたくさんできたことをよろこぶもので、{毎年|まいとし}10{月|がつ}に{行|おこな}われる。",
                vi: "Thị trấn của tôi nổi tiếng với lễ hội mùa thu. Lễ hội này là để mừng việc gạo và rau được mùa, diễn ra vào tháng 10 hằng năm.",
            },
            {
                ja: "この{日|ひ}、{町|まち}の{男|おとこ}の{人|ひと}は{水|みず}をあびて{白|しろ}い{服|ふく}を{着|き}る。そして、{山|やま}の{上|うえ}の{神社|じんじゃ}まで{走|はし}る。いちばん{先|さき}に{神社|じんじゃ}についた{人|ひと}がいちばん{強|つよ}い{男|おとこ}の{人|ひと}だ。いちばんになろうとして、みんな{一生懸命|いっしょうけんめい}{走|はし}る。さいごのひとがじんじゃに{着|つ}いてから、みんなでお{酒|さけ}を{飲|の}んで、{特別|とくべつ}な{野菜料理|やさいりょうり}を{食|た}べる。みんなたくさん{食|た}べるから、{女|おんな}の{人|ひと}は{前|まえ}の{日|ひ}の{夜|よる}からねないで{野菜料理|やさいりょうり}を{作|つく}る。",
                vi: "Vào ngày này, đàn ông trong thị trấn tắm nước rồi mặc đồ trắng. Sau đó họ chạy lên ngôi đền trên đỉnh núi. Người đến đền đầu tiên là người đàn ông mạnh nhất. Ai cũng cố gắng hết sức chạy để giành vị trí thứ nhất. Sau khi người cuối cùng đến đền, mọi người cùng uống rượu và ăn món rau đặc biệt. Vì ai cũng ăn rất nhiều nên phụ nữ thức trắng từ đêm hôm trước để nấu món rau.",
            },
            {
                ja: "おまつりの{日|ひ}には{町|まち}じゅうの{子|こ}どもたちがじんじゃに{集|あつ}まって、{大人|おとな}と、いっしょに{楽|たの}しむ。{歌|うた}やおどりが{上手|じょうず}な{子|こ}どもが、みんなの{前|まえ}で{歌|うた}ったりおどったりする。この{子|こ}どもたちは2か{月前|げつまえ}にえらばれて、{毎日|まいにち}れんしゅうするので、{歌|うた}もおどりもとてもりっぱだ。",
                vi: "Vào ngày lễ hội, trẻ em khắp thị trấn tụ tập ở đền và cùng vui với người lớn. Những đứa trẻ hát và nhảy giỏi sẽ hát và nhảy trước mặt mọi người. Những đứa trẻ này được chọn từ 2 tháng trước và luyện tập mỗi ngày nên cả hát lẫn nhảy đều rất xuất sắc.",
            },
        ],
        vocab: [
            { word: "おまつり", reading: "おまつり", romaji: "omatsuri", level: "N4", meanings: ["lễ hội"] },
            { word: "有名", reading: "ゆうめい", romaji: "yuumei", level: "N5", pos: "HỮU DANH", meanings: ["nổi tiếng"] },
            { word: "こめ", reading: "こめ", romaji: "kome", level: "N4", pos: "MỄ", meanings: ["gạo"] },
            { word: "野菜", reading: "やさい", romaji: "yasai", level: "N5", pos: "DÃ THÁI", meanings: ["rau"] },
            { word: "よろこぶ", reading: "よろこぶ", romaji: "yorokobu", level: "N4", pos: "HỶ", meanings: ["vui mừng, mừng"] },
            { word: "行われる", reading: "おこなわれる", romaji: "okonawareru", level: "N4", pos: "HÀNH", meanings: ["được tổ chức, diễn ra"] },
            { word: "あびる", reading: "あびる", romaji: "abiru", level: "N4", pos: "DỤC", meanings: ["tắm, xối (nước)"], forms: ["水をあびて"] },
            { word: "神社", reading: "じんじゃ", romaji: "jinja", level: "N4", pos: "THẦN XÃ", meanings: ["đền thờ Thần đạo"] },
            { word: "一生懸命", reading: "いっしょうけんめい", romaji: "isshoukenmei", level: "N4", pos: "NHẤT SINH HUYỀN MỆNH", meanings: ["hết sức, chăm chỉ"] },
            { word: "特別", reading: "とくべつ", romaji: "tokubetsu", level: "N4", pos: "ĐẶC BIỆT", meanings: ["đặc biệt"] },
            { word: "集まる", reading: "あつまる", romaji: "atsumaru", level: "N4", pos: "TẬP", meanings: ["tụ tập"], forms: ["集まって"] },
            { word: "おどり", reading: "おどり", romaji: "odori", level: "N4", meanings: ["điệu nhảy, múa"], forms: ["おどる"] },
            { word: "えらぶ", reading: "えらぶ", romaji: "erabu", level: "N4", pos: "TUYỂN", meanings: ["chọn"], forms: ["えらばれて"] },
            { word: "れんしゅう", reading: "れんしゅう", romaji: "renshuu", level: "N5", pos: "LUYỆN TẬP", meanings: ["luyện tập"] },
            { word: "りっぱ", reading: "りっぱ", romaji: "rippa", level: "N4", meanings: ["xuất sắc, tuyệt vời"] },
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