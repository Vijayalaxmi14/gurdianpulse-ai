import numpy as np
from sklearn.ensemble import RandomForestClassifier
import pickle
import os
from preprocess import preprocess_data

if __name__ == '__main__':
    dataset_csv = 'student_stress_dataset.csv'
    
    if os.path.exists(dataset_csv):
        print(f"Loading dataset: {dataset_csv}")
        X, y = preprocess_data(dataset_csv)
        
        if X is not None:
            print(f"Training RandomForestClassifier on {len(X)} samples with {X.shape[1]} features...")
            clf = RandomForestClassifier(n_estimators=100, random_state=42)
            clf.fit(X, y)
            
            print("Saving model to model.pkl...")
            with open('model.pkl', 'wb') as f:
                pickle.dump(clf, f)
            print("✅ Training complete.")
        else:
            print("Error: Preprocessing failed.")
    else:
        print(f"Error: {dataset_csv} not found. Please run generate_dataset.py first.")
