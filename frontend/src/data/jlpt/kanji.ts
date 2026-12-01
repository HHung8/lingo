import type { JlptLevel } from "../../types";
import { N4_KANJI_ENTRIES } from "./kanjiN4";

export interface KanjiEntry {
  kanji: string;
  level: JlptLevel;
  onyomi: string[];
  kunyomi: string[];
  meaning: string;
  hanViet: string;
  exampleWord: string;
  exampleReading: string;
  exampleMeaning: string;
  exampleSentence: string;
  sentenceTranslation: string;
}

const N5_KANJI_ENTRIES: Omit<KanjiEntry, "hanViet">[] = [
  { kanji: "日", level: "N5", onyomi: ["ニチ", "ジツ"], kunyomi: ["ひ", "か"], meaning: "ngày; mặt trời", exampleWord: "日本", exampleReading: "にほん", exampleMeaning: "Nhật Bản", exampleSentence: "日本へ行きます。", sentenceTranslation: "Tôi đi Nhật Bản." },
  { kanji: "一", level: "N5", onyomi: ["イチ", "イツ"], kunyomi: ["ひと(つ)"], meaning: "một", exampleWord: "一つ", exampleReading: "ひとつ", exampleMeaning: "một cái", exampleSentence: "りんごを一つください。", sentenceTranslation: "Cho tôi một quả táo." },
  { kanji: "国", level: "N5", onyomi: ["コク"], kunyomi: ["くに"], meaning: "đất nước; quốc gia", exampleWord: "国", exampleReading: "くに", exampleMeaning: "đất nước", exampleSentence: "この国は広いです。", sentenceTranslation: "Đất nước này rộng lớn." },
  { kanji: "人", level: "N5", onyomi: ["ジン", "ニン"], kunyomi: ["ひと"], meaning: "người", exampleWord: "人", exampleReading: "ひと", exampleMeaning: "người", exampleSentence: "あの人は先生です。", sentenceTranslation: "Người kia là giáo viên." },
  { kanji: "年", level: "N5", onyomi: ["ネン"], kunyomi: ["とし"], meaning: "năm", exampleWord: "今年", exampleReading: "ことし", exampleMeaning: "năm nay", exampleSentence: "今年は暑いです。", sentenceTranslation: "Năm nay trời nóng." },
  { kanji: "大", level: "N5", onyomi: ["ダイ", "タイ"], kunyomi: ["おお(きい)"], meaning: "to; lớn", exampleWord: "大きい", exampleReading: "おおきい", exampleMeaning: "to; lớn", exampleSentence: "大きい犬がいます。", sentenceTranslation: "Có một con chó lớn." },
  { kanji: "十", level: "N5", onyomi: ["ジュウ"], kunyomi: ["とお", "と"], meaning: "mười", exampleWord: "十時", exampleReading: "じゅうじ", exampleMeaning: "mười giờ", exampleSentence: "十時に寝ます。", sentenceTranslation: "Tôi đi ngủ lúc mười giờ." },
  { kanji: "二", level: "N5", onyomi: ["ニ"], kunyomi: ["ふた(つ)"], meaning: "hai", exampleWord: "二つ", exampleReading: "ふたつ", exampleMeaning: "hai cái", exampleSentence: "卵を二つ買いました。", sentenceTranslation: "Tôi đã mua hai quả trứng." },
  { kanji: "本", level: "N5", onyomi: ["ホン"], kunyomi: ["もと"], meaning: "sách; vật dài", exampleWord: "本", exampleReading: "ほん", exampleMeaning: "sách", exampleSentence: "本を読みます。", sentenceTranslation: "Tôi đọc sách." },
  { kanji: "中", level: "N5", onyomi: ["チュウ"], kunyomi: ["なか"], meaning: "bên trong; ở giữa", exampleWord: "中", exampleReading: "なか", exampleMeaning: "bên trong", exampleSentence: "箱の中にあります。", sentenceTranslation: "Nó ở bên trong chiếc hộp." },
  { kanji: "長", level: "N5", onyomi: ["チョウ"], kunyomi: ["なが(い)"], meaning: "dài; trưởng", exampleWord: "長い", exampleReading: "ながい", exampleMeaning: "dài", exampleSentence: "この道は長いです。", sentenceTranslation: "Con đường này dài." },
  { kanji: "出", level: "N5", onyomi: ["シュツ"], kunyomi: ["で(る)", "だ(す)"], meaning: "ra; đi ra", exampleWord: "出る", exampleReading: "でる", exampleMeaning: "đi ra", exampleSentence: "七時に家を出ます。", sentenceTranslation: "Tôi ra khỏi nhà lúc bảy giờ." },
  { kanji: "三", level: "N5", onyomi: ["サン"], kunyomi: ["み(つ)", "みっ(つ)"], meaning: "ba", exampleWord: "三つ", exampleReading: "みっつ", exampleMeaning: "ba cái", exampleSentence: "りんごが三つあります。", sentenceTranslation: "Có ba quả táo." },
  { kanji: "時", level: "N5", onyomi: ["ジ"], kunyomi: ["とき"], meaning: "thời gian; giờ", exampleWord: "時", exampleReading: "とき", exampleMeaning: "lúc; thời điểm", exampleSentence: "九時に起きます。", sentenceTranslation: "Tôi thức dậy lúc chín giờ." },
  { kanji: "行", level: "N5", onyomi: ["コウ"], kunyomi: ["い(く)", "おこな(う)"], meaning: "đi; thực hiện", exampleWord: "行く", exampleReading: "いく", exampleMeaning: "đi", exampleSentence: "学校へ行きます。", sentenceTranslation: "Tôi đi đến trường." },
  { kanji: "見", level: "N5", onyomi: ["ケン"], kunyomi: ["み(る)", "み(せる)"], meaning: "nhìn; xem", exampleWord: "見る", exampleReading: "みる", exampleMeaning: "xem", exampleSentence: "映画を見ます。", sentenceTranslation: "Tôi xem phim." },
  { kanji: "月", level: "N5", onyomi: ["ゲツ", "ガツ"], kunyomi: ["つき"], meaning: "tháng; mặt trăng", exampleWord: "月", exampleReading: "つき", exampleMeaning: "mặt trăng", exampleSentence: "月がきれいです。", sentenceTranslation: "Mặt trăng thật đẹp." },
  { kanji: "分", level: "N5", onyomi: ["ブン", "フン"], kunyomi: ["わ(ける)", "わ(かる)"], meaning: "phút; phần; hiểu", exampleWord: "五分", exampleReading: "ごふん", exampleMeaning: "năm phút", exampleSentence: "五分待ってください。", sentenceTranslation: "Xin hãy đợi năm phút." },
  { kanji: "後", level: "N5", onyomi: ["ゴ", "コウ"], kunyomi: ["あと", "うし(ろ)", "のち"], meaning: "sau; phía sau", exampleWord: "後", exampleReading: "あと", exampleMeaning: "sau", exampleSentence: "食事の後で勉強します。", sentenceTranslation: "Tôi học sau bữa ăn." },
  { kanji: "前", level: "N5", onyomi: ["ゼン"], kunyomi: ["まえ"], meaning: "trước; phía trước", exampleWord: "前", exampleReading: "まえ", exampleMeaning: "phía trước", exampleSentence: "駅の前で会います。", sentenceTranslation: "Chúng ta gặp nhau trước nhà ga." },
  { kanji: "生", level: "N5", onyomi: ["セイ", "ショウ"], kunyomi: ["い(きる)", "う(まれる)", "なま"], meaning: "sống; sinh; tươi", exampleWord: "学生", exampleReading: "がくせい", exampleMeaning: "học sinh; sinh viên", exampleSentence: "私は学生です。", sentenceTranslation: "Tôi là học sinh/sinh viên." },
  { kanji: "五", level: "N5", onyomi: ["ゴ"], kunyomi: ["いつ(つ)"], meaning: "năm", exampleWord: "五つ", exampleReading: "いつつ", exampleMeaning: "năm cái", exampleSentence: "五つあります。", sentenceTranslation: "Có năm cái." },
  { kanji: "間", level: "N5", onyomi: ["カン"], kunyomi: ["あいだ", "ま"], meaning: "khoảng; giữa", exampleWord: "時間", exampleReading: "じかん", exampleMeaning: "thời gian", exampleSentence: "一時間勉強します。", sentenceTranslation: "Tôi học một tiếng." },
  { kanji: "上", level: "N5", onyomi: ["ジョウ"], kunyomi: ["うえ", "あ(げる)", "のぼ(る)"], meaning: "trên; lên", exampleWord: "上", exampleReading: "うえ", exampleMeaning: "phía trên", exampleSentence: "机の上に本があります。", sentenceTranslation: "Có quyển sách trên bàn." },
  { kanji: "東", level: "N5", onyomi: ["トウ"], kunyomi: ["ひがし"], meaning: "phía đông", exampleWord: "東", exampleReading: "ひがし", exampleMeaning: "phía đông", exampleSentence: "東へ行きます。", sentenceTranslation: "Tôi đi về phía đông." },
  { kanji: "四", level: "N5", onyomi: ["シ"], kunyomi: ["よん", "よっ(つ)"], meaning: "bốn", exampleWord: "四つ", exampleReading: "よっつ", exampleMeaning: "bốn cái", exampleSentence: "四つください。", sentenceTranslation: "Cho tôi bốn cái." },
  { kanji: "今", level: "N5", onyomi: ["コン"], kunyomi: ["いま"], meaning: "bây giờ; hiện tại", exampleWord: "今", exampleReading: "いま", exampleMeaning: "bây giờ", exampleSentence: "今、日本語を勉強しています。", sentenceTranslation: "Bây giờ tôi đang học tiếng Nhật." },
  { kanji: "金", level: "N5", onyomi: ["キン"], kunyomi: ["かね"], meaning: "vàng; tiền", exampleWord: "お金", exampleReading: "おかね", exampleMeaning: "tiền", exampleSentence: "お金がありません。", sentenceTranslation: "Tôi không có tiền." },
  { kanji: "九", level: "N5", onyomi: ["キュウ", "ク"], kunyomi: ["ここの(つ)"], meaning: "chín", exampleWord: "九つ", exampleReading: "ここのつ", exampleMeaning: "chín cái", exampleSentence: "九つあります。", sentenceTranslation: "Có chín cái." },
  { kanji: "入", level: "N5", onyomi: ["ニュウ"], kunyomi: ["はい(る)", "い(れる)"], meaning: "vào; cho vào", exampleWord: "入る", exampleReading: "はいる", exampleMeaning: "đi vào", exampleSentence: "部屋に入ります。", sentenceTranslation: "Tôi đi vào phòng." },
  { kanji: "学", level: "N5", onyomi: ["ガク"], kunyomi: ["まな(ぶ)"], meaning: "học; việc học", exampleWord: "学校", exampleReading: "がっこう", exampleMeaning: "trường học", exampleSentence: "学校で日本語を勉強します。", sentenceTranslation: "Tôi học tiếng Nhật ở trường." },
  { kanji: "高", level: "N5", onyomi: ["コウ"], kunyomi: ["たか(い)"], meaning: "cao; đắt", exampleWord: "高い", exampleReading: "たかい", exampleMeaning: "cao; đắt", exampleSentence: "この山は高いです。", sentenceTranslation: "Ngọn núi này cao." },
  { kanji: "円", level: "N5", onyomi: ["エン"], kunyomi: ["まる(い)"], meaning: "yên; hình tròn", exampleWord: "百円", exampleReading: "ひゃくえん", exampleMeaning: "một trăm yên", exampleSentence: "これは百円です。", sentenceTranslation: "Cái này giá một trăm yên." },
  { kanji: "子", level: "N5", onyomi: ["シ"], kunyomi: ["こ"], meaning: "trẻ em; con", exampleWord: "子ども", exampleReading: "こども", exampleMeaning: "trẻ em", exampleSentence: "子どもが公園で遊んでいます。", sentenceTranslation: "Trẻ em đang chơi ở công viên." },
  { kanji: "外", level: "N5", onyomi: ["ガイ"], kunyomi: ["そと", "ほか"], meaning: "ngoài; bên ngoài", exampleWord: "外", exampleReading: "そと", exampleMeaning: "bên ngoài", exampleSentence: "外で遊びます。", sentenceTranslation: "Tôi chơi ở bên ngoài." },
  { kanji: "八", level: "N5", onyomi: ["ハチ"], kunyomi: ["や(つ)", "よう"], meaning: "tám", exampleWord: "八つ", exampleReading: "やっつ", exampleMeaning: "tám cái", exampleSentence: "八時に家を出ます。", sentenceTranslation: "Tôi ra khỏi nhà lúc tám giờ." },
  { kanji: "六", level: "N5", onyomi: ["ロク"], kunyomi: ["む(つ)", "むい"], meaning: "sáu", exampleWord: "六つ", exampleReading: "むっつ", exampleMeaning: "sáu cái", exampleSentence: "六人います。", sentenceTranslation: "Có sáu người." },
  { kanji: "下", level: "N5", onyomi: ["カ", "ゲ"], kunyomi: ["した", "さ(がる)", "くだ(る)"], meaning: "dưới; xuống", exampleWord: "下", exampleReading: "した", exampleMeaning: "phía dưới", exampleSentence: "机の下に猫がいます。", sentenceTranslation: "Có con mèo ở dưới bàn." },
  { kanji: "来", level: "N5", onyomi: ["ライ"], kunyomi: ["く(る)"], meaning: "đến; tới", exampleWord: "来る", exampleReading: "くる", exampleMeaning: "đến", exampleSentence: "友だちが来ます。", sentenceTranslation: "Bạn tôi sẽ đến." },
  { kanji: "気", level: "N5", onyomi: ["キ"], kunyomi: [], meaning: "tinh thần; khí; cảm giác", exampleWord: "元気", exampleReading: "げんき", exampleMeaning: "khỏe; năng động", exampleSentence: "今日は元気です。", sentenceTranslation: "Hôm nay tôi khỏe." },
  { kanji: "小", level: "N5", onyomi: ["ショウ"], kunyomi: ["ちい(さい)", "こ"], meaning: "nhỏ; bé", exampleWord: "小さい", exampleReading: "ちいさい", exampleMeaning: "nhỏ", exampleSentence: "小さい猫がいます。", sentenceTranslation: "Có một con mèo nhỏ." },
  { kanji: "七", level: "N5", onyomi: ["シチ"], kunyomi: ["なな(つ)", "なの"], meaning: "bảy", exampleWord: "七つ", exampleReading: "ななつ", exampleMeaning: "bảy cái", exampleSentence: "七時に起きます。", sentenceTranslation: "Tôi thức dậy lúc bảy giờ." },
  { kanji: "山", level: "N5", onyomi: ["サン"], kunyomi: ["やま"], meaning: "núi", exampleWord: "山", exampleReading: "やま", exampleMeaning: "núi", exampleSentence: "山に登ります。", sentenceTranslation: "Tôi leo núi." },
  { kanji: "話", level: "N5", onyomi: ["ワ"], kunyomi: ["はな(す)", "はなし"], meaning: "nói; câu chuyện", exampleWord: "話す", exampleReading: "はなす", exampleMeaning: "nói chuyện", exampleSentence: "日本語で話します。", sentenceTranslation: "Tôi nói bằng tiếng Nhật." },
  { kanji: "女", level: "N5", onyomi: ["ジョ"], kunyomi: ["おんな"], meaning: "phụ nữ; nữ", exampleWord: "女の人", exampleReading: "おんなのひと", exampleMeaning: "người phụ nữ", exampleSentence: "女の人は先生です。", sentenceTranslation: "Người phụ nữ là giáo viên." },
  { kanji: "北", level: "N5", onyomi: ["ホク"], kunyomi: ["きた"], meaning: "phía bắc", exampleWord: "北", exampleReading: "きた", exampleMeaning: "phía bắc", exampleSentence: "北へ行きます。", sentenceTranslation: "Tôi đi về phía bắc." },
  { kanji: "午", level: "N5", onyomi: ["ゴ"], kunyomi: [], meaning: "giữa trưa; buổi trưa", exampleWord: "午後", exampleReading: "ごご", exampleMeaning: "buổi chiều", exampleSentence: "午後二時に会います。", sentenceTranslation: "Chúng ta gặp nhau lúc hai giờ chiều." },
  { kanji: "百", level: "N5", onyomi: ["ヒャク"], kunyomi: [], meaning: "trăm", exampleWord: "百円", exampleReading: "ひゃくえん", exampleMeaning: "một trăm yên", exampleSentence: "百円あります。", sentenceTranslation: "Tôi có một trăm yên." },
  { kanji: "書", level: "N5", onyomi: ["ショ"], kunyomi: ["か(く)"], meaning: "viết; sách", exampleWord: "書く", exampleReading: "かく", exampleMeaning: "viết", exampleSentence: "名前を書きます。", sentenceTranslation: "Tôi viết tên." },
  { kanji: "先", level: "N5", onyomi: ["セン"], kunyomi: ["さき"], meaning: "trước; phía trước", exampleWord: "先生", exampleReading: "せんせい", exampleMeaning: "giáo viên", exampleSentence: "先生に質問します。", sentenceTranslation: "Tôi hỏi giáo viên." },
  { kanji: "名", level: "N5", onyomi: ["メイ", "ミョウ"], kunyomi: ["な"], meaning: "tên; danh tiếng", exampleWord: "名前", exampleReading: "なまえ", exampleMeaning: "tên", exampleSentence: "名前を教えてください。", sentenceTranslation: "Xin hãy cho tôi biết tên." },
  { kanji: "川", level: "N5", onyomi: ["セン"], kunyomi: ["かわ"], meaning: "sông", exampleWord: "川", exampleReading: "かわ", exampleMeaning: "sông", exampleSentence: "川の水はきれいです。", sentenceTranslation: "Nước sông rất trong." },
  { kanji: "千", level: "N5", onyomi: ["セン"], kunyomi: ["ち"], meaning: "nghìn", exampleWord: "千円", exampleReading: "せんえん", exampleMeaning: "một nghìn yên", exampleSentence: "千円あります。", sentenceTranslation: "Tôi có một nghìn yên." },
  { kanji: "水", level: "N5", onyomi: ["スイ"], kunyomi: ["みず"], meaning: "nước", exampleWord: "水", exampleReading: "みず", exampleMeaning: "nước", exampleSentence: "水を飲みます。", sentenceTranslation: "Tôi uống nước." },
  { kanji: "半", level: "N5", onyomi: ["ハン"], kunyomi: ["なか(ば)"], meaning: "một nửa; rưỡi", exampleWord: "三時半", exampleReading: "さんじはん", exampleMeaning: "ba giờ rưỡi", exampleSentence: "三時半に帰ります。", sentenceTranslation: "Tôi về lúc ba giờ rưỡi." },
  { kanji: "男", level: "N5", onyomi: ["ダン", "ナン"], kunyomi: ["おとこ"], meaning: "đàn ông; nam", exampleWord: "男の人", exampleReading: "おとこのひと", exampleMeaning: "người đàn ông", exampleSentence: "男の人が来ました。", sentenceTranslation: "Người đàn ông đã đến." },
  { kanji: "西", level: "N5", onyomi: ["セイ", "サイ"], kunyomi: ["にし"], meaning: "phía tây", exampleWord: "西", exampleReading: "にし", exampleMeaning: "phía tây", exampleSentence: "西の町に住んでいます。", sentenceTranslation: "Tôi sống ở một thị trấn phía tây." },
  { kanji: "電", level: "N5", onyomi: ["デン"], kunyomi: [], meaning: "điện", exampleWord: "電車", exampleReading: "でんしゃ", exampleMeaning: "tàu điện", exampleSentence: "電車で学校へ行きます。", sentenceTranslation: "Tôi đi đến trường bằng tàu điện." },
  { kanji: "校", level: "N5", onyomi: ["コウ"], kunyomi: [], meaning: "trường học", exampleWord: "学校", exampleReading: "がっこう", exampleMeaning: "trường học", exampleSentence: "学校はここです。", sentenceTranslation: "Trường học ở đây." },
  { kanji: "語", level: "N5", onyomi: ["ゴ"], kunyomi: ["かた(る)"], meaning: "ngôn ngữ; lời nói", exampleWord: "日本語", exampleReading: "にほんご", exampleMeaning: "tiếng Nhật", exampleSentence: "日本語を勉強します。", sentenceTranslation: "Tôi học tiếng Nhật." },
  { kanji: "土", level: "N5", onyomi: ["ド", "ト"], kunyomi: ["つち"], meaning: "đất; thứ bảy (trong tên ngày)", exampleWord: "土曜日", exampleReading: "どようび", exampleMeaning: "thứ bảy", exampleSentence: "土曜日に映画を見ます。", sentenceTranslation: "Tôi xem phim vào thứ bảy." },
  { kanji: "木", level: "N5", onyomi: ["モク", "ボク"], kunyomi: ["き"], meaning: "cây; gỗ", exampleWord: "木", exampleReading: "き", exampleMeaning: "cây", exampleSentence: "木の下で休みます。", sentenceTranslation: "Tôi nghỉ dưới gốc cây." },
  { kanji: "聞", level: "N5", onyomi: ["ブン", "モン"], kunyomi: ["き(く)"], meaning: "nghe; hỏi", exampleWord: "聞く", exampleReading: "きく", exampleMeaning: "nghe; hỏi", exampleSentence: "音楽を聞きます。", sentenceTranslation: "Tôi nghe nhạc." },
  { kanji: "食", level: "N5", onyomi: ["ショク"], kunyomi: ["た(べる)", "く(う)"], meaning: "ăn; thức ăn", exampleWord: "食べる", exampleReading: "たべる", exampleMeaning: "ăn", exampleSentence: "ご飯を食べます。", sentenceTranslation: "Tôi ăn cơm." },
  { kanji: "車", level: "N5", onyomi: ["シャ"], kunyomi: ["くるま"], meaning: "xe; ô tô", exampleWord: "車", exampleReading: "くるま", exampleMeaning: "ô tô", exampleSentence: "車に乗ります。", sentenceTranslation: "Tôi lên ô tô." },
  { kanji: "何", level: "N5", onyomi: ["カ"], kunyomi: ["なに", "なん"], meaning: "cái gì; bao nhiêu", exampleWord: "何", exampleReading: "なに", exampleMeaning: "cái gì", exampleSentence: "何を食べますか。", sentenceTranslation: "Bạn ăn gì?" },
  { kanji: "南", level: "N5", onyomi: ["ナン"], kunyomi: ["みなみ"], meaning: "phía nam", exampleWord: "南", exampleReading: "みなみ", exampleMeaning: "phía nam", exampleSentence: "南の町へ行きます。", sentenceTranslation: "Tôi đi đến thị trấn phía nam." },
  { kanji: "万", level: "N5", onyomi: ["マン", "バン"], kunyomi: [], meaning: "mười nghìn; vạn", exampleWord: "一万円", exampleReading: "いちまんえん", exampleMeaning: "mười nghìn yên", exampleSentence: "一万円あります。", sentenceTranslation: "Tôi có mười nghìn yên." },
  { kanji: "毎", level: "N5", onyomi: ["マイ"], kunyomi: [], meaning: "mỗi; mọi", exampleWord: "毎日", exampleReading: "まいにち", exampleMeaning: "mỗi ngày", exampleSentence: "毎日日本語を勉強します。", sentenceTranslation: "Tôi học tiếng Nhật mỗi ngày." },
  { kanji: "白", level: "N5", onyomi: ["ハク"], kunyomi: ["しろ(い)"], meaning: "màu trắng", exampleWord: "白い", exampleReading: "しろい", exampleMeaning: "màu trắng", exampleSentence: "白いシャツを買いました。", sentenceTranslation: "Tôi đã mua một chiếc áo sơ mi trắng." },
  { kanji: "天", level: "N5", onyomi: ["テン"], kunyomi: [], meaning: "trời; thiên nhiên", exampleWord: "天気", exampleReading: "てんき", exampleMeaning: "thời tiết", exampleSentence: "今日は天気がいいです。", sentenceTranslation: "Hôm nay thời tiết đẹp." },
  { kanji: "母", level: "N5", onyomi: ["ボ"], kunyomi: ["はは"], meaning: "mẹ", exampleWord: "母", exampleReading: "はは", exampleMeaning: "mẹ (của mình)", exampleSentence: "母は料理が上手です。", sentenceTranslation: "Mẹ tôi nấu ăn giỏi." },
  { kanji: "火", level: "N5", onyomi: ["カ"], kunyomi: ["ひ"], meaning: "lửa; thứ ba (trong tên ngày)", exampleWord: "火曜日", exampleReading: "かようび", exampleMeaning: "thứ ba", exampleSentence: "火曜日に学校へ行きます。", sentenceTranslation: "Tôi đi học vào thứ ba." },
  { kanji: "右", level: "N5", onyomi: ["ウ", "ユウ"], kunyomi: ["みぎ"], meaning: "bên phải", exampleWord: "右", exampleReading: "みぎ", exampleMeaning: "bên phải", exampleSentence: "右に曲がってください。", sentenceTranslation: "Xin hãy rẽ phải." },
  { kanji: "読", level: "N5", onyomi: ["ドク"], kunyomi: ["よ(む)"], meaning: "đọc", exampleWord: "読む", exampleReading: "よむ", exampleMeaning: "đọc", exampleSentence: "本を読みます。", sentenceTranslation: "Tôi đọc sách." },
  { kanji: "友", level: "N5", onyomi: ["ユウ"], kunyomi: ["とも"], meaning: "bạn bè", exampleWord: "友だち", exampleReading: "ともだち", exampleMeaning: "bạn bè", exampleSentence: "友だちと話します。", sentenceTranslation: "Tôi nói chuyện với bạn." },
  { kanji: "左", level: "N5", onyomi: ["サ"], kunyomi: ["ひだり"], meaning: "bên trái", exampleWord: "左", exampleReading: "ひだり", exampleMeaning: "bên trái", exampleSentence: "左に曲がってください。", sentenceTranslation: "Xin hãy rẽ trái." },
  { kanji: "休", level: "N5", onyomi: ["キュウ"], kunyomi: ["やす(む)"], meaning: "nghỉ ngơi", exampleWord: "休む", exampleReading: "やすむ", exampleMeaning: "nghỉ ngơi", exampleSentence: "日曜日に休みます。", sentenceTranslation: "Tôi nghỉ vào chủ nhật." },
  { kanji: "父", level: "N5", onyomi: ["フ"], kunyomi: ["ちち"], meaning: "cha; bố", exampleWord: "父", exampleReading: "ちち", exampleMeaning: "cha (của mình)", exampleSentence: "父は会社で働いています。", sentenceTranslation: "Bố tôi đang làm việc ở công ty." },
  { kanji: "雨", level: "N5", onyomi: ["ウ"], kunyomi: ["あめ"], meaning: "mưa", exampleWord: "雨", exampleReading: "あめ", exampleMeaning: "mưa", exampleSentence: "雨が降っています。", sentenceTranslation: "Trời đang mưa." },
];

