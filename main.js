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

      // Lưu tên đã bỏ dấu để tìm kiếm (gõ "tra" cũng ra "trà")
      card.setAttribute('data-timkiem', boDau(m.ten));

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

  // ---- Ô TÌM MÓN ----
  var searchInput = document.getElementById('search-input');
  var searchClear = document.getElementById('search-clear');
  var khongTimThay = document.getElementById('khong-tim-thay');

  searchInput.addEventListener('input', locMon);
  searchClear.addEventListener('click', function () {
    searchInput.value = '';
    locMon();
    searchInput.focus();
  });

  function locMon() {
    var tuKhoa = boDau(searchInput.value.trim());
    searchClear.style.display = tuKhoa ? 'block' : 'none';

    if (!tuKhoa) {
      // Ô tìm trống: quay lại chế độ lọc theo danh mục bình thường
      document.querySelectorAll('.mon-card').forEach(function (c) {
        c.style.display = '';
      });
      var nutActive = document.querySelector('.filter-btn.active');
      var target = nutActive ? nutActive.getAttribute('data-target') : 'tat-ca';
      apDungLocNhom(target);
      khongTimThay.style.display = 'none';
      return;
    }

    // Đang tìm: hiện mọi nhóm, chỉ ẩn/hiện từng món theo từ khóa
    var coKetQua = false;
    document.querySelectorAll('.nhom').forEach(function (nhom) {
      var soHien = 0;
      nhom.querySelectorAll('.mon-card').forEach(function (card) {
        var khop = card.getAttribute('data-timkiem').indexOf(tuKhoa) !== -1;
        card.style.display = khop ? '' : 'none';
        if (khop) soHien++;
      });
      nhom.style.display = soHien > 0 ? '' : 'none';
      if (soHien > 0) coKetQua = true;
    });
    khongTimThay.style.display = coKetQua ? 'none' : 'block';
  }

  // Bỏ dấu tiếng Việt + chuyển thường (để tìm không dấu)
  function boDau(str) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/đ/g, 'd');
  }

  // Áp dụng lọc theo nhóm (dùng chung cho nút danh mục và khi xóa ô tìm)
  function apDungLocNhom(target) {
    document.querySelectorAll('.nhom').forEach(function (n) {
      n.style.display = (target === 'tat-ca' || n.id === target) ? '' : 'none';
    });
  }

  // ---- HÀM TẠO NÚT LỌC ----
  function taoNutLoc(nhan, target, active) {
    var btn = document.createElement('button');
    btn.className = 'filter-btn' + (active ? ' active' : '');
    btn.textContent = nhan;
    btn.setAttribute('data-target', target);
    btn.addEventListener('click', function () {
      // Bấm danh mục thì xóa ô tìm để tránh xung đột
      searchInput.value = '';
      searchClear.style.display = 'none';
      khongTimThay.style.display = 'none';

      // Đổi nút đang chọn
      document.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');

      // Hiện lại mọi món (ô tìm có thể đã ẩn bớt trước đó)
      document.querySelectorAll('.mon-card').forEach(function (c) {
        c.style.display = '';
      });

      apDungLocNhom(target);
      if (target === 'tat-ca') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    return btn;
  }

});
