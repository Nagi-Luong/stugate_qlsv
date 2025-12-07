const db = require('../config/db');


async function findByID(maQL) {
  const [rows] = await db.query('SELECT * FROM quanly ql WHERE ql.maQL =?', [maQL]);
  return rows[0] || null;
}

async function getAllHocKy() {
  try {
    const [rows] = await db.query(`
      SELECT DISTINCT hocKy 
      FROM LopHoc 
      ORDER BY hocKy ASC
    `);
    return rows.map(r => r.hocKy); 
  } catch (err) {
    console.error("Lỗi getAllHocKy:", err);
    throw err;
  }
}

async function getAllMonHoc() {
  try {
    const [rows] = await db.query(`
      SELECT maMH, tenMH FROM MonHoc ORDER BY tenMH ASC
    `);
    return rows; // trả về mảng object [{maMH, tenMH}, ...]
  } catch (err) {
    console.error("Lỗi getAllMonHoc:", err);
    throw err;
  }
}

async function getFinalScoresBySubjectAndSemester(maMH, hocKy) {
  try {
    const query = `
      SELECT 
        d.diemTongKet,
        d.maSV,
        lh.tenLop,
        mh.tenMH
      FROM Diem d
      JOIN LopHoc lh ON d.maLop = lh.maLop
      JOIN MonHoc mh ON lh.maMH = mh.maMH
      WHERE mh.maMH = ? AND lh.hocKy = ?
    `;
    const [rows] = await db.query(query, [maMH, hocKy]);
    return rows;
  } catch (err) {
    console.error("Lỗi getFinalScoresBySubjectAndSemester:", err);
    throw err;
  }
}

async function getAllStudentsGPA() {
  const query = `
    SELECT maSV, hoTen, email, diemGPA 
    FROM SinhVien 
    ORDER BY diemGPA DESC
  `;
  const [rows] = await db.query(query);
  return rows;
}
// ... (code cũ giữ nguyên)

// Lấy danh sách Giảng viên (cho dropdown)
async function getAllLecturers() {
    const [rows] = await db.query('SELECT maGV, hoTen FROM GiangVien');
    return rows;
}

// Lấy danh sách Môn học (cho dropdown)
async function getAllSubjects() {
    const [rows] = await db.query('SELECT maMH, tenMH FROM MonHoc');
    return rows;
}

// Lấy danh sách Lịch học (cho dropdown)
async function getAllSchedules() {
    const [rows] = await db.query('SELECT * FROM LichHoc');
    return rows;
}
module.exports = {findByID, getAllHocKy, getAllMonHoc, getFinalScoresBySubjectAndSemester,getAllStudentsGPA,getAllLecturers, // Mới
    getAllSubjects,  // Mới
    getAllSchedules  // Mới
};