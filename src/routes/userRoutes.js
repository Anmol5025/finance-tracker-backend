const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const { updateUserValidator, idValidator } = require('../utils/validators');

router.use(protect);
router.use(authorize('admin'));

router.get('/', userController.getUsers);
router.get('/:id', idValidator, userController.getUser);
router.put('/:id', [...idValidator, ...updateUserValidator], userController.updateUser);
router.delete('/:id', idValidator, userController.deleteUser);

module.exports = router;
