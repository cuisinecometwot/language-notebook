# Sổ Tay Học Ngoại Ngữ

Một ứng dụng web đơn giản để học ngoại ngữ, được thiết kế như một quyển sổ tay. Bạn có thể lưu từ vựng hoặc ngữ pháp ngoại ngữ để xem lại.

## Tính Năng

### 🌍 Hỗ Trợ Nhiều Ngôn Ngữ
- **Tiếng Anh** 🇺🇸 (mặc định)
- **Tiếng Nhật** 🇯🇵
- **Tiếng Hàn** 🇰🇷
- **Tiếng Trung** 🇨🇳

### 📚 Quản Lý Nội Dung Học Tập
- **Từ vựng**: Thêm từ tiếng Việt và bản dịch
- **Ngữ pháp**: Tạo mẫu câu và cấu trúc ngữ pháp
- **Sắp xếp theo A-Z**: Tất cả nội dung được sắp xếp alphabet
- **Trộn lẫn**: Từ vựng và ngữ pháp hiển thị cùng nhau
- **Phân biệt bằng màu**: Border xanh dương cho từ vựng, xanh lá cho ngữ pháp

### 🔍 Tính Năng Tìm Kiếm
- Tìm kiếm từ vựng và ngữ pháp theo từ khóa
- Tìm kiếm trong tên, bản dịch, mẫu câu, và câu ví dụ
- Kết quả hiển thị ngay lập tức khi gõ

### 📱 Giao Diện Hiện Đại
- **Layout dạng sổ tay** với trang trái và phải
- **Background trong suốt** (10% opacity) cho items
- Thiết kế modern và responsive
- Mô phỏng quyển sổ tay thực tế
- Hoạt ảnh mượt mà
- Tương thích với mọi thiết bị

### 💾 Sao Lưu Dữ Liệu
- Xuất dữ liệu ra file JSON
- Nhập dữ liệu từ file JSON
- Dữ liệu được lưu trữ trên trình duyệt (localStorage)
- Nút import/export tích hợp trong navigation

## Cách Sử Dụng

### 1. Khởi Động
1. Mở file `index.html` trong trình duyệt web
2. Ứng dụng sẽ tự động tải dữ liệu đã lưu (nếu có)
3. Nhấn vào bìa sổ để mở notebook

### 2. Chuyển Đổi Ngôn Ngữ
- Nhấn vào các nút cờ ở góc trên bên phải
- Ngôn ngữ hiện tại sẽ được đánh dấu màu xanh
- Khi chuyển ngôn ngữ, các từ vựng/ngữ pháp chưa có bản dịch sẽ hiển thị "Chưa có"

### 3. Tìm Kiếm
- Sử dụng thanh tìm kiếm ở mỗi trang
- Gõ từ khóa để tìm kiếm nhanh
- Tìm kiếm hoạt động với tên, bản dịch, mẫu câu, và câu ví dụ

### 4. Thêm Từ Vựng
1. Nhấn nút "Thêm Từ Vựng" ở bất kỳ trang nào
2. Điền thông tin:
   - **Từ tiếng Việt**: Từ cần học
   - **Dịch sang [ngôn ngữ]**: Bản dịch của từ
   - **Câu mẫu**: Định dạng "Ngoại ngữ - Tiếng Việt" (tùy chọn)
3. Nhấn "Lưu"

### 5. Thêm Ngữ Pháp
1. Nhấn nút "Thêm Ngữ Pháp" ở bất kỳ trang nào
2. Điền thông tin:
   - **Tiêu đề ngữ pháp**: Tên hoặc mô tả ngắn
   - **Mẫu câu [ngôn ngữ]**: Cấu trúc ngữ pháp
   - **Các câu mẫu**: Định dạng "Ngoại ngữ - Tiếng Việt", mỗi câu một dòng (tùy chọn)
3. Nhấn "Lưu"

### 6. Chỉnh Sửa và Xóa
- **Chỉnh sửa**: Nhấn nút ✏️ bên cạnh item cần sửa
- **Xóa**: Nhấn nút 🗑️ bên cạnh item cần xóa
- Xác nhận xóa trong hộp thoại

