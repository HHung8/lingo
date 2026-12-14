import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "どんな①ホテルに泊まりましたか。",
        options: [
            "山の中の大きなホテル",
            "古いが、中はきれいなホテル",
            "テレビやゲームが楽しめるホテル",
            "いろいろなものがあって、便利なホテル",
        ],
        answerIndex: 1,
        explanation: "Bài viết: 「ホテルは小さくて古かったですが、中はとてもきれいでした」. Khách sạn nhỏ, cũ nhưng bên trong rất sạch. Khách sạn không lớn, không có TV/game, và cũng không tiện nghi (không có tủ lạnh, điều hòa).",
    },
    {
        prompt: "駅からホテルまでどうやって行きましたか。",
        options: [
            "駅から30分バスに乗って、バス停から２時間以上歩きました。",
            "駅から30分バス停まで歩いて、バスに2時間以上乗りました。",
            "駅から2時間近くバスに乗って、バス停から30分以上歩きました。",
            "駅から2時間以上バスに乗って、バス停から30分近く歩きました。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「バスで2時間以上かかりました」「バス停からホテルまでは、細い道を30分近く歩きました」. Đi bus hơn 2 tiếng, rồi đi bộ gần 30 phút. Chú ý phân biệt 「以上」(trên, hơn) và 「近く」(gần, xấp xỉ).",
    },
    {
        prompt: "ホテルに着いてから、何をしましたか。",
        options: [
            "部屋に行かないで、すぐに湖に行きました。",
            "部屋に行って、夜までずっと休みました。",
            "部屋でテレビを見てから、星を見に外へ出ました。",
            "部屋で少し休んでから、散歩に行きました。",
        ],
        answerIndex: 3,
        explanation: "Bài viết: 「部屋に荷物を置いて窓を開けると…少し休んでから、まだ明るかったので、散歩に出かけました」. Nghỉ một chút trong phòng rồi đi dạo. Khách sạn không có TV nên đáp án 3 sai.",
    },
    {
        prompt: "②こんな生活とありますが、どんな生活ですか。",
        options: [
            "山で遊んだり、昼寝をしたりする生活",
            "ゲームをしたり、虫をとったりする生活",
            "散歩をしたり、テレビを見たりする生活",
            "おいしいものを食べて、何もしない生活",
        ],
        answerIndex: 0,
        explanation: "Bài viết: 「みんなで散歩をしたり、湖で泳いだり、虫をとったり、昼寝をしたりしました」. Đó là cuộc sống vui chơi, ngủ trưa giữa thiên nhiên. Khách sạn không có TV, game nên các đáp án 2 và 3 sai; họ cũng không phải \"không làm gì\".",
    },
];

