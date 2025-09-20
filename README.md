# Trò Chơi Sửa Lỗi Chính Tả - Thuật Ngữ GenZ

Trò chơi giúp người chơi luyện chính tả, sửa lỗi viết tắt và thuật ngữ GenZ để sử dụng ngôn ngữ chuẩn mực hơn.

## Tính Năng

- Nhiều cấp độ khó khác nhau từ lỗi chính tả đơn giản đến ngôn ngữ hỗn hợp phức tạp
- Hệ thống điểm, xu và cấp bậc
- Gợi ý khi gặp khó khăn
- Bảng xếp hạng người chơi
- Chế độ chơi có giới hạn thời gian

## Cách Cài Đặt

### Yêu Cầu

- Node.js (v14 trở lên)
- Python (v3.6 trở lên)
- Flask (cho Python backend)

### Cài Đặt Thư Viện

1. Cài đặt thư viện cho Node.js:

```bash
cd server
npm install
```

2. Cài đặt thư viện cho Python:

```bash
pip install flask
```

## Cách Chạy

### Chạy Server Node.js

```bash
cd server
npm start
```

Server sẽ chạy tại địa chỉ: http://localhost:3000

### Chạy Server Python

```bash
cd server
python app.py
```

Server Python sẽ chạy tại địa chỉ: http://localhost:5000

### Mở Trò Chơi

Sau khi khởi động server, mở file `index.html` trong trình duyệt hoặc truy cập http://localhost:3000 để bắt đầu chơi.

## Cách Chơi

1. Đọc đoạn văn bản có lỗi chính tả hoặc thuật ngữ GenZ
2. Sửa lại bằng cách:
   - Chọn đáp án đúng từ các lựa chọn (nếu có)
   - Hoặc nhập câu đúng vào ô nhập liệu
3. Nhấn "Gửi" để kiểm tra đáp án
4. Nếu đúng, bạn sẽ được cộng điểm và xu
5. Nếu sai, bạn sẽ mất năng lượng (tim)
6. Sử dụng xu để mua gợi ý khi cần thiết

## Cấu Trúc Dự Án

```
web sửa lỗi chính ta-thuật ngữ genz/
├── css/
│   └── style.css
├── images/
│   └── avatar-default.svg
├── js/
│   ├── data.js
│   └── game.js
├── server/
│   ├── app.py (Python backend)
│   ├── server.js (Node.js backend)
│   ├── package.json
│   └── data/
│       ├── leaderboard.json
│       └── users.json
└── index.html
```

## Tùy Chỉnh

- Thêm câu hỏi mới: Chỉnh sửa file `js/data.js`
- Thay đổi giao diện: Chỉnh sửa file `css/style.css`
- Thay đổi logic trò chơi: Chỉnh sửa file `js/game.js`