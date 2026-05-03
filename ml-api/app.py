from flask import Flask, request, jsonify
from flask_cors import CORS
from model import predict_burnout_from_data
from journal_analyzer import analyze_journal

app = Flask(__name__)
CORS(app)

@app.route('/', methods=['GET'])
def home():
    return jsonify({"status": "GuardianPulse ML API is running", "endpoints": ["/predict_stress", "/analyze_journal"]})

@app.route('/predict_stress', methods=['POST'])
def predict_stress():
    data = request.json
    
    # Extract features in the correct order
    features = [
        data.get('studyHours', 5),
        data.get('screenTime', 5),
        data.get('sleepDuration', 7),
        data.get('sleepQuality', 5),
        data.get('stressLevel', 5),
        data.get('physicalActivity', 60),
        data.get('caffeineIntake', 1),
        data.get('academicPressure', 5),
        1 if data.get('gender', 'Female') == 'Female' else 0,
        1 if data.get('deviceBeforeSleep', 'No') == 'Yes' else 0
    ]
    
    result = predict_burnout_from_data(features)
    return jsonify(result)

@app.route('/analyze_journal', methods=['POST'])
def analyze_journal_route():
    data = request.json
    text = data.get('text', '')
    result = analyze_journal(text)
    return jsonify(result)

if __name__ == '__main__':
    # Initial train if model missing
    import os
    if not os.path.exists('model.pkl'):
        os.system('python train.py')
        
    app.run(port=5000, debug=True)
