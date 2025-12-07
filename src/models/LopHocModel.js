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
// === CÁC HÀM MỚI CHO QUẢN LÝ ===

// 1. Lấy tất cả lớp học (kèm tên GV và tên Môn)
async function getAllClassesFull() {
    const query = `
        SELECT lh.*, gv.hoTen as tenGV, mh.tenMH, l.thuTrongTuan, l.tietHoc, l.phongHoc
        FROM LopHoc lh
        LEFT JOIN GiangVien gv ON lh.maGV = gv.maGV
        JOIN MonHoc mh ON lh.maMH = mh.maMH
        LEFT JOIN LichHoc l ON lh.maLichHoc = l.maLichHoc
        ORDER BY lh.maLop
    `;
    const [rows] = await db.query(query);
    return rows;
}

// 2. Thêm lớp học mới
async function createClass(data) {
    const query = `
        INSERT INTO LopHoc (maLop, tenLop, hocKy, maGV, maLichHoc, maMH)
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    await db.query(query, [data.maLop, data.tenLop, data.hocKy, data.maGV, data.maLichHoc, data.maMH]);
}

// 3. Xóa lớp học
async function deleteClass(maLop) {
    await db.query('DELETE FROM LopHoc WHERE maLop = ?', [maLop]);
}

// 4. Gán (Cập nhật) Giảng viên cho lớp
async function updateLecturer(maLop, maGV) {
    await db.query('UPDATE LopHoc SET maGV = ? WHERE maLop = ?', [maGV, maLop]);
}

// 5. Thêm Sinh viên vào lớp (Gán sinh viên)
async function addStudentToClass(maSV, maLop) {
    // Kiểm tra xem đã tồn tại chưa để tránh lỗi trùng lặp
    const checkQuery = 'SELECT * FROM DangKyHoc WHERE maSV = ? AND maLop = ?';
    const [existing] = await db.query(checkQuery, [maSV, maLop]);
    
    if (existing.length > 0) return; // Đã tồn tại thì bỏ qua

    const query = 'INSERT INTO DangKyHoc (maSV, maLop) VALUES (?, ?)';
    await db.query(query, [maSV, maLop]);
}
module.exports = { findByID, findClassByID, getClassesByTeacher,saveDocument,getAllClassesFull,
    createClass,
    deleteClass,
    updateLecturer,
    addStudentToClass };