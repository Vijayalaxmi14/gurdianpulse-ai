import pandas as pd
import numpy as np

n = 20000

data = pd.DataFrame({
    "User_ID": range(1, n+1),
    "Age": np.random.randint(18, 30, n),
    "Gender": np.random.choice(["Male", "Female"], n),
    "Study_Hours": np.round(np.random.uniform(1, 10, n), 1),
    "Screen_Time": np.round(np.random.uniform(2, 12, n), 1),
    "Sleep_Duration": np.round(np.random.uniform(4, 9, n), 1),
    "Sleep_Quality": np.random.randint(1, 10, n),
    "Stress_Level": np.random.randint(1, 10, n),
    "Physical_Activity": np.random.randint(0, 120, n),
    "Caffeine_Intake": np.random.randint(0, 5, n),
    "Academic_Pressure": np.random.randint(1, 10, n),
    "Device_Usage_Before_Sleep": np.random.choice(["Yes", "No"], n)
})

# Define a target variable for training: Burnout_Risk (1 if Stress > 7 and Sleep < 6, else 0)
data['Burnout_Risk'] = ((data['Stress_Level'] > 7) & (data['Sleep_Duration'] < 6)).astype(int)

data.to_csv("student_stress_dataset.csv", index=False)
print("✅ Dataset generated successfully: student_stress_dataset.csv")
