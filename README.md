# Tab Link Grabber

Tab Link Grabber là một tiện ích mở rộng (Chrome Extension) đơn giản nhưng hữu ích, giúp bạn nhanh chóng trích xuất URL của tất cả các tab đang mở trên cửa sổ Chrome hiện tại.

## 🚀 Tính năng

- **Lấy danh sách link tức thì**: Tự động lấy tất cả đường dẫn (URL) từ các tab đang mở trong cửa sổ hiện tại ngay khi mở popup.
- **Sắp xếp theo thứ tự**: Các link được trích xuất và hiển thị theo đúng thứ tự tab từ trái qua phải.
- **Sao chép nhanh chóng (Copy to Clipboard)**: Tính năng sao chép toàn bộ danh sách URL chỉ với một cú click chuột thông qua nút "Copy tất cả".
- **Giao diện trực quan**: Danh sách link được hiển thị rõ ràng trong một vùng văn bản (textarea), dễ dàng xem trước và kiểm tra lại.
- **Hỗ trợ Fallback an toàn**: Đảm bảo sao chép thành công kể cả trên các phiên bản trình duyệt cũ nhờ cơ chế fallback thông minh (sử dụng `document.execCommand` nếu Clipboard API bị lỗi).

## 📂 Cấu trúc thư mục

```
grablink/
│
├── manifest.json       # Tệp cấu hình chính của Chrome Extension
├── popup.html          # Giao diện của popup khi click vào biểu tượng tiện ích
├── popup.css           # File định dạng giao diện (stylesheet)
├── popup.js            # Chứa logic xử lý: lấy danh sách URL và chức năng copy
├── README.md           # Tài liệu hướng dẫn sử dụng
└── .gitignore          # File thiết lập các tệp và thư mục bị bỏ qua bởi Git
```

## 🛠️ Hướng dẫn cài đặt

Vì đây là tiện ích chưa được publish lên Chrome Web Store, bạn có thể cài đặt thủ công (Load unpacked) theo các bước sau:

1. **Tải mã nguồn**: Clone repository này về máy hoặc tải xuống dưới dạng file ZIP và giải nén.
2. Mở trình duyệt Google Chrome (hoặc các trình duyệt lõi Chromium như Edge, Brave, Cốc Cốc).
3. Truy cập vào trang quản lý tiện ích bằng cách nhập đường dẫn sau vào thanh địa chỉ:
   ```text
   chrome://extensions/
   ```
4. Bật chế độ **Developer mode** (Chế độ dành cho nhà phát triển) ở góc trên bên phải màn hình.
5. Click vào nút **Load unpacked** (Tải tiện ích đã giải nén) ở góc trên bên trái.
6. Chọn thư mục `grablink` chứa mã nguồn của dự án.
7. Tiện ích **Tab Link Grabber** sẽ xuất hiện trong danh sách extension của bạn. Bạn có thể ghim (pin) nó lên thanh công cụ để dễ dàng sử dụng.

## 💡 Hướng dẫn sử dụng

1. Mở một số trang web trên nhiều tab khác nhau trong cùng một cửa sổ Chrome.
2. Click vào biểu tượng của **Tab Link Grabber** trên thanh công cụ của trình duyệt.
3. Một popup sẽ xuất hiện, hiển thị danh sách tất cả các URL của các tab đang mở.
4. Nhấn nút **Copy tất cả** để sao chép toàn bộ danh sách URL đó vào clipboard (bộ nhớ tạm).
5. Dán (Paste) danh sách vừa copy vào bất cứ đâu bạn muốn (Notepad, Excel, Word, trình quản lý download, v.v.).

## 🔒 Về bảo mật

Dự án này đi kèm với một file `.gitignore` được cấu hình sẵn để tránh việc vô tình commit các file nhạy cảm như `.env`, các file `.pem` (private keys do Chrome tạo khi pack extension) hay các cấu hình của IDE.
Tiện ích này cũng chỉ yêu cầu quyền `tabs` để có thể đọc được URL của các tab đang mở trên trình duyệt, không thu thập, lưu trữ hay gửi bất kỳ dữ liệu cá nhân nào ra bên ngoài (hoàn toàn hoạt động ở phía client).

## 📄 Giấy phép (License)

Dự án được phân phối dưới dạng mã nguồn mở. Bạn có thể tự do tùy chỉnh, cải tiến và sử dụng cho mục đích cá nhân.