const lesson: JlptContentLesson = {
    id: "20",
    level: "N4",
    category: "reading",
    lessonNumber: 20,
    title: "山のホテル",
    content: `今年の夏、わたしは家族で山の中にある①ホテルに泊まりました。

駅からホテルの近くのバス停まで、バスで2時間以上かかりました。バス停からホテルまでは、細い道を30分近く歩きました。ホテルは小さくて古かったですが、中はとてもきれいでした。ホテルに着くと、息子は「テレビが見たい。」「ゲームがしたい。」と言いました。しかし、このホテルにはどちらもありません。それから、冷蔵庫もエアコンもありません。このホテルは便利ではありませんでしたが、山や湖でいろいろなことができました。

部屋に荷物を置いて窓を開けると、湖から涼しい風が入って来ました。少し休んでから、まだ明るかったので、散歩に出かけました。空気がおいしくて、景色も美しかったです。夜は、星がとてもきれいでした。ホテルにいる間は毎日、みんなで散歩をしたり、湖で泳いだり、虫をとったり、昼寝をしたりしました。

ホテルには1週間いました。わたしたちは「楽しかったね。②こんな生活もたまにはいいね。」と話しながら、家に帰りました。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{今年|ことし}の{夏|なつ}、わたしは{家族|かぞく}で{山|やま}の{中|なか}にある①ホテルに{泊|と}まりました。",
                vi: "Mùa hè năm nay, cả gia đình tôi đã ở tại một khách sạn nằm trong núi.",
            },
            {
                ja: "{駅|えき}からホテルの{近|ちか}くのバス{停|てい}まで、バスで2{時間|じかん}{以上|いじょう}かかりました。バス{停|てい}からホテルまでは、{細|ほそ}い{道|みち}を30{分|ぷん}{近|ちか}く{歩|ある}きました。ホテルは{小|ちい}さくて{古|ふる}かったですが、{中|なか}はとてもきれいでした。ホテルに{着|つ}くと、{息子|むすこ}は「テレビが{見|み}たい。」「ゲームがしたい。」と{言|い}いました。しかし、このホテルにはどちらもありません。それから、{冷蔵庫|れいぞうこ}もエアコンもありません。このホテルは{便利|べんり}ではありませんでしたが、{山|やま}や{湖|みずうみ}でいろいろなことができました。",
                vi: "Từ ga đến trạm xe buýt gần khách sạn mất hơn 2 tiếng đi xe buýt. Từ trạm xe buýt đến khách sạn, chúng tôi đi bộ gần 30 phút trên con đường nhỏ hẹp. Khách sạn nhỏ và cũ nhưng bên trong rất sạch sẽ. Vừa đến khách sạn, con trai tôi nói: \"Con muốn xem tivi.\" \"Con muốn chơi game.\" Nhưng khách sạn này không có cả hai thứ đó. Ngoài ra cũng không có tủ lạnh lẫn điều hòa. Khách sạn này không tiện nghi, nhưng ở núi và hồ chúng tôi có thể làm được nhiều việc.",
            },
            {
                ja: "{部屋|へや}に{荷物|にもつ}を{置|お}いて{窓|まど}を{開|あ}けると、{湖|みずうみ}から{涼|すず}しい{風|かぜ}が{入|はい}って{来|き}ました。{少|すこ}し{休|やす}んでから、まだ{明|あか}るかったので、{散歩|さんぽ}に{出|で}かけました。{空気|くうき}がおいしくて、{景色|けしき}も{美|うつく}しかったです。{夜|よる}は、{星|ほし}がとてもきれいでした。ホテルにいる{間|あいだ}は{毎日|まいにち}、みんなで{散歩|さんぽ}をしたり、{湖|みずうみ}で{泳|およ}いだり、{虫|むし}をとったり、{昼寝|ひるね}をしたりしました。",
                vi: "Đặt hành lý vào phòng rồi mở cửa sổ, gió mát từ hồ thổi vào. Nghỉ một chút, vì trời còn sáng nên chúng tôi đi dạo. Không khí trong lành, phong cảnh cũng đẹp. Buổi tối, sao rất đẹp. Trong thời gian ở khách sạn, ngày nào cả nhà cũng đi dạo, bơi ở hồ, bắt côn trùng, ngủ trưa.",
            },
            {
                ja: "ホテルには1{週間|しゅうかん}いました。わたしたちは「{楽|たの}しかったね。②こんな{生活|せいかつ}もたまにはいいね。」と{話|はな}しながら、{家|いえ}に{帰|かえ}りました。",
                vi: "Chúng tôi ở khách sạn 1 tuần. Vừa nói \"Vui nhỉ. Thỉnh thoảng sống như thế này cũng tốt nhỉ.\", chúng tôi vừa trở về nhà.",
            },
        ],
        vocab: [
            { word: "泊まる", reading: "とまる", romaji: "tomaru", level: "N4", pos: "BẠC", meanings: ["ở trọ, nghỉ lại qua đêm"], forms: ["泊まりました"] },
            { word: "バス停", reading: "バスてい", romaji: "basu tei", level: "N4", pos: "ĐINH", meanings: ["trạm xe buýt"] },
            { word: "細い", reading: "ほそい", romaji: "hosoi", level: "N4", pos: "TẾ", meanings: ["nhỏ, hẹp, mảnh"] },
            { word: "近く", reading: "ちかく", romaji: "chikaku", level: "N4", pos: "CẬN", meanings: ["gần, xấp xỉ (số lượng)"] },
            { word: "息子", reading: "むすこ", romaji: "musuko", level: "N4", pos: "TỨC TỬ", meanings: ["con trai (của mình)"] },
            { word: "冷蔵庫", reading: "れいぞうこ", romaji: "reizouko", level: "N4", pos: "LÃNH TÀNG KHỐ", meanings: ["tủ lạnh"] },
            { word: "エアコン", reading: "エアコン", romaji: "eakon", level: "N4", meanings: ["điều hòa"] },
            { word: "湖", reading: "みずうみ", romaji: "mizuumi", level: "N4", pos: "HỒ", meanings: ["hồ"] },
            { word: "荷物", reading: "にもつ", romaji: "nimotsu", level: "N4", pos: "HÀ VẬT", meanings: ["hành lý"] },
            { word: "涼しい", reading: "すずしい", romaji: "suzushii", level: "N4", pos: "LƯƠNG", meanings: ["mát mẻ"] },
            { word: "散歩", reading: "さんぽ", romaji: "sanpo", level: "N4", pos: "TÁN BỘ", meanings: ["đi dạo"] },
            { word: "景色", reading: "けしき", romaji: "keshiki", level: "N4", pos: "CẢNH SẮC", meanings: ["phong cảnh"] },
            { word: "美しい", reading: "うつくしい", romaji: "utsukushii", level: "N4", pos: "MỸ", meanings: ["đẹp"], forms: ["美しかった"] },
            { word: "泳ぐ", reading: "およぐ", romaji: "oyogu", level: "N5", pos: "VỊNH", meanings: ["bơi"], forms: ["泳いだり"] },
            { word: "虫", reading: "むし", romaji: "mushi", level: "N4", pos: "TRÙNG", meanings: ["côn trùng, sâu bọ"] },
            { word: "昼寝", reading: "ひるね", romaji: "hirune", level: "N4", pos: "TRÚ TẨM", meanings: ["ngủ trưa"] },
            { word: "たまに", reading: "たまに", romaji: "tama ni", level: "N4", meanings: ["thỉnh thoảng"] },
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