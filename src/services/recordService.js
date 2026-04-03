const FinancialRecord = require('../models/FinancialRecord');

class RecordService {
  async createRecord(recordData, userId) {
    const record = await FinancialRecord.create({
      ...recordData,
      createdBy: userId
    });
    return record;
  }

  async getRecords(filters, page = 1, limit = 10) {
    const query = { isDeleted: false };
    const skip = (page - 1) * limit;

    if (filters.type) query.type = filters.type;
    if (filters.category) query.category = filters.category;
    if (filters.startDate || filters.endDate) {
      query.date = {};
      if (filters.startDate) query.date.$gte = new Date(filters.startDate);
      if (filters.endDate) query.date.$lte = new Date(filters.endDate);
    }
    if (filters.search) {
      query.$or = [
        { category: { $regex: filters.search, $options: 'i' } },
        { notes: { $regex: filters.search, $options: 'i' } }
      ];
    }

    const [records, total] = await Promise.all([
      FinancialRecord.find(query)
        .populate('createdBy', 'name email')
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit),
      FinancialRecord.countDocuments(query)
    ]);

    return {
      records,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  async getRecordById(id) {
    const record = await FinancialRecord.findOne({ _id: id, isDeleted: false })
      .populate('createdBy', 'name email');
    
    if (!record) {
      throw new Error('Record not found');
    }
    return record;
  }

  async updateRecord(id, updateData) {
    const record = await FinancialRecord.findOneAndUpdate(
      { _id: id, isDeleted: false },
      updateData,
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email');

    if (!record) {
      throw new Error('Record not found');
    }
    return record;
  }

  async deleteRecord(id) {
    const record = await FinancialRecord.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true, deletedAt: new Date() },
      { new: true }
    );

    if (!record) {
      throw new Error('Record not found');
    }
    return record;
  }

  async getDashboardSummary(filters = {}) {
    const query = { isDeleted: false };

    if (filters.startDate || filters.endDate) {
      query.date = {};
      if (filters.startDate) query.date.$gte = new Date(filters.startDate);
      if (filters.endDate) query.date.$lte = new Date(filters.endDate);
    }

    const [income, expense, categoryTotals, recentActivity] = await Promise.all([
      FinancialRecord.aggregate([
        { $match: { ...query, type: 'income' } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]),
      FinancialRecord.aggregate([
        { $match: { ...query, type: 'expense' } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]),
      FinancialRecord.aggregate([
        { $match: query },
        { $group: { _id: { type: '$type', category: '$category' }, total: { $sum: '$amount' } } },
        { $sort: { total: -1 } }
      ]),
      FinancialRecord.find(query)
        .sort({ createdAt: -1 })
        .limit(10)
        .populate('createdBy', 'name email')
    ]);

    const totalIncome = income[0]?.total || 0;
    const totalExpense = expense[0]?.total || 0;

    return {
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      categoryTotals: categoryTotals.map(item => ({
        type: item._id.type,
        category: item._id.category,
        total: item.total
      })),
      recentActivity
    };
  }

  async getTrends(period = 'monthly') {
    const query = { isDeleted: false };
    const groupBy = period === 'weekly' 
      ? { $week: '$date' }
      : { $month: '$date' };

    const trends = await FinancialRecord.aggregate([
      { $match: query },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            period: groupBy,
            type: '$type'
          },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { '_id.year': -1, '_id.period': -1 } },
      { $limit: 12 }
    ]);

    return trends.map(item => ({
      year: item._id.year,
      period: item._id.period,
      type: item._id.type,
      total: item.total
    }));
  }
}

module.exports = new RecordService();
