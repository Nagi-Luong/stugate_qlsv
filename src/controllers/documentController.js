
// File: src/controllers/documentController.js
const svModel = require('../models/SVModel');
const lopHocModel = require('../models/LopHocModel');

// 1. Hiển thị trang CHỌN LỚP (giống Wireframe 2.6)
const showClassListPage = async (req, res) => {
  const user = req.session.user;
  try {
    const lopHoc = await svModel.getEnrolledClasses(user.id);
    
    res.render('tailieu_lop', { 
      user: user, 
      lopHoc: lopHoc,
      activeMenu: 'hoctructuyen' // Dùng để highlight menu
    });
  } catch (err) {
    console.error("Lỗi showClassListPage:", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

// 2. Hiển thị trang DANH SÁCH TÀI LIỆU (giống Wireframe 2.7)
const showDocumentPage = async (req, res) => {
  const user = req.session.user;
  const { maLop } = req.params; // Lấy mã lớp từ URL (ví dụ: /sv/hoctructuyen/CLASS01)

  try {
    // Lấy song song 2 thông tin: danh sách tài liệu VÀ thông tin lớp học
    const [documents, lopHoc] = await Promise.all([
      svModel.getDocumentsForClass(maLop),
      lopHocModel.findByID(maLop)
    ]);

    if (!lopHoc) {
      return res.status(404).send("Không tìm thấy lớp học");
    }

    res.render('tailieu_chitiet', {
      user: user,
      documents: documents,
      lopHoc: lopHoc,
      activeMenu: 'hoctructuyen'
    });
  } catch (err) {
    console.error("Lỗi showDocumentPage:", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

module.exports = {
  showClassListPage,
  showDocumentPage
};
