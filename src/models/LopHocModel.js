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

// Function to get all classes taught by a specific teacher
async function getClassesByTeacher(teacherId) {
  const [rows] = await db.query(
    'SELECT * FROM LopHoc WHERE maGV = ?',
    [teacherId]
  );
  return rows;
}

async function saveDocument(maLop, tenFile, duongDan, soChuong) {

  const query = `
    INSERT INTO TaiLieu (maLop, tenFile, duongDan, ngayTaiLen)
    VALUES (?, ?, ?, NOW())
  `;
  

  const [result] = await db.query(query, [maLop, tenFile, duongDan]);
  return result;
}

module.exports = { findByID, findClassByID, getClassesByTeacher,saveDocument };