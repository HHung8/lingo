import type { JlptContentLesson } from "../../../../types";

const QUESTIONS: { prompt: string; options: string[]; answerIndex: number; explanation: string }[] = [
    {
        prompt: "_______には何を入れますか。",
        options: [
            "本は29日、ざっしは22日です。",
            "本は22日、ざっしは29日です。",
            "本もざっしも29日です。",
            "本もざっしも22日です。",
        ],
        answerIndex: 0,
        explanation: "Hôm nay là ngày 15. Sách trả sau 2 tuần: 15 + 14 = ngày 29. Tạp chí trả sau 1 tuần: 15 + 7 = ngày 22.",
    },
    {
        prompt: "この学生は何さつかりましたか。",
        options: ["3さつ", "4さつ", "5さつ", "6さつ"],
        answerIndex: 1,
        explanation: "Sinh viên định mượn 7 cuốn nhưng chỉ được mượn tối đa 4 cuốn, nên bỏ lại 3 cuốn (「この3さつはかりません」). Vậy mượn 7 − 3 = 4 cuốn.",
    },
    {
        prompt: "この学生はとしょかんで何をしましたか。",
        options: [
            "本に名前を書きました。",
            "かみに本の名前を書きました。",
            "じしょをかりました。",
            "本とざっしをかりました。",
        ],
        answerIndex: 3,
        explanation: "Nhân viên thư viện nói 「本は2しゅうかん、ざっしは1しゅうかん」 nên sinh viên đã mượn cả sách và tạp chí. Sinh viên viết tên mình lên tờ giấy (không phải tên sách), và từ điển không được mượn ra khỏi thư viện.",
    },
    {
        prompt: "このとしょかんで学生ができることは何ですか。",
        options: [
            "ざっしを2しゅうかんかりること",
            "本を5さつかりること",
            "本やざっしを1さつまでかりること",
            "本とじしょを1しゅうかんかりること",
        ],
        answerIndex: 2,
        explanation: "Tạp chí chỉ mượn được 1 tuần, sách tối đa 4 cuốn, từ điển chỉ dùng trong thư viện. Trong các đáp án, chỉ có việc mượn sách hoặc tạp chí với số lượng trong giới hạn là có thể làm được.",
    },
];

