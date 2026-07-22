/* ============================================================
   main.js  —  BẠN KHÔNG CẦN SỬA FILE NÀY
   ------------------------------------------------------------
   File này lấy dữ liệu từ data.js rồi tự đổ vào trang.
   Muốn đổi nội dung, hãy mở file data.js.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // Lấy dữ liệu từ data.js (biến QUAN)
  var d = QUAN;

  // Tạo link gọi điện và link Zalo từ số điện thoại
  var linkGoi = 'tel:' + d.soDienThoai;
  var linkZalo = 'https://zalo.me/' + d.zalo;

  // ---- TÊN QUÁN / SLOGAN ----
  document.getElementById('brand-ten').textContent = d.ten;
  document.getElementById('brand-slogan').textContent = d.slogan;
  document.getElementById('hero-ten').textContent = d.ten;
  document.getElementById('hero-slogan').textContent = d.slogan;
  document.getElementById('footer-ten').textContent = d.ten;
  document.title = d.ten;

  // ---- CÁC NÚT GỌI / ZALO ----
  document.getElementById('btn-goi-header').href = linkGoi;
  document.getElementById('btn-zalo-header').href = linkZalo;
  document.getElementById('btn-goi-float').href = linkGoi;
  document.getElementById('btn-zalo-float').href = linkZalo;

  // ---- THANH LỌC DANH MỤC ----
  var filterBar = document.getElementById('filter-bar');

  // Nút "Tất cả"
  var btnTatCa = taoNutLoc('Tất cả', 'tat-ca', true);
  filterBar.appendChild(btnTatCa);

  // ---- MENU (chia theo nhóm) ----
  var menuEl = document.getElementById('menu');

  d.menu.forEach(function (nhom, index) {
    var idNhom = 'nhom-' + index;

    // Nút lọc cho nhóm này
    filterBar.appendChild(taoNutLoc(nhom.nhom, idNhom, false));

    // Khối nhóm
    var block = document.createElement('section');
    block.className = 'nhom';
    block.id = idNhom;

    var tieuDe = document.createElement('h3');
    tieuDe.className = 'nhom-ten';
    tieuDe.textContent = nhom.nhom;
    block.appendChild(tieuDe);

    var grid = document.createElement('div');
    grid.className = 'mon-grid';

    nhom.mon.forEach(function (m) {
      var card = document.createElement('div');
      card.className = 'mon-card';

      // Ảnh món (dùng biểu tượng mặc định nếu để trống)
      var anhHtml;
      if (m.anh) {
        anhHtml = '<img class="mon-anh" src="' + m.anh + '" alt="" />';
      } else {
        anhHtml = '<div class="mon-anh">🥤</div>';
      }

      card.innerHTML =
        anhHtml +
        '<div class="mon-info">' +
          '<div class="mon-ten"></div>' +
          '<div class="mon-gia"></div>' +
        '</div>';

      // Dùng textContent để chống lỗi khi tên có ký tự đặc biệt
      card.querySelector('.mon-ten').textContent = m.ten;
      card.querySelector('.mon-gia').textContent = m.gia;

      grid.appendChild(card);
    });

    block.appendChild(grid);
    menuEl.appendChild(block);
  });

  // ---- THÔNG TIN QUÁN ----
  document.getElementById('info-dia-chi').textContent = '📍 ' + d.diaChi;
  document.getElementById('info-gio').textContent = '🕐 ' + d.gioMoCua;
  document.getElementById('info-sdt').textContent = '📞 ' + d.soDienThoai;

  // Nút bản đồ: chỉ hiện khi có link, không thì ẩn đi
  var btnBanDo = document.getElementById('btn-ban-do');
  if (d.banDo) {
    btnBanDo.href = d.banDo;
  } else {
    btnBanDo.style.display = 'none';
  }

  // ---- HÀM TẠO NÚT LỌC ----
  function taoNutLoc(nhan, target, active) {
    var btn = document.createElement('button');
    btn.className = 'filter-btn' + (active ? ' active' : '');
    btn.textContent = nhan;
    btn.addEventListener('click', function () {
      // Đổi nút đang chọn
      document.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');

      if (target === 'tat-ca') {
        // Hiện tất cả nhóm
        document.querySelectorAll('.nhom').forEach(function (n) {
          n.style.display = '';
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // Chỉ hiện nhóm được chọn
        document.querySelectorAll('.nhom').forEach(function (n) {
          n.style.display = (n.id === target) ? '' : 'none';
        });
      }
    });
    return btn;
  }

});
