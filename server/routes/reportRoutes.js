const express = require('express');
const router = express.Router();
const { getUserReport } = require('../controllers/reportController');

router.route('/users').get(getUserReport);

module.exports = router;