### 7. Điều Hướng Trang
- Sử dụng nút mũi tên trái/phải để chuyển trang
- Nội dung được chia đều giữa trang trái và phải
- Mỗi trang hiển thị tối đa 4 items

### 8. Sao Lưu Dữ Liệu
- **Xuất dữ liệu**: Nhấn nút 📥 (download) trong navigation
- **Nhập dữ liệu**: Nhấn nút 📤 (upload) trong navigation và chọn file JSON

## Phân Biệt Loại Nội Dung

- **🔵 Từ vựng**: Có border-left màu xanh dương
- **🟢 Ngữ pháp**: Có border-left màu xanh lá
- **📖 Hiển thị**: Tất cả nội dung được sắp xếp theo thứ tự A-Z

## Cấu Trúc Dữ Liệu

### Từ Vựng
```json
{
  "id": 1234567890,
  "vietnamese": "Xin chào",
  "translations": {
    "en": "Hello",
    "ja": "こんにちは",
    "ko": "안녕하세요",
    "zh": "你好"
  },
  "examples": {
    "en": "Hello, how are you? - Xin chào, bạn khỏe không?",
    "ja": "こんにちは、お元気ですか？ - Xin chào, bạn khỏe không?",
    "ko": "안녕하세요, 어떻게 지내세요? - Xin chào, bạn khỏe không?",
    "zh": "你好，你好吗？ - Xin chào, bạn khỏe không?"
  },
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Ngữ Pháp
```json
{
  "id": 1234567890,
  "title": "Thì hiện tại đơn",
  "patterns": {
    "en": "Subject + Verb (s/es) + Object",
    "ja": "主語 + 動詞 + 目的語",
    "ko": "주어 + 동사 + 목적어",
    "zh": "主语 + 动词 + 宾语"
  },
  "examples": {
    "en": [
      "I go to school every day. - Tôi đi học mỗi ngày.",
      "She works in a hospital. - Cô ấy làm việc ở bệnh viện."
    ],
    "ja": [
      "私は毎日学校に行きます。 - Tôi đi học mỗi ngày.",
      "彼女は病院で働いています。 - Cô ấy làm việc ở bệnh viện."
    ]
  },
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## Lưu Ý Kỹ Thuật

- **Lưu trữ**: Dữ liệu được lưu trong localStorage của trình duyệt
- **Tương thích**: Hoạt động trên tất cả trình duyệt hiện đại
- **Responsive**: Tối ưu cho desktop, tablet và mobile
- **Không cần server**: Chạy hoàn toàn trên client-side

## Tùy Chỉnh

### Thêm Ngôn Ngữ Mới
1. Mở file `script.js`
2. Thêm ngôn ngữ vào object `LANGUAGES`:
```javascript
const LANGUAGES = {
    en: { name: 'tiếng Anh', flag: '🇺🇸' },
    ja: { name: 'tiếng Nhật', flag: '🇯🇵' },
    // Thêm ngôn ngữ mới ở đây
    fr: { name: 'tiếng Pháp', flag: '🇫🇷' }
};
```
3. Thêm nút cờ tương ứng trong `index.html`

### Tùy Chỉnh Giao Diện
- Chỉnh sửa file `styles.css` để thay đổi màu sắc, font chữ, layout
- Điều chỉnh opacity của background items
- Thay đổi màu border-left cho từ vựng và ngữ pháp

## Hỗ Trợ

Nếu gặp vấn đề hoặc có góp ý, vui lòng:
1. Kiểm tra console của trình duyệt để xem lỗi
2. Đảm bảo trình duyệt hỗ trợ localStorage
3. Thử xóa cache và reload trang

## Phiên Bản

- **Version**: 1.0
- **Ngày cập nhật**: 2025
- **Tác giả**: Bé Đức

---

**Lưu ý**: Đây là ứng dụng học tập cá nhân, dữ liệu được lưu trữ cục bộ trên thiết bị của bạn. Hãy nhớ sao lưu dữ liệu thường xuyên.
