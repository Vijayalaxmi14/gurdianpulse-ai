function predictBurnout(last5Days) {
  if (!last5Days || last5Days.length < 5) return { burnoutRisk: "LOW", daysToRisk: null, confidence: "0" };

  const scores = last5Days.map(d => d.immuneScore);
  const sleeps = last5Days.map(d => d.sleepHours);
  
  let declining = 0;
  for (let i = 1; i < scores.length; i++) {
    if (scores[i] < scores[i-1]) declining++;
    // We could also check sleep decline if needed, but keeping logic consistent with prompt
  }
  
  const burnoutRisk = declining >= 3 ? "HIGH" : 
                      declining >= 2 ? "MEDIUM" : "LOW";
                      
  const daysToRisk = burnoutRisk === "HIGH" ? 1 : 
                     burnoutRisk === "MEDIUM" ? 3 : null;
                     
  return { burnoutRisk, daysToRisk, confidence: (declining/4 * 100).toFixed(0) };
}

module.exports = { predictBurnout };
