function generateSleepInsights(last7Days) {
  if (!last7Days || last7Days.length === 0) return { recommendations: [], consistency: "Irregular ⚠️" };

  const sleeps = last7Days.map(d => d.sleepHours);
  const screens = last7Days.map(d => d.screenTime);
  
  const avgSleep = sleeps.reduce((a, b) => a + b, 0) / sleeps.length;
  const maxScreenDayIdx = screens.indexOf(Math.max(...screens));
  const sleepOnMaxScreenDay = sleeps[maxScreenDayIdx];
  
  // Consistency check
  const isConsistent = Math.max(...sleeps) - Math.min(...sleeps) <= 2;
  const consistency = isConsistent ? "Consistent 🌟" : "Irregular ⚠️";
  
  const recommendations = [
    `Your optimal sleep duration seems to be around ${avgSleep > 7 ? '8.5' : '7.5'} hours.`,
  ];
  
  if (sleepOnMaxScreenDay < avgSleep) {
    recommendations.push("You slept less on days with high screen time.");
  }
  
  recommendations.push(
    "Avoid screens 1hr before bed",
    "Keep your room cool and dark",
    "Same bedtime every day improves sleep quality by 40%"
  );
  
  return { recommendations, consistency, avgSleep };
}

module.exports = { generateSleepInsights };
