// models/sinhVienModel.js
const db = require('../config/db');

async function findByID(maSV) {
  const [rows] = await db.query('SELECT * FROM sinhvien sv WHERE sv.maSV =?', [maSV]);
  return rows[0] || null;
}

async function getTimetable(maSV) {
  const query = `
    SELECT 
      lich.maLichHoc AS id,
      lich.thuTrongTuan AS thuTrongTuan,
      lich.tietHoc AS tietHoc,
      lich.phongHoc AS phongHoc,
      loph.tenLop AS tenLop,
      mh.tenMH AS tenMH,
      mh.soTinChi AS soTinChi,
      gv.hoTen AS giangVien
    FROM DangKyHoc dkh
    JOIN LopHoc loph ON dkh.maLop = loph.maLop
    JOIN LichHoc lich ON loph.maLichHoc = lich.maLichHoc
    JOIN MonHoc mh ON loph.maMH = mh.maMH
    JOIN GiangVien gv ON loph.maGV = gv.maGV
    WHERE dkh.maSV = ?
    ORDER BY lich.thuTrongTuan, lich.tietHoc
  `;
  const [rows] = await db.query(query, [maSV]);
  console.log("🧩 Timetable data từ DB:", rows);
  console.log("🧩 Số lượng dòng:", rows.length);

  return rows;
}


/**
 * Update student information
 * @param {string} maSV - Student ID
 * @param {string} soDienThoai - Phone number (optional, keep old if null)
 * @param {string} diaChi - Address (optional, keep old if null)
 * @returns {Promise<boolean>} Success status
 */
async function updateInfo(maSV, soDienThoai, diaChi) {
  try {
    // Get current data first
    const current = await findByID(maSV);
    if (!current) return false;

    // Use old values if new ones are empty/null
    const finalSoDienThoai = soDienThoai && soDienThoai.trim() !== '' ? soDienThoai.trim() : current.soDienThoai;
    const finalDiaChi = diaChi && diaChi.trim() !== '' ? diaChi.trim() : current.diaChi;

    const query = `
      UPDATE SinhVien 
      SET soDienThoai = ?, diaChi = ?
      WHERE maSV = ?
    `;
    
    const [result] = await db.query(query, [finalSoDienThoai, finalDiaChi, maSV]);
    return result.affectedRows > 0;
  } catch (error) {
    console.error('Error updating student info:', error);
    throw error;
  }
}

/**
 * Verify password for a student
 * @param {string} maSV - Student ID
 * @param {string} password - Password to verify
 * @returns {Promise<boolean>} True if password matches
 */
async function verifyPassword(maSV, password) {
  try {
    const student = await findByID(maSV);
    if (!student) return false;
    return student.matKhau === password;
  } catch (error) {
    console.error('Error verifying password:', error);
    return false;
  }
}

module.exports = { findByID, getTimetable, updateInfo, verifyPassword };
