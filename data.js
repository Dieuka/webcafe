/* ============================================================
   FILE NỘI DUNG QUÁN  —  CHỈ CẦN SỬA FILE NÀY
   ------------------------------------------------------------
   Đây là file DUY NHẤT bạn cần chỉnh khi muốn:
     - Đổi tên quán, số điện thoại, Zalo, địa chỉ, giờ mở cửa
     - Thêm / bớt / sửa món và giá trong menu
     - Thêm ảnh cho từng món
   Cách sửa: tìm dòng cần đổi, sửa phần chữ nằm GIỮA hai dấu ' ... '
   Nhớ giữ nguyên dấu phẩy , ở cuối mỗi dòng.
   ============================================================ */

const QUAN = {

  // --- THÔNG TIN CHUNG ---
  ten: 'Vân Anh',
  slogan: 'Coffee & Tea',

  // Số điện thoại: nhập số thật, không có khoảng trắng. VD: '0912345678'
  soDienThoai: '0912345678',

  // Số Zalo (thường trùng số điện thoại)
  zalo: '0912345678',

  // Địa chỉ hiển thị trên trang
  diaChi: '123 Đường Lê Lợi, Phường 5, Quận Gò Vấp, TP.HCM',

  // Giờ mở cửa
  gioMoCua: '7:00 – 22:00 (Thứ 2 đến Chủ Nhật)',

  // Link Google Maps: mở Google Maps -> tìm địa chỉ -> nút "Chia sẻ" -> copy link.
  // Nếu chưa có thì để nguyên, nút bản đồ sẽ tự động ẩn.
  banDo: '',

  // --- MENU ---
  // Menu chia theo NHÓM. Mỗi nhóm có: tên nhóm (nhom) + danh sách món (mon).
  // Mỗi món có: tên (ten) + giá (gia) + ảnh (anh).
  //   - Ảnh: bỏ file ảnh vào thư mục "images" rồi ghi tên. VD: 'images/cafe-sua.jpg'
  //     Để trống '' thì món đó hiện biểu tượng ly nước mặc định.
  // Muốn thêm món: copy một dòng { ten: '...', gia: '...', anh: '' }, rồi sửa lại.
  // Muốn thêm nhóm: copy nguyên một khối { nhom: '...', mon: [ ... ] }.
  menu: [
    {
      nhom: 'CAFE',
      mon: [
        { ten: 'Cafe Đen Đá', gia: '12k', anh: '' },
        { ten: 'Cafe Sữa', gia: '15k', anh: 'images/img-20260721-140112-1.jpg' },
        { ten: 'Bạc Xỉu', gia: '17k', anh: 'images/img-20260721-140200-1.jpg' },
        { ten: 'Cafe Sữa Dừa', gia: '18k', anh: '' },
        { ten: 'Cafe Sữa Gấu', gia: '20k', anh: '' }
      ]
    },
    {
      nhom: 'TRÀ',
      mon: [
        { ten: 'Trà Tắc', gia: '10k', anh: '' },
        { ten: 'Trà Tắc Thái Xanh', gia: '10k', anh: '' },
        { ten: 'Trà Đào', gia: '15-20k', anh: 'images/img-20260721-140202-1.jpg' },
        { ten: 'Trà Dâu Tằm', gia: '20k', anh: '' },
        { ten: 'Trà Dâu', gia: '25k', anh: '' },
        { ten: 'Trà Atiso Đỏ', gia: '25k', anh: '' }
      ]
    },
    {
      nhom: 'SỮA CHUA',
      mon: [
        { ten: 'Sữa Chua Đào', gia: '25k', anh: 'images/img-20260721-140206-1.jpg' },
        { ten: 'Sữa Chua Việt Quất', gia: '25k', anh: '' },
        { ten: 'Sữa Chua Dâu Tằm', gia: '25k', anh: '' }
      ]
    },
    {
      nhom: 'NƯỚC ÉP',
      mon: [
        { ten: 'Nước Ép Dưa Hấu', gia: '15k', anh: 'images/img-20260721-140204-1.jpg' },
        { ten: 'Nước Ép Thơm', gia: '20k', anh: '' },
        { ten: 'Nước Ép Ổi', gia: '20k', anh: '' },
        { ten: 'Nước Ép Bưởi', gia: '20-25k', anh: '' },
        { ten: 'Nước Ép Lựu', gia: '20-30k', anh: '' }
      ]
    },
    {
      nhom: 'LATTE / SỮA GẤU',
      mon: [
        { ten: 'Matcha Latte', gia: '22k', anh: '' },
        { ten: 'Matcha Sữa Gấu', gia: '22k', anh: '' },
        { ten: 'Khoai Môn Latte', gia: '22k', anh: '' },
        { ten: 'Khoai Môn Sữa Gấu', gia: '22k', anh: '' },
        { ten: 'Socola Latte', gia: '22k', anh: '' },
        { ten: 'Socola Sữa Gấu', gia: '22k', anh: '' }
      ]
    },
    {
      nhom: 'GIẢI KHÁT / ĂN VẶT',
      mon: [
        { ten: 'Nước Mía', gia: '10k', anh: '' },
        { ten: 'Rau Má', gia: '12k', anh: '' },
        { ten: 'Cam Vắt', gia: '15k', anh: '' },
        { ten: 'Chanh Dây', gia: '15k', anh: '' },
        { ten: 'Đá Me', gia: '15k', anh: '' },
        { ten: 'Dừa Tắc', gia: '20k', anh: '' },
        { ten: 'Milo Dầm', gia: '10-25k', anh: '' },
        { ten: 'Nước Suối', gia: '8k', anh: '' },
        { ten: 'Nước Ngọt Các Loại', gia: '', anh: '' },
        { ten: 'Bánh Tráng Trộn', gia: '10k', anh: '' }
      ]
    },
    {
      nhom: 'TOPPING',
      mon: [
        { ten: 'Trân Châu Trắng / Đen', gia: '5k', anh: '' },
        { ten: 'Bánh Flan (Hủ Nhỏ)', gia: '5k', anh: '' },
        { ten: 'Bánh Flan (Hủ Lớn)', gia: '10k', anh: '' }
      ]
    }
  ]

};
