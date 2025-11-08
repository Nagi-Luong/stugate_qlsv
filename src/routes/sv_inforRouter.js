const express = require('express');
const router = express.Router();
const { getStudentInfo, viewPassword, updateStudentInfo } = require('../controllers/svInfoController');

// Student info routes
router.get('/sv/thongtin', getStudentInfo);
router.post('/api/sv/view-password', viewPassword);
router.post('/api/sv/update-info', updateStudentInfo);

module.exports = router;