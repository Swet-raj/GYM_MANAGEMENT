const express = require('express');
const {
  createTrainer,
  getTrainers,
  getTrainer,
  updateTrainer,
  deleteTrainer,
  searchTrainers,
} = require('../controllers/trainerController');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.post('/', authMiddleware, createTrainer);
router.get('/', getTrainers);
router.get('/search', searchTrainers);
router.get('/:id', getTrainer);
router.put('/:id', authMiddleware, updateTrainer);
router.delete('/:id', authMiddleware, deleteTrainer);

module.exports = router;
