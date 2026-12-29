import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, roc_auc_score

df = pd.read_csv("heart.csv")

# One-hot encode categorical columns
X = pd.get_dummies(df.drop(columns="HeartDisease"), drop_first=True).astype(float)
y = df["HeartDisease"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y)

# IMPORTANT: fit the scaler ONCE, on the RAW training features
scaler = StandardScaler().fit(X_train)

model = LogisticRegression(C=1.0, max_iter=1000)
model.fit(scaler.transform(X_train), y_train)

pred = model.predict(scaler.transform(X_test))
proba = model.predict_proba(scaler.transform(X_test))[:, 1]
print("Test accuracy:", round(accuracy_score(y_test, pred), 4))
print("Test ROC-AUC :", round(roc_auc_score(y_test, proba), 4))
print(classification_report(y_test, pred))

joblib.dump(model, "LG_heart.pkl")
joblib.dump(scaler, "scaler.pkl")
joblib.dump(list(X.columns), "columns.pkl")
print("Saved LG_heart.pkl, scaler.pkl, columns.pkl")
