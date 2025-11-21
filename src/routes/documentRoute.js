// File: src/routes/documentRoute.js
const express = require('express');
const router = express.Router();
const docController = require('../controllers/documentController');
const { checkSession, checkRole } = require('../middleware/authMiddleware');

const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public/uploads/')); 
  },
  filename: function (req, file, cb) {
    file.originalname = Buffer.from(file.originalname, 'latin1').toString('utf8');
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

router.get('/sv/hoctructuyen', checkSession, checkRole('student'), docController.showClassListPage);
router.get('/sv/hoctructuyen/:maLop', checkSession, checkRole('student'), docController.showDocumentPage);
router.get('/gv/tailieu', checkSession, checkRole('teacher'), docController.showManageDocumentsPage);
router.get('/gv/tailieu/:className', checkSession, checkRole('teacher'), docController.showClassDocumentsPage);



router.post('/gv/tailieu/upload/:className', checkSession, checkRole('teacher'), upload.any(), docController.uploadDocument);

module.exports = router;