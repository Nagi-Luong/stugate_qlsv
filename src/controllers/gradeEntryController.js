// File: src/controllers/gradeEntryController.js
const gvModel = require('../models/GVModel');
const lopHocModel = require('../models/LopHocModel');

// 1. Hiển thị trang CHỌN LỚP (Giữ nguyên)
const showClassListPage = async (req, res) => {
  const user = req.session.user;
  try {
    const [giangVien, lopHoc] = await Promise.all([
        gvModel.findByID(user.id),
        gvModel.getClassesByGV(user.id)
    ]);
    
    res.render('gv_nhapdiem_chonlop', { 
      user: user, 
      lopHoc: lopHoc,
      giangVien: giangVien
    });
  } catch (err) {
    console.error("Lỗi showClassListPage (Nhập điểm):", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

// 2. Hiển thị trang FORM NHẬP ĐIỂM (Giữ nguyên)
const showGradeFormPage = async (req, res) => {
  const user = req.session.user;
  const { maLop } = req.params;
  try {
    const [students, lopHoc, giangVien] = await Promise.all([
      gvModel.getStudentsInClass(maLop),
      lopHocModel.findByID(maLop),
      gvModel.findByID(user.id)
    ]);
    if (!lopHoc || lopHoc.maGV !== user.id) {
      return res.status(403).send("Bạn không có quyền truy cập lớp này.");
    }
    res.render('gv_nhapdiem_chitiet', {
      user: user, students: students, lopHoc: lopHoc,
      giangVien: giangVien, message: null
    });
  } catch (err) {
    console.error("Lỗi showGradeFormPage (Nhập điểm):", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

// 3. XỬ LÝ POST (SỬA ĐỔI)
const handleGradeSubmit = async (req, res) => {
  const user = req.session.user;
  const { maLop } = req.params;
  const grades = req.body.grades; // grades giờ là object: { 'SV001': { 'diemThanhPhan': '8', ... } }

  try {
    const lopHoc = await lopHocModel.findByID(maLop);
    if (!lopHoc || lopHoc.maGV !== user.id) {
      return res.status(403).send("Bạn không có quyền cập nhật lớp này.");
    }

    const updatePromises = [];
    if (grades) {
      // Lặp qua từng sinh viên được gửi lên
      for (const [maSV, diemObject] of Object.entries(grades)) {
        
        // Hàm trợ giúp để chuyển chuỗi rỗng '' thành null, và parse số
        const parseGrade = (diemStr) => {
          if (diemStr === null || diemStr === undefined || diemStr === '') return null;
          const diemSo = parseFloat(diemStr);
          if (isNaN(diemSo) || diemSo < 0 || diemSo > 10) return null;
          return diemSo;
        };

        const diemTP = parseGrade(diemObject.diemThanhPhan);
        const diemCK = parseGrade(diemObject.diemCuoiKy);
        const diemTK = parseGrade(diemObject.diemTongKet);

        // Thêm vào hàng đợi cập nhật
        updatePromises.push(gvModel.updateStudentGrade(maSV, maLop, diemTP, diemCK, diemTK));
      }
    }
    
    await Promise.all(updatePromises);

    // Tải lại trang với dữ liệu mới và thông báo thành công
    const [students, giangVien] = await Promise.all([
      gvModel.getStudentsInClass(maLop),
      gvModel.findByID(user.id)
    ]);

    res.render('gv_nhapdiem_chitiet', {
      user: user,
      students: students,
      lopHoc: lopHoc,
      giangVien: giangVien,
      message: 'Cập nhật điểm thành công!' // Gửi thông báo
    });

  } catch (err) {
    console.error("Lỗi handleGradeSubmit (Nhập điểm):", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

module.exports = {
  showClassListPage,
  showGradeFormPage,
  handleGradeSubmit
};