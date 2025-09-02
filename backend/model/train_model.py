import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import pickle

# Sample training data
data = pd.DataFrame({
    'predicted': ['Skirt', 'T-Shirt', 'Shorts', 'Coat'],
    'actual': ['Dress', 'Shirt', 'Pants', 'Jacket']
})

# Encode labels
label_encoder = {label: idx for idx, label in enumerate(set(data['predicted']) | set(data['actual']))}
reverse_encoder = {v: k for k, v in label_encoder.items()}

X = data['predicted'].map(label_encoder).to_numpy().reshape(-1, 1)
y = data['actual'].map(label_encoder).to_numpy()

# Train model
clf = RandomForestClassifier()
clf.fit(X, y)

# Save model and encoders
with open('fashion_model.pkl', 'wb') as f:
    pickle.dump((clf, label_encoder, reverse_encoder), f)