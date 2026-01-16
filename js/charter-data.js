// 1. Dữ liệu của 3 dự án
const projects = {
    'cv': {
        goals: '<div class="item-row"><i class="fa-solid fa-flag"></i> <p>Tạo CV online cá nhân để ứng tuyển.</p></div>',
        team: '<div class="item-row"><i class="fa-solid fa-user"></i> <p>Phạm Công Minh (Developer)</p></div>',
        timeline: '<div class="item-row"><div class="time-circle">01</div> <p>Bắt đầu: 01/2025</p></div>',
        scopes: '<div><strong>IN</strong><p>HTML, CSS cơ bản</p></div><div><strong>OUT</strong><p>Phần backend</p></div>',
        primary: '<p>Hoàn thành giao diện tiêu chuẩn.</p>'
    },
    'pet': {
        goals: '<div class="item-row"><i class="fa-solid fa-flag"></i> <p>Quản lý thú cưng hiệu quả.</p></div>',
        team: '<div class="item-row"><i class="fa-solid fa-user"></i> <p>Nhóm 2 người</p></div>',
        timeline: '<div class="item-row"><div class="time-circle">01</div> <p>Khởi tạo: 05/2025</p></div>',
        scopes: '<div><strong>IN</strong><p>JS Logic</p></div><div><strong>OUT</strong><p>App Mobile</p></div>',
        primary: '<p>Xử lý tốt chức năng Thêm/Sửa/Xóa.</p>'
    },
    'news': {
        goals: '<div class="item-row"><i class="fa-solid fa-flag"></i> <p>Đọc tin tức tổng hợp.</p></div>',
        team: '<div class="item-row"><i class="fa-solid fa-user"></i> <p>Cá nhân</p></div>',
        timeline: '<div class="item-row"><div class="time-circle">01</div> <p>Kết thúc: 12/2025</p></div>',
        scopes: '<div><strong>IN</strong><p>API tin tức</p></div><div><strong>OUT</strong><p>Đăng ký thành viên</p></div>',
        primary: '<p>Tốc độ load tin nhanh.</p>'
    }
};

// 2. Lấy ID từ link (URLSearchParams)
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

// 3. Đổ dữ liệu vào HTML
if (projects[id]) {
    const p = projects[id];
    document.getElementById('goals-content').innerHTML = p.goals;
    document.getElementById('team-content').innerHTML = p.team;
    document.getElementById('timeline-content').innerHTML = p.timeline;
    document.getElementById('scopes-content').innerHTML = p.scopes;
    document.getElementById('primary-content').innerHTML = p.primary;
} else {
    document.body.innerHTML = "<h1>Không tìm thấy thông tin dự án</h1>";
}