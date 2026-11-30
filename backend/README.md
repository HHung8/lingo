# Lingo backend

Spring Boot 3.3 · Java 21 · PostgreSQL 16 · Flyway · JWT.
Truy cập dữ liệu bằng `JdbcClient` (SQL rõ ràng, không dùng ORM).

## Chạy

```bash
docker compose up -d          # PostgreSQL
mvn spring-boot:run           # http://localhost:8080
```

Flyway tạo schema (`V1__schema.sql`), nạp dữ liệu mẫu (`V2__seed.sql`), bổ sung nội dung bài học (`V3__lesson_content.sql`), bảng từ vựng (`V4__n5_vocabulary.sql`), các cấp JLPT cho từ vựng (`V5__vocabulary_jlpt_levels.sql`), Kanji (`V6__kanji_jlpt_levels.sql`), nội dung N5 (`V7__n5_learning_sections.sql`), ID UUID cho nội dung JLPT (`V8__jlpt_content_public_ids.sql`) và chuyển toàn bộ khóa chính/khóa ngoại sang UUID (`V9__uuid_primary_keys.sql`). Migration V9 giữ nguyên dữ liệu và liên kết; tài khoản cần đăng nhập lại vì JWT cũ chứa ID người dùng cũ.
Biến môi trường: `DB_URL`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET` (>= 32 ký tự),
`CORS_ORIGINS` (các origin chính xác, phân tách bằng dấu phẩy) và
`CORS_ORIGIN_PATTERNS` (mặc định cho phép preview deployment của dự án Vercel `lingoo-learn`).

## API

| Method | Đường dẫn | Đăng nhập | Ghi chú |
|---|---|---|---|
| POST | `/api/auth/register` | không | `{email, password, displayName}` -> `{token,...}` |
| POST | `/api/auth/login` | không | `{email, password}` -> `{token,...}` |
| GET | `/api/{lang}/units` | tùy chọn | `Unit[]`, có token thì theo tiến độ riêng |
| GET | `/api/{lang}/cards` | không | `Card[]`; riêng tiếng Nhật có thể lọc bằng `?level=N5` |
| GET | `/api/{lang}/lessons` | không | `[{id,title,unit,content}]` |
| GET | `/api/ja/vocabulary?level=N5` | không | Từ vựng theo cấp độ và bài tùy chọn, ví dụ `&lesson=1` |
| GET | `/api/ja/jlpt/lessons?level=N5&category=grammar` | không | Danh sách nội dung N5 (`grammar`, `reading`, `listening`, `exercises`) |
| GET | `/api/ja/jlpt/lessons/{id}` | không | Chi tiết bài N5 theo UUID; bài nghe có thể kèm `audioUrl` |
| GET | `/api/{lang}/quiz?lesson=` | không | `Question[]` |
| POST | `/api/me/languages/{lang}` | có | ghi danh một ngôn ngữ |
| GET | `/api/me/summary?lang=` | có | chuỗi ngày, phút hôm nay, mục tiêu |
| POST | `/api/me/study` | có | `{lang, minutes}` |
| POST | `/api/quiz/attempts` | có | `{lessonId, score, total}` |
| POST | `/api/cards/{id}/review` | có | `{known}`, cập nhật lịch ôn SRS |

`{lang}` là `ja` hoặc `en`. Các ID chính trong API được trả về dưới dạng UUID. Thêm ngôn ngữ mới: thêm một dòng vào `languages` và dữ liệu tương ứng bằng migration mới (ví dụ `V10__add_zh.sql`).

Tài khoản có role `ADMIN` quản lý nội dung qua `GET /api/admin/units?lang=ja`,
`GET /api/admin/lessons?lang=ja`, `POST /api/admin/lessons` và
`PUT /api/admin/lessons/{id}`. Các API này yêu cầu Bearer token của quản trị viên.
Từ vựng JLPT N5–N1 được quản lý qua `GET /api/admin/vocabulary?level=N5`,
`POST /api/admin/vocabulary`, `PUT /api/admin/vocabulary/{id}` và
`DELETE /api/admin/vocabulary/{id}` (đều yêu cầu role `ADMIN`). Nội dung được
phân loại bằng `level` (`N1`–`N5`) và `lessonNumber` do quản trị viên tự chọn.
Nội dung ngữ pháp, bài đọc, bài nghe và bài tập JLPT N5 được quản lý qua
`GET /api/admin/jlpt-content?category=grammar`, `POST /api/admin/jlpt-content`,
`PUT /api/admin/jlpt-content/{id}` và `DELETE /api/admin/jlpt-content/{id}`.
Các thao tác này yêu cầu role `ADMIN`; `category` nhận `grammar`, `reading`,
`listening` hoặc `exercises`. Chỉ bài nghe nhận URL audio HTTP(S). ID trả về trong
API là UUID ngẫu nhiên; số bài học tuần tự vẫn được giữ riêng trong `lessonNumber`.

## Cấu trúc

```
src/main/java/com/lingo/
  config/   SecurityConfig, JwtService, JwtAuthFilter
  repo/     ContentRepository, UserRepository, ProgressRepository, JlptContentRepository
  controller/ AuthController, ContentController, ProgressController, JlptContentController
  dto/        Dto (kiểu dữ liệu vào/ra của API)
  exception/  ApiExceptionHandler
src/main/resources/db/migration/   V1__schema.sql ... V9__uuid_primary_keys.sql
```
