import type { JlptContentLesson } from "../../../../types";

const lesson: JlptContentLesson = {
  id: "11",
  level: "N5",
  category: "grammar",
  lessonNumber: 11,
  title: "Giải thích ngữ pháp bài 11",
  audioUrl: "",
  exerciseSet: { sections: [] },
  content: `Bài 11 giới thiệu lượng từ, cách đếm người và đồ vật, cách hỏi số lượng và thời gian.

1. N が 数量 あります／います – Có bao nhiêu đồ vật, người hoặc động vật
Ngữ pháp 1 Dùng あります để đếm đồ vật, cây cối, sự vật; dùng います để đếm người và động vật
Cấu trúc: N + が + số lượng + あります／います
Ví dụ:
りんごが3つあります。\tCó 3 quả táo.
本が5冊あります。\tCó 5 quyển sách.
学生が10人います。\tCó 10 học sinh.
猫が2匹います。\tCó 2 con mèo.
Lưu ý: Trong mẫu này, số lượng thường đứng sau が và trước あります／います.

2. N を 数量 Vます – Làm hành động với bao nhiêu đối tượng
Ngữ pháp 2 Lượng từ đứng sau tân ngữ
Cấu trúc: N + を + số lượng + Vます
Ví dụ:
りんごを3つ買いました。\tTôi đã mua 3 quả táo.
本を5冊読みました。\tTôi đã đọc 5 quyển sách.
卵を6個買いました。\tTôi đã mua 6 quả trứng.
ビールを2本飲みました。\tTôi đã uống 2 chai bia.
Lưu ý: Trong một số cách diễn đạt có thể bỏ を khi lượng từ đứng sau danh từ; ở trình độ bài 11 nên ưu tiên học cấu trúc đầy đủ.

3. 数量 だけ – Chỉ có, chỉ
Ngữ pháp 3 だけ giới hạn số lượng
Cấu trúc: số lượng + だけ
Ví dụ:
りんごを3つだけ買いました。\tTôi chỉ mua 3 quả táo.
本を2冊だけ読みました。\tTôi chỉ đọc 2 quyển sách.
100円だけあります。\tTôi chỉ có 100 yên.

4. N に 数量 – Số lần trên mỗi đơn vị
Ngữ pháp 4 に nêu số lượng trên một đơn vị
Cấu trúc: đơn vị + に + số lượng
Ví dụ:
1週間に3回日本語を勉強します。\tTôi học tiếng Nhật 3 lần một tuần.
1日に2回薬を飲みます。\tTôi uống thuốc 2 lần một ngày.
1か月に2回映画を見ます。\tTôi xem phim 2 lần một tháng.

5. Địa điểm に N が lượng từ あります／いますか – Hỏi có bao nhiêu
Ngữ pháp 5 Hỏi số lượng người hoặc vật ở một địa điểm
Cấu trúc: địa điểm + に + N + が + từ hỏi số lượng + あります／いますか
Ví dụ:
教室に学生が何人いますか。\tTrong lớp có bao nhiêu học sinh?
机の上に本が何冊ありますか。\tTrên bàn có bao nhiêu quyển sách?
りんごはいくつありますか。\tCó bao nhiêu quả táo?
Lưu ý: 何人 dùng với người, 何冊 dùng với sách, いくつ dùng để hỏi số lượng chung.

6. いくつ – Đếm đồ vật theo cách đếm chung
Ngữ pháp 6 いくつ hỏi số lượng đồ vật khi không dùng lượng từ chuyên biệt
Bảng đếm:
1\t一つ\tひとつ
2\t二つ\tふたつ
3\t三つ\tみっつ
4\t四つ\tよっつ
5\t五つ\tいつつ
6\t六つ\tむっつ
7\t七つ\tななつ
8\t八つ\tやっつ
9\t九つ\tここのつ
10\t十\tとお
Ví dụ:
りんごはいくつありますか。\tCó bao nhiêu quả táo?
りんごが3つあります。\tCó 3 quả táo.

7. 何人（なんにん）– Đếm người
Ngữ pháp 7 何人 hỏi số người
Bảng đếm:
1 người\t一人\tひとり
2 người\t二人\tふたり
3 người\t三人\tさんにん
4 người\t四人\tよにん
5 người\t五人\tごにん
6 người\t六人\tろくにん
7 người\t七人\tななにん／しちにん
8 người\t八人\tはちにん
9 người\t九人\tきゅうにん
10 người\t十人\tじゅうにん
Ví dụ:
家族は何人ですか。\tGia đình bạn có mấy người?
家族は4人です。\tGia đình tôi có 4 người.
Đặc biệt cần nhớ:
一人（ひとり）\tMột người.
二人（ふたり）\tHai người.
四人（よにん）\tBốn người.

8. 何枚（なんまい）– Đếm vật mỏng, phẳng
Ngữ pháp 8 枚 dùng để đếm giấy, vé, áo, đĩa, ảnh...
Bảng đếm:
1\t1枚\tいちまい
2\t2枚\tにまい
3\t3枚\tさんまい
4\t4枚\tよんまい
5\t5枚\tごまい
6\t6枚\tろくまい
7\t7枚\tななまい
8\t8枚\tはちまい
9\t9枚\tきゅうまい
10\t10枚\tじゅうまい
Ví dụ:
切手を5枚買いました。\tTôi đã mua 5 con tem.
写真が3枚あります。\tCó 3 bức ảnh.

9. 何台（なんだい）– Đếm máy móc, phương tiện
Ngữ pháp 9 台 dùng để đếm xe cộ và máy móc
Bảng đếm:
1\t1台\tいちだい
2\t2台\tにだい
3\t3台\tさんだい
4\t4台\tよんだい
5\t5台\tごだい
6\t6台\tろくだい
7\t7台\tななだい
8\t8台\tはちだい
9\t9台\tきゅうだい
10\t10台\tじゅうだい
Ví dụ:
車が2台あります。\tCó 2 chiếc ô tô.
パソコンを3台買いました。\tTôi đã mua 3 chiếc máy tính.

10. 何冊（なんさつ）– Đếm sách, quyển
Ngữ pháp 10 冊 dùng để đếm sách và những vật đóng thành quyển
Bảng đếm:
1\t1冊\tいっさつ
2\t2冊\tにさつ
3\t3冊\tさんさつ
4\t4冊\tよんさつ
5\t5冊\tごさつ
6\t6冊\tろくさつ
7\t7冊\tななさつ
8\t8冊\tはっさつ
9\t9冊\tきゅうさつ
10\t10冊\tじゅっさつ／じっさつ
Ví dụ:
本を3冊買いました。\tTôi đã mua 3 quyển sách.
漫画が10冊あります。\tCó 10 quyển truyện tranh.

11. 何回（なんかい）– Đếm số lần
Ngữ pháp 11 回 dùng để đếm số lần
Bảng đếm:
1\t1回\tいっかい
2\t2回\tにかい
3\t3回\tさんかい
4\t4回\tよんかい
5\t5回\tごかい
6\t6回\tろっかい
7\t7回\tななかい
8\t8回\tはっかい
9\t9回\tきゅうかい
10\t10回\tじゅっかい／じっかい
Ví dụ:
1週間に3回運動します。\tTôi tập thể dục 3 lần một tuần.
日本へ2回行きました。\tTôi đã đi Nhật 2 lần.

12. Khoảng thời gian + Vます – Thực hiện hành động trong bao lâu
Ngữ pháp 12 Nêu khoảng thời gian thực hiện hành động
Cấu trúc: khoảng thời gian + Vます
Ví dụ:
1時間勉強します。\tHọc 1 tiếng.
2時間働きます。\tLàm việc 2 tiếng.
3日休みます。\tNghỉ 3 ngày.
1週間日本にいます。\tỞ Nhật 1 tuần.

13. どのくらい – Bao lâu, khoảng bao nhiêu?
Ngữ pháp 13 Hỏi khoảng thời gian hoặc mức độ, số lượng
Ví dụ:
どのくらい日本語を勉強しましたか。\tBạn đã học tiếng Nhật bao lâu rồi?
2年勉強しました。\tTôi đã học 2 năm.
毎日どのくらい勉強しますか。\tMỗi ngày bạn học khoảng bao lâu?
2時間勉強します。\tTôi học 2 tiếng.

14. ～ぐらい／～くらい – Khoảng
Ngữ pháp 14 Diễn tả số lượng hoặc khoảng thời gian ước chừng
Cấu trúc: số lượng／thời gian + ぐらい
Ví dụ:
1時間ぐらい勉強します。\tTôi học khoảng 1 tiếng.
3日ぐらい休みます。\tTôi nghỉ khoảng 3 ngày.
100人ぐらいいます。\tCó khoảng 100 người.

15. ～から～まで – Từ ... đến ...
Ngữ pháp 15 Nêu thời điểm bắt đầu và kết thúc
Cấu trúc: thời điểm bắt đầu + から + thời điểm kết thúc + まで
Ví dụ:
9時から5時まで働きます。\tTôi làm việc từ 9 giờ đến 5 giờ.
月曜日から金曜日まで働きます。\tTôi làm việc từ thứ Hai đến thứ Sáu.
4月から6月まで日本語を勉強します。\tTôi học tiếng Nhật từ tháng 4 đến tháng 6.

16. どのくらい + Vますか – Bao lâu, bao nhiêu?
Ngữ pháp 16 Hỏi thời lượng của một hoạt động
Ví dụ hội thoại:
A: 日本語をどのくらい勉強しましたか。\tBạn đã học tiếng Nhật bao lâu?
B: 1年ぐらい勉強しました。\tTôi đã học khoảng 1 năm.

17. 何人ですか – Bao nhiêu người?
Ngữ pháp 17 Hỏi số người trong một nhóm
Ví dụ hội thoại:
A: 家族は何人ですか。\tGia đình bạn có bao nhiêu người?
B: 5人です。\tCó 5 người.

18. 何個ですか – Bao nhiêu cái?
Ngữ pháp 18 個 dùng để hỏi số lượng vật thể riêng lẻ
Ví dụ hội thoại:
A: 卵はいくつありますか。\tCó bao nhiêu quả trứng?
B: 6個あります。\tCó 6 quả.
Lưu ý: いくつ là cách hỏi số lượng chung; 何個 là cách hỏi dùng lượng từ 個.

19. Lượng từ quan trọng trong bài 11
つ\tひとつ、ふたつ...\tĐồ vật nói chung
人\tにん\tNgười
枚\tまい\tVật mỏng, phẳng
台\tだい\tMáy móc, phương tiện
冊\tさつ\tSách, quyển
回\tかい\tSố lần
個\tこ\tĐồ vật nhỏ, vật thể riêng lẻ
本\tほん\tVật dài, hình trụ
匹\tひき\tĐộng vật nhỏ
杯\tはい\tCốc, chén, ly
足\tそく\tĐôi giày, tất
軒\tけん\tNhà, cửa hàng
着\tちゃく\tQuần áo
Lưu ý: Trong phạm vi bài 11, ưu tiên học つ、人、台、枚、回、冊 và các đơn vị thời gian. Những lượng từ còn lại có thể học thêm.

20. Những điểm cần ghi nhớ
いくつ\tHỏi số lượng chung
何人\tHỏi số người
何枚\tHỏi số vật mỏng, phẳng
何台\tHỏi số máy móc, xe
何冊\tHỏi số quyển sách
何回\tHỏi số lần
どのくらい\tHỏi khoảng thời gian hoặc mức độ
ぐらい\tKhoảng
だけ\tChỉ
に\tSố lần trên một đơn vị thời gian.`,
};

export default lesson;
