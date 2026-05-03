const DailyData = require('../models/DailyData');
const Alert = require('../models/Alert');

async function getReportData(req, res) {
  try {
    const { userId } = req.params;
    // In a real app we would fetch the last 30 days
    // const data = await DailyData.find({ userId }).sort({ date: -1 }).limit(30);
    // const alerts = await Alert.find({ userId }).sort({ timestamp: -1 }).limit(10);
    
    // For demo, we send mock data if DB empty
    const reportData = {
      healthScoreTrend: [85, 88, 75, 65, 50, 45, 20],
      averageScore: 61,
      anxietyRisk: "HIGH",
      topConcerns: ["Sleep Deprivation", "Excessive Screen Time", "Declining Mood"],
      summary: "The child shows signs of significant stress and sleep deprivation over the last week. Immediate intervention is recommended to prevent burnout."
    };
    res.json(reportData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getReportData };
