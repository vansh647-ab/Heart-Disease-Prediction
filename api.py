
from pathlib import Path

import joblib
import pandas as pd

from flask import Flask, request, jsonify
from flask_cors import CORS


# --------------------------------------------------
# APP CONFIGURATION
# --------------------------------------------------

app = Flask(__name__)

CORS(app, resources={
    r"/api/*": {
        "origins": [
            "http://localhost:5173",
            "http://127.0.0.1:5173",
            "https://heart-disease-prediction-nine-gamma.vercel.app"
        ]
    }
})

# --------------------------------------------------
# LOAD TRAINED MODEL FILES
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "LG_heart.pkl"
SCALER_PATH = BASE_DIR / "scaler.pkl"
COLUMNS_PATH = BASE_DIR / "columns.pkl"

model = joblib.load(MODEL_PATH)
scaler = joblib.load(SCALER_PATH)
expected_columns = joblib.load(COLUMNS_PATH)


# --------------------------------------------------
# INPUT VALIDATION
# --------------------------------------------------

REQUIRED_FIELDS = [
    "Age",
    "Sex",
    "ChestPainType",
    "RestingBP",
    "Cholesterol",
    "FastingBS",
    "RestingECG",
    "MaxHR",
    "ExerciseAngina",
    "Oldpeak",
    "ST_Slope"
]

CATEGORIES = {
    "Sex": ["M", "F"],
    "ChestPainType": ["ATA", "NAP", "TA", "ASY"],
    "RestingECG": ["Normal", "ST", "LVH"],
    "ExerciseAngina": ["Y", "N"],
    "ST_Slope": ["Up", "Flat", "Down"]
}


def validate_input(data):

    if not isinstance(data, dict):
        raise ValueError("Request body must be a JSON object.")

    missing = [
        field for field in REQUIRED_FIELDS
        if field not in data or data[field] is None
    ]

    if missing:
        raise ValueError(
            "Missing required fields: " + ", ".join(missing)
        )

    for field, allowed in CATEGORIES.items():
        if data[field] not in allowed:
            raise ValueError(
                f"Invalid {field}. Allowed values: {allowed}"
            )

    numeric_fields = [
        "Age",
        "RestingBP",
        "Cholesterol",
        "FastingBS",
        "MaxHR",
        "Oldpeak"
    ]

    for field in numeric_fields:
        try:
            value = float(data[field])
        except (ValueError, TypeError):
            raise ValueError(f"{field} must be a valid number.")

        if not pd.notna(value):
            raise ValueError(f"{field} must be a valid number.")

    if not 18 <= float(data["Age"]) <= 100:
        raise ValueError("Age must be between 18 and 100.")

    if not 80 <= float(data["RestingBP"]) <= 200:
        raise ValueError("RestingBP must be between 80 and 200.")

    if not 100 <= float(data["Cholesterol"]) <= 600:
        raise ValueError("Cholesterol must be between 100 and 600.")

    if float(data["FastingBS"]) not in [0, 1]:
        raise ValueError("FastingBS must be 0 or 1.")

    if not 60 <= float(data["MaxHR"]) <= 220:
        raise ValueError("MaxHR must be between 60 and 220.")

    if not 0 <= float(data["Oldpeak"]) <= 6:
        raise ValueError("Oldpeak must be between 0 and 6.")


# --------------------------------------------------
# CREATE MODEL INPUT
# --------------------------------------------------

def prepare_input(data):

    input_df = pd.DataFrame(
        0.0,
        index=[0],
        columns=expected_columns
    )

    numeric_values = {
        "Age": data["Age"],
        "RestingBP": data["RestingBP"],
        "Cholesterol": data["Cholesterol"],
        "FastingBS": data["FastingBS"],
        "MaxHR": data["MaxHR"],
        "Oldpeak": data["Oldpeak"]
    }

    for column, value in numeric_values.items():

        if column not in input_df.columns:
            raise ValueError(
                f"Expected model column not found: {column}"
            )

        input_df.loc[0, column] = float(value)

    categorical_columns = [
        "Sex",
        "ChestPainType",
        "RestingECG",
        "ExerciseAngina",
        "ST_Slope"
    ]

    for field in categorical_columns:

        column_name = f"{field}_{data[field]}"

        # Reference categories dropped during training remain zero.
        if column_name in input_df.columns:
            input_df.loc[0, column_name] = 1.0

    return input_df


# --------------------------------------------------
# HOME / HEALTH CHECK
# --------------------------------------------------

@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "status": "success",
        "message": "Heart Disease Prediction API is running."
    })


# --------------------------------------------------
# PREDICTION API
# --------------------------------------------------

@app.route("/api/predict", methods=["POST"])
def predict():

    try:

        data = request.get_json(silent=True)

        validate_input(data)

        input_df = prepare_input(data)

        scaled_input = scaler.transform(input_df)

        probabilities = model.predict_proba(scaled_input)[0]

        class_index = list(model.classes_).index(1)

        risk_probability = float(probabilities[class_index])

        risk_percentage = round(risk_probability * 100, 2)

        if risk_probability >= 0.5:
            risk_level = "High Risk"
        else:
            risk_level = "Low Risk"

        return jsonify({
            "status": "success",
            "prediction": risk_level,
            "risk_probability": risk_percentage,
            "risk_level": risk_level,
            "message": "Prediction generated successfully.",
            "disclaimer": (
                "Educational use only. This result is not "
                "a medical diagnosis."
            )
        }), 200

    except ValueError as error:

        return jsonify({
            "status": "error",
            "message": str(error)
        }), 400

    except Exception as error:

        app.logger.exception("Prediction failed")

        return jsonify({
            "status": "error",
            "message": "Prediction failed. Check the backend terminal."
        }), 500


# --------------------------------------------------
# RUN SERVER
# --------------------------------------------------

if __name__ == "__main__":

    print("Heart Disease Prediction API starting...")

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
