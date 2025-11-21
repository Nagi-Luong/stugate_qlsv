// File: src/controllers/documentController.js
const svModel = require('../models/SVModel');
const lopHocModel = require('../models/LopHocModel'); // Sử dụng model này để lưu tài liệu
const path = require('path');

// 1. Hiển thị trang CHỌN LỚP (Cho Sinh viên)
const showClassListPage = async (req, res) => {
  const user = req.session.user;
  try {
    const lopHoc = await svModel.getEnrolledClasses(user.id);
    
    res.render('tailieu_lop', { 
      user: user, 
      lopHoc: lopHoc,
      activeMenu: 'hoctructuyen' 
    });
  } catch (err) {
    console.error("Lỗi showClassListPage:", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

// 2. Hiển thị trang DANH SÁCH TÀI LIỆU (Cho Sinh viên)
const showDocumentPage = async (req, res) => {
  const user = req.session.user;
  const { maLop } = req.params; 

  try {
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

// 3. Hiển thị danh sách lớp để quản lý tài liệu (Cho Giảng viên)
const showManageDocumentsPage = async (req, res) => {
  const user = req.session.user; // Lấy thông tin user từ session
  try {
    // Lấy danh sách lớp
    const classes = await lopHocModel.getClassesByTeacher(user.id);
    
    // --- ĐÂY LÀ ĐOẠN QUAN TRỌNG CẦN SỬA ---
    res.render('gv_tailieu', { 
        giangVien: user, // <--- BẮT BUỘC CÓ DÒNG NÀY để hiện tên trên Header
        lopHoc: classes 
    });
    // ---------------------------------------

  } catch (err) {
    console.error("Error in showManageDocumentsPage:", err);
    res.status(500).send("Server error");
  }
};

// 4. Hiển thị chi tiết tài liệu của 1 lớp (Cho Giảng viên)
const showClassDocumentsPage = async (req, res) => {
  const { className } = req.params;
  const giangVien = req.session.user;

  // --- XỬ LÝ THÔNG BÁO (Thay thế req.flash) ---
  const status = req.query.status;
  let message = null;

  if (status === 'success') message = "Tải lên tài liệu thành công!";
  if (status === 'error') message = "Có lỗi xảy ra khi tải lên!";
  if (status === 'empty') message = "Bạn chưa chọn file nào để tải lên!";
  // ---------------------------------------------

  try {
    const chapters = await svModel.getDocumentsForClass(className);
    const lopHoc = await lopHocModel.findByID(className);
    const monHoc = await lopHocModel.findByID(className); // Có thể cần sửa logic lấy tên môn nếu hàm này chỉ trả về lớp

    // Truyền biến message xuống View để hiển thị Alert
    res.render('gv_tailieu_chitiet', { chapters, lopHoc, giangVien, monHoc, message });
  } catch (err) {
    console.error("Error in showClassDocumentsPage:", err);
    res.status(500).send("Server error");
  }
};

// 5. Xử lý Upload tài liệu (Logic quan trọng nhất)
const uploadDocument = async (req, res) => {
  const { className } = req.params; 
  const files = req.files; 

  try {
    if (!files || files.length === 0) {
        return res.redirect(`/gv/tailieu/${className}?status=empty`);
    }

    // --- VÒNG LẶP XỬ LÝ TỪNG FILE ---
    for (const file of files) {
      const filePath = `/uploads/${file.filename}`; 
      
      // --- BẮT ĐẦU ĐOẠN BẠN MUỐN THÊM ---
      
      // 1. Lấy tên input từ HTML (ví dụ: "file_chuong_1")
      const tenInput = file.fieldname; 
      
      // 2. Cắt chuỗi theo dấu gạch dưới (_) -> được mảng ["file", "chuong", "1"]
      // Lấy phần tử số [2] chính là số chương ("1")
      const soChuong = tenInput.split('_')[2]; 

      // 3. Tạo tên file mới có kèm chữ Chương
      // Ví dụ kết quả: "Chương 1 - BaiTap.docx"
      const fileName = `Chương ${soChuong} - ${file.originalname}`;

      // --- KẾT THÚC ĐOẠN BẠN MUỐN THÊM ---

      // Gọi Model lưu vào DB với cái tên mới (fileName)
      await lopHocModel.saveDocument(className, fileName, filePath);
    }

    res.redirect(`/gv/tailieu/${className}?status=success`);

  } catch (err) {
    console.error("Error in uploadDocument:", err);
    res.redirect(`/gv/tailieu/${className}?status=error`);  
  }
};
module.exports = {
  showClassListPage,
  showDocumentPage,
  showManageDocumentsPage,
  showClassDocumentsPage,
  uploadDocument
};