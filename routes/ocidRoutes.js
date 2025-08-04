const express = require('express');
const router = express.Router();
const {
  generateOCIDRedirect,
  getStatus,
  disconnectUser,
  verifyOCIDToken
} = require('../controllers/ocidController');

router.get('/connect', generateOCIDRedirect);
router.get('/status', getStatus);
router.post('/disconnect', disconnectUser);
router.post('/verify', verifyOCIDToken); // optional if frontend sends OCID token

module.exports = router;
