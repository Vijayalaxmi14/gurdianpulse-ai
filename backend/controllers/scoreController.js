// Exact scoring logic as requested
// Advanced scoring logic for Hackathon Demo
function calculateScore(sleep, screen, mood, activity, extra = {}) {
  let score = 85; // Base line
  
  // Sleep deductions/bonus
  const sleepVal = parseFloat(sleep) || 7;
  if (sleepVal < 5) score -= 25;
  else if (sleepVal < 7) score -= 10;
  else if (sleepVal >= 8) score += 5;
  
  // Screen time deductions
  const screenVal = parseFloat(screen) || 4;
  if (screenVal > 8) score -= 20;
  else if (screenVal > 5) score -= 10;
  else if (screenVal < 3) score += 5;
  
  // Stress & Academic Pressure
  const stress = parseFloat(extra.stressLevel) || 5;
  const pressure = parseFloat(extra.academicPressure) || 5;
  score -= (stress * 1.5);
  score -= (pressure * 1.2);
  
  // Mood impact
  if (mood === "sad") score -= 15;
  else if (mood === "angry") score -= 12;
  else if (mood === "happy") score += 8;
  
  // Activity impact
  if (activity === "high") score += 12;
  else if (activity === "medium") score += 6;
  
  // Add some demo "jitter" so every submission looks unique
  const jitter = (Math.random() * 4) - 2; 
  score += jitter;

  score = Math.floor(Math.max(15, Math.min(100, score)));
  
  let risk = "LOW";
  if (score < 45) risk = "HIGH";
  else if (score < 70) risk = "MEDIUM";
  
  return { immuneScore: score, anxietyRisk: risk };
}

function generateSuggestions(sleep, screen, mood, activity, score) {
  const suggestions = [];
  
  if (sleep < 6) suggestions.push("Set a consistent sleep schedule. Aim for 8hrs before 10 PM");
  if (screen > 6) suggestions.push("Follow the 20-20-20 rule: every 20 mins, look 20ft away for 20 sec");
  if (mood === "sad" || mood === "angry") suggestions.push("A 15-min outdoor walk can boost mood by 30%");
  if (score < 50) suggestions.push("Schedule a relaxation activity today. Try deep breathing for 5 mins");
  if (activity === "low") suggestions.push("Light stretching or a 10-min walk improves immunity significantly");
  if (sleep < 6 && screen > 6) suggestions.push("Digital detox tonight: no screens after 8 PM");
  
  if (suggestions.length === 0) {
    suggestions.push("Great job! Keep up the healthy habits.");
  }
  
  return suggestions;
}

module.exports = { calculateScore, generateSuggestions };
