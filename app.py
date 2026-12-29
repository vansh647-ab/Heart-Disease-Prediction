import streamlit as st
import pandas as pd
import joblib

# Load saved model, scaler, and expected columns
scaler = joblib.load("scaler.pkl")
model = joblib.load("LG_heart.pkl")
expected_columns = joblib.load("columns.pkl")

st.title("Heart Disease Risk Prediction")
st.markdown("Provide the following details to check your heart disease risk:")

# Collect user input
age = st.slider("Age", 18, 100, 40)
sex = st.selectbox("Sex", ["M", "F"])
chest_pain = st.selectbox("Chest Pain Type", ["ATA", "NAP", "TA", "ASY"])
resting_bp = st.number_input("Resting Blood Pressure (mm Hg)", 80, 200, 120)
cholesterol = st.number_input("Cholesterol (mg/dL)", 100, 600, 200)
fasting_bs = st.selectbox("Fasting Blood Sugar > 120 mg/dL", [0, 1])
resting_ecg = st.selectbox("Resting ECG", ["Normal", "ST", "LVH"])
max_hr = st.slider("Max Heart Rate", 60, 220, 150)
exercise_angina = st.selectbox("Exercise-Induced Angina", ["Y", "N"])
oldpeak = st.slider("Oldpeak (ST Depression)", 0.0, 6.0, 1.0)
st_slope = st.selectbox("ST Slope", ["Up", "Flat", "Down"])

if st.button("Predict"):
    # Build the feature row in the exact column order used for training
    input_df = pd.DataFrame(0.0, index=[0], columns=expected_columns)

    numeric_values = {
        "Age": age, "RestingBP": resting_bp, "Cholesterol": cholesterol,
        "FastingBS": fasting_bs, "MaxHR": max_hr, "Oldpeak": oldpeak,
    }
    for col, value in numeric_values.items():
        input_df.loc[0, col] = float(value)

    for col in ["Sex_" + sex, "ChestPainType_" + chest_pain,
                "RestingECG_" + resting_ecg, "ExerciseAngina_" + exercise_angina,
                "ST_Slope_" + st_slope]:
        if col in input_df.columns:      # reference categories stay 0
            input_df.loc[0, col] = 1.0

    try:
        scaled_input = scaler.transform(input_df)
        risk_probability = model.predict_proba(scaled_input)[0][list(model.classes_).index(1)]

        st.subheader("Prediction Result")
        st.metric("Probability of heart disease", f"{risk_probability * 100:.1f}%")
        st.progress(float(risk_probability))

        if risk_probability >= 0.5:
            st.error("⚠️ Model predicts High Risk")
        else:
            st.success("✅ Model predicts Low Risk")
        st.caption("Educational tool only - not a medical diagnosis.")

        with st.expander("Debug Information"):
            st.write("Input Data:", input_df)
            st.write("Scaled Input:", scaled_input)
    except Exception as e:
        st.error(f"Prediction Error: {e}")
