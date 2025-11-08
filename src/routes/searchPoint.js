const express = require('express');
const router = express.Router();
const gradesController = require('../controllers/gradesController');

// auth check
function ensureAuth(req, res, next) {
  if (req.session && req.session.user) return next();
  return res.redirect('/');
}

// Hiển thị trang /sv/diem
router.get('/sv/diem', ensureAuth, gradesController.getDiemSV);

// // (tùy) API trả dữ liệu điểm
// router.get('/diem-data', ensureAuth, async (req, res) => {
//   try {
//     const rows = await require('../models/SVModel').getDiem(req.session.user.maSV);
//     res.json(rows || []);
//   } catch (err) {
//     console.error('API diem-data error', err);
//     res.status(500).json({ error: 'Lỗi server' });
//   }
// });

module.exports = router;