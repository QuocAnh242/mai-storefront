# Bắt đầu từ đây — Hướng dẫn docs mai-shop-prj

Đọc file này trước. Các file khác trong `docs/` là chi tiết bổ sung. File này dành cho **người**; AI agent đọc [AGENTS.md](../AGENTS.md) (cùng nội dung, dạng quy tắc).

---

## Start Here: Docs nào trả lời câu hỏi nào

| Câu hỏi | File |
| :--- | :--- |
| Shop bán gì, khách là ai, copy tiếng Việt chuẩn? | [context/PRODUCT.md](./context/PRODUCT.md) |
| Giao diện phải trông thế nào? | [design/DESIGN.md](./design/DESIGN.md), [design/GOLDEN_REFERENCES.md](./design/GOLDEN_REFERENCES.md) |
| Code đặt ở đâu, được import theo chiều nào? | [ARCHITECTURE.md](./ARCHITECTURE.md) |
| Tại sao lại làm thế này (checkout bị tắt, không dùng DOMPurify...)? | [DECISIONS.md](./DECISIONS.md) |
| Cái gì xong rồi, cái gì còn nợ? | [PROGRESS.md](./PROGRESS.md) |
| Dùng Graphify thế nào? | [GRAPHIFY.md](./GRAPHIFY.md) |
| Cài MCP / máy mới? | [MCP_SETUP.md](./MCP_SETUP.md) |
| Quy tắc cứng cho AI agent? | [AGENTS.md](../AGENTS.md) |

Quy tắc vàng: **mỗi quy tắc chỉ nằm ở một file**. Nếu thấy hai file nói khác nhau, sửa một chỗ và để chỗ kia link tới.

---

## Start Here: Quy trình nạp context (tiết kiệm token)

Graphify là "mục lục" của cả codebase lẫn docs. Hỏi graph trước, mở file sau.

```bash
# 1. Graph cũ thì cập nhật (AST-only, ~1 giây, 0 token LLM)
npm run graph:update

# 2. Chỉ đọc đúng phần docs cần (không mở cả file)
graphify section "Architecture: Placement Table"
graphify section "ADR-001: Zalo-First Commerce, Online Checkout Fenced"

# 3. Tìm hiểu một symbol / file
graphify explain "ProductCatalogView"

# 4. Sửa X thì ảnh hưởng tới đâu?
graphify affected "getProductBySlug"

# 5. A gọi tới B qua đường nào?
graphify path "ProductCatalogView.tsx" "products.ts"
```

Chỉ đọc `graphify-out/GRAPH_REPORT.md` khi cần nhìn tổng thể kiến trúc.

---

## Start Here: Ba tình huống thường gặp

### Tình huống A — Mới vào project

1. File này.
2. [context/PRODUCT.md](./context/PRODUCT.md) — hiểu shop.
3. [ARCHITECTURE.md](./ARCHITECTURE.md) — hiểu cấu trúc.
4. [PROGRESS.md](./PROGRESS.md) — biết đang ở đâu.

### Tình huống B — Sắp code / sửa một tính năng

1. `graphify explain "<Component>"` và `graphify affected "<Component>"`.
2. Đọc ADR liên quan trong [DECISIONS.md](./DECISIONS.md) nếu đụng tới auth, checkout, query, sanitizer, migration.
3. Việc UI: theo `.agents/workflows/ui-feature.md`.
4. Code xong: `npm run harness:quick` -> sửa lỗi -> `npm run harness`.
5. Cập nhật [PROGRESS.md](./PROGRESS.md) nếu thêm/sửa route hoặc tính năng; thêm ADR nếu có quyết định mới.

### Tình huống C — Chỉ muốn biết còn bao nhiêu việc

Mở [PROGRESS.md](./PROGRESS.md), xem mục Known Issues and Debt và Planned.

---

## Start Here: Lệnh hay dùng

| Lệnh | Làm gì |
| :--- | :--- |
| `npm run dev` | Chạy local (http://localhost:3000, `/styleguide` chỉ có ở dev) |
| `npm run harness:quick` | Kiến trúc + design + docs + Vitest + TypeScript (nhanh) |
| `npm run harness` | Thêm knip, ESLint, Graphify (cycles), build production (trước khi commit) |
| `npm run check:docs` | Kiểm tra link và đường dẫn file trong docs còn đúng không |
| `npm run graph:update` | Cập nhật knowledge graph |
| `npm run ui:snap -- / /products` | Chụp màn hình mobile 375px + desktop 1280px vào `.ui-snaps/` |
| `npm run db:diff` / `npm run db:migrate` | Xem / đẩy migration Supabase |

---

## Start Here: Quy tắc giữ docs không bị lệch

1. **Code đổi -> docs đổi trong cùng commit.** Đổi tên hoặc xoá file mà docs còn nhắc tới thì `npm run check:docs` sẽ báo lỗi.
2. **Link tương đối**, không dùng đường dẫn tuyệt đối kiểu `/home/<user>/...` (máy khác sẽ hỏng).
3. **DECISIONS chỉ thêm, không xoá.** Đổi ý thì viết ADR mới, đánh dấu ADR cũ là `Superseded`.
4. **Heading phải là duy nhất** (ví dụ `Architecture: ...`, `ADR-007: ...`) để `graphify section` lấy đúng đoạn.
5. Docs kỹ thuật viết bằng tiếng Anh; chỉ file này viết tiếng Việt.
