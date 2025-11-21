// File: src/controllers/lecturerController.js
const gvModel = require('../models/GVModel');
const lopHocModel = require('../models/LopHocModel'); // Bạn cũng cần tệp LopHocModel

// 1. Hiển thị trang CHỌN LỚP (gv_lop_hoc.ejs)
const showClassListPage = async (req, res) => {
  const user = req.session.user;
  try {
    const [giangVien, lopHoc] = await Promise.all([
        gvModel.findByID(user.id),
        gvModel.getClassesByGV(user.id)
    ]);
    
    res.render('gv_lop_hoc', { 
      user: user, 
      lopHoc: lopHoc,
      giangVien: giangVien // Gửi thông tin giảng viên
    });
  } catch (err) {
    console.error("Lỗi showClassListPage (GV):", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

// 2. Hiển thị trang DANH SÁCH SINH VIÊN (gv_lop_chitiet.ejs)
const showClassDetailPage = async (req, res) => {
  const user = req.session.user;
  const { maLop } = req.params; // Lấy mã lớp từ URL

  try {
    const [students, lopHoc, giangVien] = await Promise.all([
      gvModel.getStudentsInClass(maLop),
      lopHocModel.findByID(maLop),
      gvModel.findByID(user.id) // Lấy thông tin GV
    ]);

    if (!lopHoc) {
      return res.status(404).send("Không tìm thấy lớp học");
    }
    
    // Đảm bảo giảng viên này thực sự dạy lớp này
    if (lopHoc.maGV !== user.id) {
      return res.status(403).send("Bạn không có quyền xem lớp này.");
    }

    res.render('gv_lop_chitiet', {
      user: user,
      students: students,
      lopHoc: lopHoc,
      giangVien: giangVien
    });
  } catch (err) {
    console.error("Lỗi showClassDetailPage (GV):", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

module.exports = {
  showClassListPage,
  showClassDetailPage
};