// controllers/svInfoController.js
const sinhVienModel = require('../models/SVModel');

/**
 * Render student info page
 */
const getStudentInfo = async (req, res) => {
  try {
    const user = req.session.user;
    if (!user) {
      return res.redirect('/');
    }

    const sinhVien = await sinhVienModel.findByID(user.id);
    if (!sinhVien) {
      return res.status(404).send('Không tìm thấy thông tin sinh viên');
    }

    res.render('sv_info', { user, sinhVien });
  } catch (error) {
    console.error('Error loading student info:', error);
    res.status(500).send('Lỗi khi tải trang thông tin cá nhân');
  }
};

/**
 * API endpoint to view password (requires password verification)
 */
const viewPassword = async (req, res) => {
  try {
    const user = req.session.user;
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { password } = req.body;
    if (!password) {
      return res.status(400).json({ error: 'Vui lòng nhập mật khẩu' });
    }

    const isValid = await sinhVienModel.verifyPassword(user.id, password);
    if (!isValid) {
      return res.status(401).json({ error: 'Mật khẩu không đúng' });
    }

    const sinhVien = await sinhVienModel.findByID(user.id);
    if (!sinhVien) {
      return res.status(404).json({ error: 'Không tìm thấy thông tin' });
    }

    res.json({ success: true, password: sinhVien.matKhau });
  } catch (error) {
    console.error('Error viewing password:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
};

/**
 * Update student information (requires password verification)
 */
const updateStudentInfo = async (req, res) => {
  try {
    const user = req.session.user;
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { sdt, diaChi, password } = req.body;
    
    // Verify password first
    if (!password) {
      return res.status(400).json({ error: 'Vui lòng nhập mật khẩu để xác thực' });
    }

    const isValid = await sinhVienModel.verifyPassword(user.id, password);
    if (!isValid) {
      return res.status(401).json({ error: 'Mật khẩu không đúng' });
    }

    // Validate phone number if provided
    if (sdt && sdt.trim() !== '') {
      const phoneRegex = /^0\d{9}$/;
      if (!phoneRegex.test(sdt.trim())) {
        return res.status(400).json({ error: 'Số điện thoại phải có 10 chữ số và bắt đầu bằng 0' });
      }
    }

    // Update info
    const success = await sinhVienModel.updateInfo(user.id, sdt, diaChi);
    
    if (success) {
      res.json({ success: true, message: 'Cập nhật thông tin thành công' });
    } else {
      res.status(500).json({ error: 'Không thể cập nhật thông tin' });
    }
  } catch (error) {
    console.error('Error updating student info:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
};

module.exports = {
  getStudentInfo,
  viewPassword,
  updateStudentInfo
};

