const express = require('express');
const {
  createGym,
  getGyms,
  getGym,
  updateGym,
  deleteGym,
} = require('../controllers/gymController');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.post('/', authMiddleware, createGym);
router.get('/', getGyms);
router.get('/:id', getGym);
router.put('/:id', authMiddleware, updateGym);
router.delete('/:id', authMiddleware, deleteGym);

module.exports = router;
