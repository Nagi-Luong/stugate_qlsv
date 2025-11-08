// File: src/controllers/gradesController.js
const sinhVienModel = require('../models/SVModel');

const getDiemSV = async (req, res) => {
  const user = req.session.user;
  if (!user || user.userType !== 'student') {
    return res.redirect('/');
  }

  try {
    // Lấy cả hai thông tin cùng lúc
    const [sinhVien, diem] = await Promise.all([
        sinhVienModel.findByID(user.id),
        sinhVienModel.getDiem(user.id)
    ]);

    if (!sinhVien) {
        throw new Error('Không tìm thấy sinh viên.');
    }

    console.log('Dữ liệu điểm SV:', diem); 

    // Render trang diem_sv.ejs với cả 2 biến
    res.render('diem_sv', { 
        user: user, 
        sinhVien: sinhVien, // Gửi thông tin SV (cho GPA) [cite: 15]
        diem: diem // Gửi mảng điểm [cite: 16-26]
    });

  } catch (err) {
    console.error('Grades Error:', err);
    res.status(500).send('Lỗi tải điểm số');
  }
};

module.exports = { getDiemSV };