const N5_HAN_VIET: Record<string, string> = {
  "日": "Nhật",
  "一": "Nhất",
  "国": "Quốc",
  "人": "Nhân",
  "年": "Niên",
  "大": "Đại",
  "十": "Thập",
  "二": "Nhị",
  "本": "Bản",
  "中": "Trung",
  "長": "Trường",
  "出": "Xuất",
  "三": "Tam",
  "時": "Thời",
  "行": "Hành",
  "見": "Kiến",
  "月": "Nguyệt",
  "分": "Phân",
  "後": "Hậu",
  "前": "Tiền",
  "生": "Sinh",
  "五": "Ngũ",
  "間": "Gian",
  "上": "Thượng",
  "東": "Đông",
  "四": "Tứ",
  "今": "Kim",
  "金": "Kim",
  "九": "Cửu",
  "入": "Nhập",
  "学": "Học",
  "高": "Cao",
  "円": "Viên",
  "子": "Tử",
  "外": "Ngoại",
  "八": "Bát",
  "六": "Lục",
  "下": "Hạ",
  "来": "Lai",
  "気": "Khí",
  "小": "Tiểu",
  "七": "Thất",
  "山": "Sơn",
  "話": "Thoại",
  "女": "Nữ",
  "北": "Bắc",
  "午": "Ngọ",
  "百": "Bách",
  "書": "Thư",
  "先": "Tiên",
  "名": "Danh",
  "川": "Xuyên",
  "千": "Thiên",
  "水": "Thủy",
  "半": "Bán",
  "男": "Nam",
  "西": "Tây",
  "電": "Điện",
  "校": "Hiệu",
  "語": "Ngữ",
  "土": "Thổ",
  "木": "Mộc",
  "聞": "Văn",
  "食": "Thực",
  "車": "Xa",
  "何": "Hà",
  "南": "Nam",
  "万": "Vạn",
  "毎": "Mỗi",
  "白": "Bạch",
  "天": "Thiên",
  "母": "Mẫu",
  "火": "Hỏa",
  "右": "Hữu",
  "読": "Độc",
  "友": "Hữu",
  "左": "Tả",
  "休": "Hưu",
  "父": "Phụ",
  "雨": "Vũ",
};

