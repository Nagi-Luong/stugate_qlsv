
// File: src/controllers/notificationSVController.js
const svModel = require('../models/SVModel');

const showNotificationPage = async (req, res) => {
  const user = req.session.user;
  try {
    // Lấy thông tin sinh viên (cho header) và danh sách thông báo
    const [sinhVien, notifications] = await Promise.all([
      svModel.findByID(user.id),
      svModel.getNotifications(user.id)
    ]);
    
    res.render('sv_thongbao', { 
      user: user, // Dùng cho session/header
      sinhVien: sinhVien, // Dùng cho header (nếu cần)
      notifications: notifications
    });
  } catch (err) {
    console.error("Lỗi showNotificationPage (SV):", err);
    res.status(500).send("Lỗi máy chủ");
  }
};

module.exports = { 
    showNotificationPage 
};