const lesson: JlptContentLesson = {
    id: "12",
    level: "N5",
    category: "reading",
    lessonNumber: 12,
    title: "としょかんで",
    content: `学生:すみません。この本をかりたいです。
としょかんの人:この学校の学生ですか。
学生:はい。
としょかんの人:では、はじめにこのかみに名前とじゅうしょと電話ばんごうを書いてください。
学生:はい。
としょかんの人:書きましたか。
学生:はい。
としょかんの人:これはじしょですね。としょかんの中でつかってください。
学生:はい、わかりました。では、この7さつをかしてください。
としょかんの人:ああ、学生は4さつまでです。
学生:そうですか。では、この3さつはかりません。
としょかんの人:わかりました。では、こちらの本は2しゅうかん、ざっしは1しゅうかんでかえしてください。きょうは15日ですから、_______
学生:はい、わかりました。`,
    audioUrl: "",
    reading: {
        paragraphs: [
            {
                ja: "{学生|がくせい}:すみません。この{本|ほん}をかりたいです。",
                vi: "Sinh viên: Xin lỗi. Em muốn mượn quyển sách này.",
            },
            {
                ja: "としょかんの{人|ひと}:この{学校|がっこう}の{学生|がくせい}ですか。",
                vi: "Nhân viên thư viện: Bạn là sinh viên của trường này à?",
            },
            {
                ja: "{学生|がくせい}:はい。",
                vi: "Sinh viên: Vâng.",
            },
            {
                ja: "としょかんの{人|ひと}:では、はじめにこのかみに{名前|なまえ}とじゅうしょと{電話|でんわ}ばんごうを{書|か}いてください。",
                vi: "Nhân viên thư viện: Vậy trước tiên hãy viết tên, địa chỉ và số điện thoại vào tờ giấy này.",
            },
            {
                ja: "{学生|がくせい}:はい。",
                vi: "Sinh viên: Vâng.",
            },
            {
                ja: "としょかんの{人|ひと}:{書|か}きましたか。",
                vi: "Nhân viên thư viện: Bạn viết xong chưa?",
            },
            {
                ja: "{学生|がくせい}:はい。",
                vi: "Sinh viên: Rồi ạ.",
            },
            {
                ja: "としょかんの{人|ひと}:これはじしょですね。としょかんの{中|なか}でつかってください。",
                vi: "Nhân viên thư viện: Đây là từ điển nhỉ. Hãy dùng trong thư viện nhé.",
            },
            {
                ja: "{学生|がくせい}:はい、わかりました。では、この7さつをかしてください。",
                vi: "Sinh viên: Vâng, em hiểu rồi. Vậy cho em mượn 7 cuốn này.",
            },
            {
                ja: "としょかんの{人|ひと}:ああ、{学生|がくせい}は4さつまでです。",
                vi: "Nhân viên thư viện: À, sinh viên chỉ được mượn tối đa 4 cuốn.",
            },
            {
                ja: "{学生|がくせい}:そうですか。では、この3さつはかりません。",
                vi: "Sinh viên: Vậy ạ. Vậy em không mượn 3 cuốn này.",
            },
            {
                ja: "としょかんの{人|ひと}:わかりました。では、こちらの{本|ほん}は2しゅうかん、ざっしは1しゅうかんでかえしてください。きょうは15{日|にち}ですから、_______",
                vi: "Nhân viên thư viện: Tôi hiểu rồi. Vậy sách này hãy trả trong 2 tuần, tạp chí trả trong 1 tuần. Hôm nay là ngày 15 nên _______",
            },
            {
                ja: "{学生|がくせい}:はい、わかりました。",
                vi: "Sinh viên: Vâng, em hiểu rồi.",
            },
        ],
        vocab: [
            { word: "かりる", reading: "かりる", romaji: "kariru", level: "N5", meanings: ["mượn"], forms: ["かりたい", "かりません"] },
            { word: "かす", reading: "かす", romaji: "kasu", level: "N5", meanings: ["cho mượn"], forms: ["かしてください"] },
            { word: "としょかん", reading: "としょかん", romaji: "toshokan", level: "N5", meanings: ["thư viện"] },
            { word: "かみ", reading: "かみ", romaji: "kami", level: "N5", meanings: ["giấy"] },
            { word: "じゅうしょ", reading: "じゅうしょ", romaji: "juusho", level: "N5", meanings: ["địa chỉ"] },
            { word: "電話ばんごう", reading: "でんわばんごう", romaji: "denwa bangou", level: "N5", meanings: ["số điện thoại"] },
            { word: "じしょ", reading: "じしょ", romaji: "jisho", level: "N5", meanings: ["từ điển"] },
            { word: "つかう", reading: "つかう", romaji: "tsukau", level: "N5", meanings: ["sử dụng"], forms: ["つかって"] },
            { word: "さつ", reading: "さつ", romaji: "satsu", level: "N5", meanings: ["đơn vị đếm sách, vở"] },
            { word: "しゅうかん", reading: "しゅうかん", romaji: "shuukan", level: "N5", meanings: ["tuần (khoảng thời gian)"] },
            { word: "ざっし", reading: "ざっし", romaji: "zasshi", level: "N5", meanings: ["tạp chí"] },
            { word: "かえす", reading: "かえす", romaji: "kaesu", level: "N5", meanings: ["trả lại"], forms: ["かえして"] },
            { word: "まで", reading: "まで", romaji: "made", level: "N5", meanings: ["tối đa, đến (giới hạn)"] },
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