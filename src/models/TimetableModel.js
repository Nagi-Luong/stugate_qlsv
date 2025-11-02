// models/TimetableModel.js
const db = require('../config/db');

/**
 * Get timetable data for a student
 * @param {string} maSV - Student ID
 * @returns {Promise<Array>} Array of timetable entries
 */
async function getTimetableByStudent(maSV) {
  const query = `
    SELECT 
      lich.maLichHoc,
      lich.thuTrongTuan,
      lich.tietHoc,
      lich.phongHoc,
      loph.tenLop,
      mh.tenMH as tenMonHoc,
      mh.soTinChi
    FROM DangKyHoc dkh
    JOIN LopHoc loph ON dkh.maLop = loph.maLop
    JOIN LichHoc lich ON loph.maLichHoc = lich.maLichHoc
    JOIN MonHoc mh ON loph.maMH = mh.maMH
    WHERE dkh.maSV = ?
  `;

  const [rows] = await db.query(query, [maSV]);
  return rows;
}

module.exports = {
  getTimetableByStudent
};

