const express = require('express');
const router = express.Router();
const { getPagos } = require('../controllers/pagosController');

router.get('/', getPagos);

module.exports = router;
