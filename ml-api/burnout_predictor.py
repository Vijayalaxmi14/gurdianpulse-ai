def predict_burnout(last_5_days_data):
    if len(last_5_days_data) < 5:
        return {"burnoutRisk": "LOW", "daysToRisk": None, "confidence": 0}
        
    scores = [d.get('immuneScore', 100) for d in last_5_days_data]
    sleeps = [d.get('sleepHours', 8) for d in last_5_days_data]
    
    declining_score = 0
    declining_sleep = 0
    
    for i in range(1, len(scores)):
        if scores[i] < scores[i-1]:
            declining_score += 1
        if sleeps[i] < sleeps[i-1]:
            declining_sleep += 1
            
    risk = "LOW"
    days_to_risk = None
    confidence = 0
    
    if declining_score >= 3 or (declining_score >= 2 and declining_sleep >= 2):
        risk = "HIGH"
        days_to_risk = 1
        confidence = min(95, max(70, (declining_score/4 * 100) + 10))
    elif declining_score >= 2:
        risk = "MEDIUM"
        days_to_risk = 3
        confidence = min(80, max(50, (declining_score/4 * 100)))
        
    return {
        "burnoutRisk": risk,
        "daysToRisk": days_to_risk,
        "confidence": confidence
    }
