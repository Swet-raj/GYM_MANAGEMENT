const express = require('express');
const {
  createMember,
  getMembers,
  getMember,
  updateMember,
  deleteMember,
  searchMembers,
} = require('../controllers/memberController');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.post('/', authMiddleware, createMember);
router.get('/', getMembers);
router.get('/search', searchMembers);
router.get('/:id', getMember);
router.put('/:id', authMiddleware, updateMember);
router.delete('/:id', authMiddleware, deleteMember);

module.exports = router;
