const express = require('express');
const {
  createPayment,
  getPayments,
  getPayment,
  updatePayment,
  deletePayment,
  searchPayments,
} = require('../controllers/paymentController');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.post('/', authMiddleware, createPayment);
router.get('/', getPayments);
router.get('/search', searchPayments);
router.get('/:id', getPayment);
router.put('/:id', authMiddleware, updatePayment);
router.delete('/:id', authMiddleware, deletePayment);

module.exports = router;
