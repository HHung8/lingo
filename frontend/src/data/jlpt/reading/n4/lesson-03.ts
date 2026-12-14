import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "どうして①なかなか行けませんか。",
        options: [
            "大学の勉強が忙しくて時間がないから。",
            "日本の電車や飛行機があまり便利ではないから。",
            "日本の電車や飛行機は乗り方が難しいから。",
            "日本の電車や飛行機は料金が高いから。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「日本の電車や飛行機は便利ですが、りょうきんが高いのです。だから、普通の旅行には行けません」. Tàu và máy bay tiện nhưng giá cao nên khó đi du lịch.",
    },
    {
        prompt: "「私」は、いつもどんな「バス旅行」をしていますか。",
        options: [
            "バスに乗っている人たちと会話を楽しむ旅行。",
            "バスに乗って、降りたくなった所で降りて、散歩を楽しむ旅行。",
            "バスに乗っている時間や、最後のバス停の近くの散歩を楽しむ旅行。",
            "行きたい場所を調べてバスで行って、バスを降りて散歩を楽しむ旅行。",
        ],
        answerIndex: 2,
        explanation: "Cô ấy đi xe buýt đến bến cuối, ngắm cảnh qua cửa sổ, nghe người khác nói chuyện trên xe, rồi dạo bộ quanh bến cuối. Vậy niềm vui là thời gian trên xe buýt và việc đi dạo gần bến cuối.",
    },
    {
        prompt: "②困ってしまってとありますが、どうして「私」は困りますか。",
        options: [
            "寝てしまって、最後のバス停まで来てしまったから。",
            "行く場所を決めない旅行をしているので、質問に答えられなかったから。",
            "運転手の質問の意味が分からなくて、答えられなかったから。",
            "行きたい場所の名前が思い出せなくて、質問に答えられなかったから。",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「特に行く場所を考えていない私は、質問にうまく答えられませんでした。困ってしまって…」. Tài xế hỏi \"sắp đi đâu\" nhưng cô ấy vốn không định trước nơi nào nên không trả lời được.",
    },
];

