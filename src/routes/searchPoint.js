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

module.exports = router;