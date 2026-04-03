const { validationResult } = require('express-validator');
const recordService = require('../services/recordService');

exports.createRecord = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const record = await recordService.createRecord(req.body, req.user._id);
    res.status(201).json({ success: true, data: record });
  } catch (error) {
    next(error);
  }
};

exports.getRecords = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { type, category, startDate, endDate, search, page = 1, limit = 10 } = req.query;
    const result = await recordService.getRecords(
      { type, category, startDate, endDate, search },
      parseInt(page),
      parseInt(limit)
    );
    
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

exports.getRecord = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const record = await recordService.getRecordById(req.params.id);
    res.status(200).json({ success: true, data: record });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

exports.updateRecord = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const record = await recordService.updateRecord(req.params.id, req.body);
    res.status(200).json({ success: true, data: record });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

exports.deleteRecord = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    await recordService.deleteRecord(req.params.id);
    res.status(200).json({ success: true, message: 'Record deleted successfully' });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

exports.getDashboard = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const summary = await recordService.getDashboardSummary({ startDate, endDate });
    res.status(200).json({ success: true, data: summary });
  } catch (error) {
    next(error);
  }
};

exports.getTrends = async (req, res, next) => {
  try {
    const { period = 'monthly' } = req.query;
    const trends = await recordService.getTrends(period);
    res.status(200).json({ success: true, data: trends });
  } catch (error) {
    next(error);
  }
};
