# TH01 - Ứng dụng ghi chú đa màn hình

Ứng dụng ghi chú xây dựng bằng Expo (SDK 58) và React Navigation.

## Chức năng
- Xem danh sách ghi chú, tìm theo tiêu đề hoặc nội dung
- Thêm, xem chi tiết, sửa và xóa (có bước xác nhận) ghi chú
- Danh sách hiển thị 2 cột khi màn hình rộng từ 700 trở lên

## Yêu cầu
- Node.js bản LTS
- Điện thoại có Expo Go (hỗ trợ SDK 58), hoặc máy ảo Android/iOS
- Máy tính và điện thoại dùng chung mạng Wi-Fi

## Cài đặt và chạy
Mở terminal tại thư mục `th01-notes`:

```bash
npm install
npx expo install react react-native expo-status-bar react-native-screens react-native-safe-area-context @react-navigation/native@^7 @react-navigation/native-stack@^7 @react-navigation/elements@^2
npx expo start
```

- **Điện thoại:** quét mã QR (Android: quét trong Expo Go; iOS: dùng ứng dụng Camera).
- **Máy ảo:** nhấn `a` (Android) hoặc `i` (iOS, chỉ trên macOS).
- **Web (tùy chọn):** chạy `npx expo install react-dom react-native-web`, khởi động lại rồi nhấn `w`.

## Cấu trúc thư mục
```
th01-notes/
├── App.js                      # State ghi chú và điều hướng Stack
├── package.json
├── README.md
└── src/
    ├── screens/
    │   ├── NotesListScreen.js  # Danh sách và tìm kiếm
    │   ├── NoteDetailScreen.js # Chi tiết, sửa, xóa
    │   └── NoteFormScreen.js   # Biểu mẫu thêm và sửa
    └── components/
        └── NoteCard.js         # Thẻ ghi chú tái sử dụng
```

## Điều hướng
| Từ | Thao tác | Đến |
|---|---|---|
| Danh sách | Chọn một ghi chú | Chi tiết |
| Danh sách | Thêm ghi chú | Biểu mẫu (mới) |
| Chi tiết | Sửa ghi chú | Biểu mẫu (sửa) |
| Biểu mẫu | Lưu ghi chú | Màn hình trước |
| Chi tiết | Xác nhận xóa | Danh sách |

## Ảnh minh chứng
Đặt ảnh vào thư mục `screenshots/` với đúng tên bên dưới.

### Danh sách ghi chú
<img width="333" height="685" alt="image" src="https://github.com/user-attachments/assets/bed68491-d0ba-4843-8dc5-a474041a134b" />

### Thêm ghi chú
<img width="321" height="720" alt="image" src="https://github.com/user-attachments/assets/6c831313-e474-45e7-b213-5db1c4d42c8b" />

### Chi tiết ghi chú
<img width="340" height="698" alt="image" src="https://github.com/user-attachments/assets/048f2e6b-0919-42e8-8ee4-ace3b776f194" />

### Sửa ghi chú
<img width="334" height="445" alt="image" src="https://github.com/user-attachments/assets/18101871-5c8c-48bd-87fd-f1d6077562a2" />

### Xóa ghi chú
<img width="333" height="487" alt="image" src="https://github.com/user-attachments/assets/838c0a70-a390-4b05-a1cf-d0ec8b54d440" />

## Hạn chế
Ghi chú chỉ lưu trong bộ nhớ, sẽ mất khi tải lại ứng dụng.

## Lỗi thường gặp
- **Lỗi không tìm thấy module:** chạy lại hai lệnh cài đặt.
- **Giao diện chưa cập nhật:** chạy `npx expo start -c` để xóa cache.
- **Điện thoại không kết nối được:** chạy `npx expo start --tunnel`.
