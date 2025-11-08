// models/sinhVienModel.js
const db = require('../config/db');

async function findByID(maGV) {
  const [rows] = await db.query('SELECT * FROM giangvien gv WHERE gv.maGV =?', [maGV]);
  return rows[0] || null;
}
async function getClassesByGV(maGV) {
  const query = `
    SELECT lh.maLop, lh.tenLop, mh.tenMH
    FROM LopHoc lh
    JOIN MonHoc mh ON lh.maMH = mh.maMH
    WHERE lh.maGV = ?
  `;
  const [rows] = await db.query(query, [maGV]);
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
    ORDER BY sv.hoTen
  `;
  const [rows] = await db.query(query, [maLop]);
  return rows;
}


async function updateStudentGrade(maSV, maLop, diemTP, diemCK, diemTK) {
  const query = `
    INSERT INTO Diem (maSV, maLop, diemThanhPhan, diemCuoiKy, diemTongKet)
    VALUES (?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
    diemThanhPhan = VALUES(diemThanhPhan),
    diemCuoiKy = VALUES(diemCuoiKy),
    diemTongKet = VALUES(diemTongKet)
  `;
  

  await db.query(query, [maSV, maLop, diemTP, diemCK, diemTK]);
}

async function sendNotification(maLop, tieuDe, noiDung) {
  const query = `
    INSERT INTO ThongBao (maLop, tieuDe, noiDung, ngayGui)
    VALUES (?, ?, ?, NOW())
  `;
  await db.query(query, [maLop, tieuDe, noiDung]);
}

module.exports = { 
    findByID,
    getClassesByGV,
    getStudentsInClass,
    updateStudentGrade,
    sendNotification 
};