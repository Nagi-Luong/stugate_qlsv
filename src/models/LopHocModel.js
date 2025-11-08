
// File: src/models/LopHocModel.js
const db = require('../config/db');

// Hàm lấy thông tin 1 lớp học bằng ID
async function findByID(maLop) {
  const [rows] = await db.query('SELECT * FROM LopHoc WHERE maLop = ?', [maLop]);
  return rows[0];
}

// hàm lấy tất cả các lớp của sinh viên 
async function findClassByID(maLop) {
  const [rows] = await db.query('  SELECT lh.maLop, lh.tenLop, lh.hocKy, lh.maGV, lh.maMH FROM DangKyHoc dk JOIN LopHoc lh ON dk.maLop = lh.maLop WHERE dk.maSV = ?', [maLop]);
  return rows;
}



module.exports = { findByID, findClassByID };



