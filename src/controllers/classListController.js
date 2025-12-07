// File: src/controllers/classListController.js (Đã sửa)
// const LopHocModel = require('../models/LopHocModel'); // Dòng này không cần thiết nữa
const sinhVienModel = require('../models/SVModel'); // Giữ lại và dùng

exports.getDanhSachLopHoc = async (req, res) => {
  if (!req.session.user) return res.redirect('/');

  const maSV = req.session.user.id;

  // LẤY DỮ LIỆU TỪ SVModel
  const classes = await sinhVienModel.getStudentClassDetails(maSV);
  const sinhVien = await sinhVienModel.findByID(maSV);

  res.render('danhsachlophoc', {
    classes,
    sinhVien
  });
};