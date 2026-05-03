import pandas as pd
import numpy as np
import os

def preprocess_data(csv_path):
    if not os.path.exists(csv_path):
        return None, None
        
    df = pd.read_csv(csv_path)
    
    # Feature selection
    features = [
        'Study_Hours', 'Screen_Time', 'Sleep_Duration', 'Sleep_Quality', 
        'Stress_Level', 'Physical_Activity', 'Caffeine_Intake', 'Academic_Pressure'
    ]
    
    # Categorical encoding
    df['Gender_Encoded'] = df['Gender'].map({'Male': 0, 'Female': 1})
    df['Device_Before_Sleep_Encoded'] = df['Device_Usage_Before_Sleep'].map({'No': 0, 'Yes': 1})
    
    X = df[features + ['Gender_Encoded', 'Device_Before_Sleep_Encoded']].values
    y = df['Burnout_Risk'].values
    
    return X, y
