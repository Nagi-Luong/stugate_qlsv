// File: src/controllers/managerController.js
const qlModel = require('../models/QLModel');

// Hiển thị trang Thống kê GPA
const showGPAStatistics = async (req, res) => {
  const user = req.session.user;
  try {
    // 1. Lấy dữ liệu từ Model
    const students = await qlModel.getAllStudentsGPA();
    const quanLy = await qlModel.findByID(user.id);

    // 2. Tính toán thống kê cho Biểu đồ
    let stats = {
      xuatSac: 0, // 3.6 - 4.0
      gioi: 0,    // 3.2 - 3.59
      kha: 0,     // 2.5 - 3.19
      trungBinh: 0, // 2.0 - 2.49
      yeu: 0      // < 2.0
    };

    let totalGPA = 0;
    let countWithGPA = 0;

    students.forEach(sv => {
      const gpa = parseFloat(sv.diemGPA);
      if (!isNaN(gpa)) {
        totalGPA += gpa;
        countWithGPA++;

        if (gpa >= 3.6) stats.xuatSac++;
        else if (gpa >= 3.2) stats.gioi++;
        else if (gpa >= 2.5) stats.kha++;
        else if (gpa >= 2.0) stats.trungBinh++;
        else stats.yeu++;
      }
    });

    const avgGPA = countWithGPA > 0 ? (totalGPA / countWithGPA).toFixed(2) : 0;

    // 3. Render View
    res.render('ql_thongke_gpa', {
      user: user,
      quanLy: quanLy,
      students: students,
      stats: stats,
      avgGPA: avgGPA,
      activeMenu: 'tkgpa'
    });

  } catch (err) {
    console.error("Lỗi showGPAStatistics:", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

module.exports = {
  showGPAStatistics
};