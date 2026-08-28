const User = require('../models/User');

exports.getUserReport = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ status: 'Active' });
    const inactiveUsers = await User.countDocuments({ status: 'Inactive' });

    const genderAgg = await User.aggregate([
      { $group: { _id: '$gender', count: { $sum: 1 } } },
    ]);
    const genderStats = { Male: 0, Female: 0, Other: 0 };
    genderAgg.forEach((g) => {
      genderStats[g._id] = g.count;
    });

    const cityAgg = await User.aggregate([
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $project: { _id: 0, city: '$_id', count: 1 } },
    ]);

    res.status(200).json({
      success: true,
      message: 'Report generated successfully',
      data: {
        totalUsers,
        activeUsers,
        inactiveUsers,
        genderStats,
        cityStats: cityAgg,
      },
    });
  } catch (err) {
    next(err);
  }
};