export const N5_KANJI: KanjiEntry[] = N5_KANJI_ENTRIES.map((entry) => {
  const hanViet = N5_HAN_VIET[entry.kanji];
  if (!hanViet) throw new Error(`Thiếu âm Hán-Việt cho Kanji ${entry.kanji}`);
  return { ...entry, hanViet };
});

export function getKanjiForLevel(level: JlptLevel): KanjiEntry[] {
  if (level === "N5") return N5_KANJI;
  if (level === "N4") return N4_KANJI_ENTRIES;
  return [];
}

export function getKanjiCountForLevel(level: JlptLevel): number {
  if (level === "N1") return 1232;
  if (level === "N2" || level === "N3") return 367;
  return getKanjiForLevel(level).length;
}

export async function loadHighLevelKanji(level: "N1" | "N2" | "N3"): Promise<KanjiEntry[]> {
  if (level === "N1") {
    const { N1_KANJI_ENTRIES } = await import("./kanjiN1");
    return N1_KANJI_ENTRIES;
  }

  if (level === "N2") {
    const { N2_KANJI_ENTRIES } = await import("./kanjiN2");
    return N2_KANJI_ENTRIES;
  }

  const { N3_KANJI_ENTRIES } = await import("./kanjiN3");
  return N3_KANJI_ENTRIES;
}