const lesson: JlptContentLesson = {
    id: "3",
    level: "N4",
    category: "reading",
    lessonNumber: 3,
    title: "私のバス旅行",
    content: `日本の大学に入学して半年が過ぎました。日本に来たら、たくさん旅行をしたかったのですが、①なかなか行けません。日本の電車や飛行機は便利ですが、りょうきんが高いのです。だから、普通の旅行には行けませんが、最近いいやり方を見つけました。私だけの小さな「バス旅行」です。

私の「バス旅行」は、町を走る普通のバスに乗って、最後のバス停まで行ってみる旅行です。東京の町の中を走る普通のバスは、最後まで乗っても210円で、片道は長くても1時間ぐらいです。私はいつも、窓から外の景色を見たり、乗っている人の会話を聞いたりしています。最後のバス停に着いたら、近くをゆっくり散歩します。そして、またバスに乗って戻ってきます。変な旅行ですが、日本のことがいろいろわかって、楽しいです。

先週の「バス旅行」では、バスの中で寝てしまいました。最後のバス停に着いたとき、運転手が起こしてくれたので、急いでバスを降りました。降りるとき、運転手が心配して「大丈夫ですか。これからどこへ行くんですか。」と聞いてくれました。特に行く場所を考えていない私は、質問にうまく答えられませんでした。②困ってしまって、自分でちょっと笑ってしまいました。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{日本|にほん}の{大学|だいがく}に{入学|にゅうがく}して{半年|はんとし}が{過|す}ぎました。{日本|にほん}に{来|き}たら、たくさん{旅行|りょこう}をしたかったのですが、①なかなか{行|い}けません。{日本|にほん}の{電車|でんしゃ}や{飛行機|ひこうき}は{便利|べんり}ですが、りょうきんが{高|たか}いのです。だから、{普通|ふつう}の{旅行|りょこう}には{行|い}けませんが、{最近|さいきん}いいやり{方|かた}を{見|み}つけました。{私|わたし}だけの{小|ちい}さな「バス{旅行|りょこう}」です。",
                vi: "Đã nửa năm kể từ khi tôi vào đại học ở Nhật. Tôi đã muốn đi du lịch thật nhiều khi đến Nhật, nhưng ① mãi vẫn không đi được. Tàu điện và máy bay ở Nhật rất tiện nhưng giá cao. Vì vậy tôi không thể đi du lịch bình thường, nhưng gần đây tôi đã tìm ra một cách hay. Đó là \"chuyến du lịch xe buýt\" nhỏ của riêng tôi.",
            },
            {
                ja: "{私|わたし}の「バス{旅行|りょこう}」は、{町|まち}を{走|はし}る{普通|ふつう}のバスに{乗|の}って、{最後|さいご}のバス{停|てい}まで{行|い}ってみる{旅行|りょこう}です。{東京|とうきょう}の{町|まち}の{中|なか}を{走|はし}る{普通|ふつう}のバスは、{最後|さいご}まで{乗|の}っても210{円|えん}で、{片道|かたみち}は{長|なが}くても1{時間|じかん}ぐらいです。{私|わたし}はいつも、{窓|まど}から{外|そと}の{景色|けしき}を{見|み}たり、{乗|の}っている{人|ひと}の{会話|かいわ}を{聞|き}いたりしています。{最後|さいご}のバス{停|てい}に{着|つ}いたら、{近|ちか}くをゆっくり{散歩|さんぽ}します。そして、またバスに{乗|の}って{戻|もど}ってきます。{変|へん}な{旅行|りょこう}ですが、{日本|にほん}のことがいろいろわかって、{楽|たの}しいです。",
                vi: "\"Chuyến du lịch xe buýt\" của tôi là đi xe buýt thường chạy trong thành phố đến tận bến cuối. Xe buýt thường chạy trong thành phố Tokyo dù đi đến cuối cũng chỉ 210 yên, và một chiều dài nhất cũng khoảng 1 tiếng. Tôi luôn ngắm cảnh bên ngoài qua cửa sổ và nghe người trên xe nói chuyện. Khi đến bến cuối, tôi thong thả đi dạo quanh đó. Rồi lại lên xe buýt quay về. Là một chuyến du lịch kỳ lạ, nhưng tôi hiểu được nhiều điều về Nhật Bản nên rất vui.",
            },
            {
                ja: "{先週|せんしゅう}の「バス{旅行|りょこう}」では、バスの{中|なか}で{寝|ね}てしまいました。{最後|さいご}のバス{停|てい}に{着|つ}いたとき、{運転手|うんてんしゅ}が{起|お}こしてくれたので、{急|いそ}いでバスを{降|お}りました。{降|お}りるとき、{運転手|うんてんしゅ}が{心配|しんぱい}して「{大丈夫|だいじょうぶ}ですか。これからどこへ{行|い}くんですか。」と{聞|き}いてくれました。{特|とく}に{行|い}く{場所|ばしょ}を{考|かんが}えていない{私|わたし}は、{質問|しつもん}にうまく{答|こた}えられませんでした。②{困|こま}ってしまって、{自分|じぶん}でちょっと{笑|わら}ってしまいました。",
                vi: "Trong \"chuyến du lịch xe buýt\" tuần trước, tôi đã ngủ quên trên xe. Khi đến bến cuối, bác tài xế đánh thức nên tôi vội vàng xuống xe. Lúc xuống, bác tài lo lắng hỏi: \"Cháu có sao không? Giờ cháu định đi đâu vậy?\" Tôi vốn không nghĩ trước nơi nào cụ thể nên không trả lời trôi chảy được. ② Lúng túng quá, tôi tự bật cười một chút.",
            },
        ],
        vocab: [
            { word: "入学", reading: "にゅうがく", romaji: "nyuugaku", level: "N4", pos: "NHẬP HỌC", meanings: ["nhập học"] },
            { word: "半年", reading: "はんとし", romaji: "hantoshi", level: "N4", pos: "BÁN NIÊN", meanings: ["nửa năm"] },
            { word: "なかなか", reading: "なかなか", romaji: "nakanaka", level: "N4", meanings: ["mãi mà (không...), khá là"] },
            { word: "便利", reading: "べんり", romaji: "benri", level: "N5", pos: "TIỆN LỢI", meanings: ["tiện lợi"] },
            { word: "りょうきん", reading: "りょうきん", romaji: "ryoukin", level: "N4", pos: "LIỆU KIM", meanings: ["tiền phí, giá cước"] },
            { word: "普通", reading: "ふつう", romaji: "futsuu", level: "N4", pos: "PHỔ THÔNG", meanings: ["thông thường, bình thường"] },
            { word: "最近", reading: "さいきん", romaji: "saikin", level: "N4", pos: "TỐI CẬN", meanings: ["gần đây"] },
            { word: "見つける", reading: "みつける", romaji: "mitsukeru", level: "N4", pos: "KIẾN", meanings: ["tìm thấy, phát hiện"], forms: ["見つけました"] },
            { word: "バス停", reading: "バスてい", romaji: "basutei", level: "N4", pos: "ĐINH", meanings: ["trạm xe buýt, bến xe buýt"] },
            { word: "片道", reading: "かたみち", romaji: "katamichi", level: "N4", pos: "PHIẾN ĐẠO", meanings: ["một chiều"] },
            { word: "会話", reading: "かいわ", romaji: "kaiwa", level: "N4", pos: "HỘI THOẠI", meanings: ["hội thoại, cuộc nói chuyện"] },
            { word: "散歩", reading: "さんぽ", romaji: "sanpo", level: "N4", pos: "TÁN BỘ", meanings: ["đi dạo"] },
            { word: "戻る", reading: "もどる", romaji: "modoru", level: "N4", pos: "LỆ", meanings: ["quay lại, trở về"], forms: ["戻ってきます"] },
            { word: "寝る", reading: "ねる", romaji: "neru", level: "N5", pos: "TẨM", meanings: ["ngủ"], forms: ["寝てしまいました"] },
            { word: "起こす", reading: "おこす", romaji: "okosu", level: "N4", pos: "KHỞI", meanings: ["đánh thức, dựng dậy"], forms: ["起こしてくれた"] },
            { word: "運転手", reading: "うんてんしゅ", romaji: "untenshu", level: "N4", pos: "VẬN CHUYỂN THỦ", meanings: ["tài xế"] },
            { word: "急ぐ", reading: "いそぐ", romaji: "isogu", level: "N4", pos: "CẤP", meanings: ["vội, khẩn trương"], forms: ["急いで"] },
            { word: "質問", reading: "しつもん", romaji: "shitsumon", level: "N5", pos: "CHẤT VẤN", meanings: ["câu hỏi, đặt câu hỏi"] },
            { word: "困る", reading: "こまる", romaji: "komaru", level: "N4", pos: "KHỐN", meanings: ["gặp khó, lúng túng"], forms: ["困ってしまって"] },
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