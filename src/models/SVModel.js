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
/**
 * Change student password
 * @param {string} maSV
 * @param {string} newPassword
 * @returns {Promise<boolean>} success
 */
async function changePassword(maSV, newPassword) {
  try {
    const query = `UPDATE SinhVien SET matKhau = ? WHERE maSV = ?`;
    const [result] = await db.query(query, [newPassword, maSV]);
    return result.affectedRows > 0;
  } catch (error) {
    console.error('Error changing password:', error);
    throw error;
  }
}


// SỬA LỖI 2: Cập nhật SQL để lấy Mã Môn Học và Số Tín Chỉ
async function getDiem(maSV) {
    const query = `
        SELECT 
            mh.maMH,
            mh.tenMH,
            mh.soTinChi,
            d.diemThanhPhan, 
            d.diemCuoiKy, 
            d.diemTongKet,
            lh.maLop,
            lh.tenLop
        FROM Diem d
        JOIN DangKyHoc dkh ON d.maSV = dkh.maSV AND d.maLop = dkh.maLop
        JOIN LopHoc lh ON dkh.maLop = lh.maLop
        JOIN MonHoc mh ON lh.maMH = mh.maMH
        WHERE d.maSV = ?
    `;
    const [rows] = await db.query(query, [maSV]);
    return rows;
}
// Thêm 2 hàm này vào src/models/SVModel.js

// 1. Hàm lấy các lớp SV đã đăng ký (cho Trang 1)
async function getEnrolledClasses(maSV) {
  const query = `
    SELECT lh.maLop, lh.tenLop, mh.tenMH
    FROM DangKyHoc dkh
    JOIN LopHoc lh ON dkh.maLop = lh.maLop
    JOIN MonHoc mh ON lh.maMH = mh.maMH
    WHERE dkh.maSV = ?
  `;
  const [rows] = await db.query(query, [maSV]);
  return rows;
}

// 2. Hàm lấy tài liệu cho 1 lớp (cho Trang 2)
async function getDocumentsForClass(maLop) {
  const query = `
    SELECT tenFile, duongDan, ngayTaiLen 
    FROM TaiLieu 
    WHERE maLop = ? 
    ORDER BY ngayTaiLen DESC
  `;
  const [rows] = await db.query(query, [maLop]);
  return rows;
}
// Thêm 2 hàm này vào src/models/SVModel.js

// 1. Hàm lấy các lớp SV đã đăng ký (cho Wireframe 20)
async function getEnrolledClasses(maSV) {
  const query = `
    SELECT lh.maLop, lh.tenLop, mh.tenMH
    FROM DangKyHoc dkh
    JOIN LopHoc lh ON dkh.maLop = lh.maLop
    JOIN MonHoc mh ON lh.maMH = mh.maMH
    WHERE dkh.maSV = ?
  `;
  const [rows] = await db.query(query, [maSV]);
  return rows;
}

// 2. Hàm lấy tài liệu cho 1 lớp (cho Wireframe 21)
async function getDocumentsForClass(maLop) {
  const query = `
    SELECT tenFile, duongDan, ngayTaiLen 
    FROM TaiLieu 
    WHERE maLop = ? 
    ORDER BY ngayTaiLen DESC
  `;
  const [rows] = await db.query(query, [maLop]);
  return rows;
}
// HÀM MỚI: Lấy thông báo cho sinh viên
async function getNotifications(maSV) {
  const query = `
    SELECT 
      tb.tieuDe, 
      tb.noiDung, 
      tb.ngayGui, 
      lh.tenLop
    FROM ThongBao tb
    JOIN LopHoc lh ON tb.maLop = lh.maLop
    JOIN DangKyHoc dkh ON lh.maLop = dkh.maLop
    WHERE dkh.maSV = ?
    ORDER BY tb.ngayGui DESC
  `;
  const [rows] = await db.query(query, [maSV]);
  return rows;
}


async function getStudentsInClass(maLop) {
  const query = `
    SELECT 
        sv.maSV, 
        sv.hoTen, 
        d.diemThanhPhan,
        d.diemCuoiKy,
        d.diemTongKet
    FROM DangKyHoc dkh
    JOIN SinhVien sv ON dkh.maSV = sv.maSV
    LEFT JOIN Diem d ON d.maSV = sv.maSV AND d.maLop = dkh.maLop
    WHERE dkh.maLop = ?
  `;

  const [rows] = await db.query(query, [maLop]);
  return rows;
}
// HÀM MỚI: Lấy danh sách lớp kèm tên GV và mã môn (Sử dụng cho /sv/danhsachlophoc)
async function getStudentClassDetails(maSV) {
  const query = `
    SELECT
      lophoc.maLop,
      lophoc.tenLop,
      lophoc.hocKy,
      monhoc.maMH AS maMon,  
      gv.hoTen AS tenGV      
    FROM DangKyHoc dkh
    JOIN LopHoc lophoc ON dkh.maLop = lophoc.maLop
    JOIN MonHoc monhoc ON lophoc.maMH = monhoc.maMH
    JOIN GiangVien gv ON lophoc.maGV = gv.maGV
    WHERE dkh.maSV = ?
    ORDER BY lophoc.hocKy, lophoc.maLop
  `;
  const [rows] = await db.query(query, [maSV]);
  return rows;
}



// Cập nhật module.exports
module.exports = { 
    findByID, 
    getTimetable, 
    updateInfo, 
    verifyPassword,
    getDiem,
    getDocumentsForClass,
    getEnrolledClasses,
    getNotifications,
    changePassword,
    getStudentsInClass,
    getStudentClassDetails // <<< THÊM VÀO
};