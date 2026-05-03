from textblob import TextBlob

def analyze_journal(text):
    if not text:
        return {
            "sentimentScore": 0,
            "detectedKeywords": [],
            "emotion": "neutral"
        }
        
    blob = TextBlob(text)
    sentiment = blob.sentiment.polarity
    
    stress_keywords = ["tired", "stressed", "anxious", "scared", 
                       "lonely", "headache", "sad", "angry", "overwhelmed", "exhausted", "bad"]
    
    words = text.lower().split()
    detected = [word for word in stress_keywords if any(kw in word for kw in stress_keywords)]
    # remove duplicates
    detected = list(set(detected))
    
    emotion = "neutral"
    if sentiment < -0.2 or len(detected) >= 2:
        emotion = "negative"
    elif sentiment > 0.2:
        emotion = "positive"
        
    return {
        "sentimentScore": sentiment,
        "detectedKeywords": detected,
        "emotion": emotion
    }
