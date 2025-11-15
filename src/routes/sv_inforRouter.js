const express = require('express');
const router = express.Router();
const { getStudentInfo, getChangePassword, changePassword, viewPassword, updateStudentInfo } = require('../controllers/svInfoController');

// Student info routes
router.get('/sv/thongtin', getStudentInfo);
router.get('/sv/doi-mk', getChangePassword);
router.post('/change-password', changePassword);
router.post('/api/sv/view-password', viewPassword);
router.post('/api/sv/update-info', updateStudentInfo);

module.exports = router;