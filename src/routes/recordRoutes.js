const express = require('express');
const router = express.Router();
const recordController = require('../controllers/recordController');
const { protect, authorize } = require('../middleware/auth');
const {
  createRecordValidator,
  updateRecordValidator,
  filterRecordsValidator,
  idValidator
} = require('../utils/validators');

router.use(protect);

router.get('/dashboard', authorize('viewer', 'analyst', 'admin'), recordController.getDashboard);
router.get('/trends', authorize('analyst', 'admin'), recordController.getTrends);

router
  .route('/')
  .get(authorize('analyst', 'admin'), filterRecordsValidator, recordController.getRecords)
  .post(authorize('admin'), createRecordValidator, recordController.createRecord);

router
  .route('/:id')
  .get(authorize('analyst', 'admin'), idValidator, recordController.getRecord)
  .put(authorize('admin'), [...idValidator, ...updateRecordValidator], recordController.updateRecord)
  .delete(authorize('admin'), idValidator, recordController.deleteRecord);

module.exports = router;
