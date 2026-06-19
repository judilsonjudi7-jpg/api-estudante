const express = require('express');
const auth = require('../middleware/auth');
const { getClasses, createClass, updateClass, deleteClass } = require('../controllers/classController');

const router = express.Router();
router.use(auth);

router.get('/', getClasses);
router.post('/', createClass);
router.put('/:id', updateClass);
router.delete('/:id', deleteClass);

module.exports = router;