// controllers/dashboardController.js
const sinhVienModel = require('../models/SVModel');
const giangVienModel = require('../models/GVModel');
const quanLyModel = require('../models/QLModel');

/**
 * Get student dashboard
 */
const getDashboardSinhVien = async (req, res) => {
  try {
    const user = req.session.user;
    if (!user) {
      return res.redirect('/');
    }

    const sinhVien = await sinhVienModel.findByID(user.id);
    
    res.render('dashboard_sv', { sinhVien });
  } catch (error) {
    console.error('Error loading student dashboard:', error);
    res.status(500).render('error', { error: 'Lỗi khi tải trang chủ sinh viên' });
  }
};

/**
 * Get teacher dashboard
 */
const getDashboardGiangVien = async (req, res) => {
  try {
    const user = req.session.user;
    if (!user) {
      return res.redirect('/');
    }

    const giangVien = await giangVienModel.findByID(user.id);
    
    res.render('dashboard_gv', { giangVien });
  } catch (error) {
    console.error('Error loading teacher dashboard:', error);
    res.status(500).render('error', { error: 'Lỗi khi tải trang chủ giảng viên' });
  }
};

/**
 * Get admin dashboard
 */
const getDashboardQuanLy = async (req, res) => {
  try {
    const user = req.session.user;
    if (!user) {
      return res.redirect('/');
    }

    const quanLy = await quanLyModel.findByID(user.id);
    
    res.render('dashboard_ql', { quanLy });
  } catch (error) {
    console.error('Error loading admin dashboard:', error);
    res.status(500).render('error', { error: 'Lỗi khi tải trang chủ quản lý' });
  }
};

module.exports = {
  getDashboardSinhVien,
  getDashboardGiangVien,
  getDashboardQuanLy
};

