const Alert = require('../models/Alert');

async function checkAndTriggerAlerts(userId, currentData, yesterdayData) {
  const alerts = [];
  
  if (currentData.immuneScore < 50) {
    alerts.push({ type: "Immunity", message: "🚨 Low Immunity Alert", severity: "CRITICAL" });
  }
  
  if (yesterdayData && yesterdayData.mood !== "happy" && currentData.mood !== "happy") {
    alerts.push({ type: "Mood", message: "⚠️ Mood Pattern Warning", severity: "WARNING" });
  }
  
  if (yesterdayData && yesterdayData.sleepHours < 5 && currentData.sleepHours < 5) {
    alerts.push({ type: "Sleep", message: "⚠️ Sleep Deprivation Warning", severity: "WARNING" });
  }
  
  if (yesterdayData && (yesterdayData.immuneScore - currentData.immuneScore >= 20)) {
    alerts.push({ type: "Drop", message: "🚨 Sudden Health Drop Detected", severity: "CRITICAL" });
  }
  
  if (currentData.screenTime > 7) {
    alerts.push({ type: "Screen", message: "📱 Excessive Screen Time Alert", severity: "WARNING" });
  }
  
  if (currentData.burnoutRisk === "HIGH") {
    alerts.push({ type: "Burnout", message: "🔥 Burnout Risk Warning", severity: "CRITICAL" });
  }
  
  // Save alerts to DB (mocking DB if not connected)
  for (let a of alerts) {
    try {
      await Alert.create({ userId, ...a });
    } catch(err) {
      console.log("DB not connected, alert not saved", a);
    }
  }
  
  return alerts;
}

module.exports = { checkAndTriggerAlerts };
