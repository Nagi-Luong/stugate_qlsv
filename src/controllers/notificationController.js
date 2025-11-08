// File: src/controllers/notificationController.js
const gvModel = require('../models/GVModel');
const lopHocModel = require('../models/LopHocModel');

// === HÀM NỘI BỘ (Để render) ===
// Hàm này chỉ để render, không phải là một route handler
async function renderNotificationForm(req, res, message = null) {
  const user = req.session.user;
  const { maLop } = req.params;

  try {
    const [lopHoc, giangVien] = await Promise.all([
      lopHocModel.findByID(maLop),
      gvModel.findByID(user.id)
    ]);

    if (!lopHoc || lopHoc.maGV !== user.id) {
      return res.status(403).send("Bạn không có quyền truy cập lớp này.");
    }

    res.render('gv_thongbao_chitiet', {
      user: user,
      lopHoc: lopHoc,
      giangVien: giangVien,
      message: message // Gửi thông báo (ví dụ: "Gửi thành công")
    });
  } catch (err) {
    console.error("Lỗi renderNotificationForm:", err);
    res.status(500).send("Lỗi máy chủ");
  }
}
// === KẾT THÚC HÀM NỘI BỘ ===


// 1. Hiển thị trang CHỌN LỚP (Giữ nguyên)
const showClassListPage = async (req, res) => {
  const user = req.session.user;
  try {
    const [giangVien, lopHoc] = await Promise.all([
        gvModel.findByID(user.id),
        gvModel.getClassesByGV(user.id)
    ]);
    
    res.render('gv_thongbao_chonlop', { 
      user: user, 
      lopHoc: lopHoc,
      giangVien: giangVien
    });
  } catch (err) {
    console.error("Lỗi showClassListPage (Thông báo):", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

// 2. Hiển thị trang FORM SOẠN THÔNG BÁO (SỬA LỖI)
// Đây là route handler cho GET
const showNotificationFormPage = async (req, res) => {
  // Gọi hàm render nội bộ với message = null
  await renderNotificationForm(req, res, null);
};

// 3. XỬ LÝ POST (Gửi thông báo)
const handleNotificationSubmit = async (req, res) => {
  const user = req.session.user;
  const { maLop } = req.params;
  const { tieuDe, noiDung } = req.body; 

  try {
    const lopHoc = await lopHocModel.findByID(maLop);
    if (!lopHoc || lopHoc.maGV !== user.id) {
      return res.status(403).send("Bạn không có quyền gửi thông báo cho lớp này.");
    }

    if (!tieuDe || !noiDung) {
      // Tải lại trang với thông báo lỗi
      return await renderNotificationForm(req, res, 'Lỗi: Tiêu đề và nội dung không được để trống.');
    }

    await gvModel.sendNotification(maLop, tieuDe, noiDung);

    // Tải lại trang với thông báo thành công
    await renderNotificationForm(req, res, 'Gửi thông báo thành công!');

  } catch (err) {
    console.error("Lỗi handleNotificationSubmit:", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

module.exports = {
  showClassListPage,
  showNotificationFormPage,
  handleNotificationSubmit
};