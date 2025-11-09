const LopHocModel = require('../models/LopHocModel');
const sinhVienModel = require('../models/SVModel');

exports.getDanhSachLopHoc = async (req, res) => {
  if (!req.session.user) return res.redirect('/');

  const maSV = req.session.user.id;

  const classes = await LopHocModel.findClassByID(maSV);
  const sinhVien = await sinhVienModel.findByID(maSV);

  res.render('danhsachlophoc', {
    classes,
    sinhVien
  });
};
