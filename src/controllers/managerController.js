// File: src/controllers/managerController.js
const qlModel = require('../models/QLModel');
const lopHocModel = require('../models/LopHocModel'); // <-- DÒNG NÀY RẤT QUAN TRỌNG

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

// 1. Hiển thị trang Quản lý Lớp học
const showClassManagement = async (req, res) => {
    const user = req.session.user;
    try {
        const [quanLy, classes, lecturers, subjects, schedules] = await Promise.all([
            qlModel.findByID(user.id),
            lopHocModel.getAllClassesFull(),
            qlModel.getAllLecturers(),
            qlModel.getAllSubjects(),
            qlModel.getAllSchedules()
        ]);

        res.render('ql_quanly_lop', {
            user,
            quanLy,
            classes,
            lecturers,
            subjects,
            schedules,
            message: null,
            error: null
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Lỗi Server");
    }
};

// 2. Xử lý Thêm lớp học
const handleAddClass = async (req, res) => {
    try {
        await lopHocModel.createClass(req.body);
        res.redirect('/ql/quanly-lop'); // Tải lại trang
    } catch (err) {
        console.error(err);
        res.status(500).send("Lỗi khi thêm lớp (Có thể trùng mã lớp)");
    }
};

// 3. Xử lý Xóa lớp học
const handleDeleteClass = async (req, res) => {
    const { maLop } = req.params;
    try {
        await lopHocModel.deleteClass(maLop);
        res.redirect('/ql/quanly-lop');
    } catch (err) {
        console.error(err);
        res.status(500).send("Lỗi khi xóa lớp");
    }
};

// 4. Xử lý Gán Giảng viên
const handleAssignTeacher = async (req, res) => {
    const { maLop, maGV } = req.body;
    try {
        await lopHocModel.updateLecturer(maLop, maGV);
        res.redirect('/ql/quanly-lop');
    } catch (err) {
        console.error(err);
        res.status(500).send("Lỗi khi gán giảng viên");
    }
};

// 5. Xử lý Thêm Sinh viên vào lớp
const handleAddStudentToClass = async (req, res) => {
    const { maLop, maSV } = req.body;
    try {
        await lopHocModel.addStudentToClass(maSV, maLop);
        res.redirect('/ql/quanly-lop');
    } catch (err) {
        console.error(err);
        // Có thể SV không tồn tại hoặc đã ở trong lớp
        res.status(500).send("Lỗi: Mã SV không tồn tại hoặc đã có trong lớp");
    }
};

// Cập nhật exports
module.exports = {
    showGPAStatistics,
    showClassManagement,
    handleAddClass,
    handleDeleteClass,
    handleAssignTeacher,
    handleAddStudentToClass
};