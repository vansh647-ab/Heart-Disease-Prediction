
import { useState } from "react";
import {
  HeartPulse,
  User,
  Activity,
  RotateCcw,
  ArrowRight,
  ShieldCheck,
  Info,
  AlertCircle,
  CheckCircle,
  LoaderCircle,
} from "lucide-react";

function Prediction() {
  const initialForm = {
    Age: "",
    Sex: "M",
    ChestPainType: "ASY",
    RestingBP: "",
    Cholesterol: "",
    FastingBS: "0",
    RestingECG: "Normal",
    MaxHR: "",
    ExerciseAngina: "N",
    Oldpeak: "",
    ST_Slope: "Flat",
  };

  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const updateField = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setResult(null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setResult(null);
    setError("");

    try {
      const payload = {
        ...form,
        Age: Number(form.Age),
        RestingBP: Number(form.RestingBP),
        Cholesterol: Number(form.Cholesterol),
        FastingBS: Number(form.FastingBS),
        MaxHR: Number(form.MaxHR),
        Oldpeak: Number(form.Oldpeak),
      };

      const response = await fetch(
        "https://heart-disease-prediction-8odl.onrender.com/api/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Prediction failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to Flask backend. Make sure api.py is running on port 5000."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setResult(null);
    setError("");
  };

  const fields = [
    {
      title: "Age",
      name: "Age",
      type: "number",
      placeholder: "Enter age",
      unit: "Years",
    },
    {
      title: "Resting Blood Pressure",
      name: "RestingBP",
      type: "number",
      placeholder: "e.g. 120",
      unit: "mmHg",
    },
    {
      title: "Cholesterol",
      name: "Cholesterol",
      type: "number",
      placeholder: "e.g. 200",
      unit: "mg/dL",
    },
    {
      title: "Maximum Heart Rate",
      name: "MaxHR",
      type: "number",
      placeholder: "e.g. 150",
      unit: "BPM",
    },
    {
      title: "Oldpeak",
      name: "Oldpeak",
      type: "number",
      step: "0.1",
      placeholder: "e.g. 1.0",
      unit: "ST depression",
    },
  ];

  const selectFields = [
    {
      title: "Sex",
      name: "Sex",
      options: [
        ["M", "Male"],
        ["F", "Female"],
      ],
    },
    {
      title: "Chest Pain Type",
      name: "ChestPainType",
      options: [
        ["ASY", "Asymptomatic"],
        ["ATA", "Atypical Angina"],
        ["NAP", "Non-Anginal Pain"],
        ["TA", "Typical Angina"],
      ],
    },
    {
      title: "Fasting Blood Sugar",
      name: "FastingBS",
      options: [
        ["0", "Below or equal to 120 mg/dL"],
        ["1", "Above 120 mg/dL"],
      ],
    },
    {
      title: "Resting ECG",
      name: "RestingECG",
      options: [
        ["Normal", "Normal"],
        ["ST", "ST-T Wave Abnormality"],
        ["LVH", "Left Ventricular Hypertrophy"],
      ],
    },
    {
      title: "Exercise Angina",
      name: "ExerciseAngina",
      options: [
        ["N", "No"],
        ["Y", "Yes"],
      ],
    },
    {
      title: "ST Slope",
      name: "ST_Slope",
      options: [
        ["Up", "Upsloping"],
        ["Flat", "Flat"],
        ["Down", "Downsloping"],
      ],
    },
  ];

  return (
    <div className="prediction-page">
      <div className="prediction-heading">
        <div>
          <div className="prediction-tag">
            <HeartPulse size={15} />
            AI HEALTH ASSESSMENT
          </div>

          <h1>Heart Disease Prediction</h1>

          <p>
            Enter patient health information to generate a heart
            health assessment using the trained ML model.
          </p>
        </div>

        <div className="prediction-shield">
          <ShieldCheck size={29} />
          <span>Secure Assessment</span>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <section className="prediction-card">
          <div className="form-section-heading">
            <div className="form-heading-icon">
              <User size={20} />
            </div>

            <div>
              <h3>Patient Information</h3>
              <p>Basic demographic information</p>
            </div>
          </div>

          <div className="prediction-fields">
            {fields.slice(0, 1).map((field) => (
              <div className="form-field" key={field.name}>
                <label>{field.title}</label>

                <div className="input-with-unit">
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={updateField}
                    placeholder={field.placeholder}
                    min="18"
                    max="100"
                    required
                  />
                  <span>{field.unit}</span>
                </div>
              </div>
            ))}

            {selectFields.slice(0, 1).map((field) => (
              <div className="form-field" key={field.name}>
                <label>{field.title}</label>

                <select
                  name={field.name}
                  value={form[field.name]}
                  onChange={updateField}
                >
                  {field.options.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </section>

        <section className="prediction-card">
          <div className="form-section-heading">
            <div className="form-heading-icon">
              <Activity size={20} />
            </div>

            <div>
              <h3>Clinical Parameters</h3>
              <p>Enter the patient's clinical measurements</p>
            </div>
          </div>

          <div className="prediction-fields">
            {fields.slice(1).map((field) => (
              <div className="form-field" key={field.name}>
                <label>{field.title}</label>

                <div className="input-with-unit">
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={updateField}
                    placeholder={field.placeholder}
                    min="0"
                    step={field.step || "1"}
                    required
                  />
                  <span>{field.unit}</span>
                </div>
              </div>
            ))}

            {selectFields.slice(1).map((field) => (
              <div className="form-field" key={field.name}>
                <label>{field.title}</label>

                <select
                  name={field.name}
                  value={form[field.name]}
                  onChange={updateField}
                  required
                >
                  {field.options.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </section>

        <div className="prediction-info">
          <Info size={18} />
          <p>
            Enter accurate measurements. This tool is for educational
            and research purposes and does not replace professional
            medical assessment.
          </p>
        </div>

        {error && (
          <div className="prediction-message">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {result && (
          <div className="prediction-card">
            <div className="form-section-heading">
              <div className="form-heading-icon">
                <HeartPulse size={20} />
              </div>

              <div>
                <h3>Prediction Result</h3>
                <p>Result generated by your trained ML model</p>
              </div>
            </div>

            <div className="prediction-result">
              <div>
                <h2>{result.risk_level}</h2>
                <p>
                  Model probability: {result.risk_probability}%
                </p>
              </div>

              {result.risk_level === "High Risk" ? (
                <AlertCircle size={38} color="#ef4444" />
              ) : (
                <CheckCircle size={38} color="#22c55e" />
              )}
            </div>

            <div className="risk-progress">
              <div
                className="risk-progress-fill"
                style={{
                  width: `${result.risk_probability}%`,
                  background:
                    result.risk_level === "High Risk"
                      ? "#ef4444"
                      : "#22c55e",
                }}
              />
            </div>

            <p className="result-disclaimer">
              {result.disclaimer}
            </p>
          </div>
        )}

        <div className="prediction-actions">
          <button
            type="button"
            className="reset-button"
            onClick={handleReset}
            disabled={loading}
          >
            <RotateCcw size={17} />
            Reset Form
          </button>

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {loading ? (
              <>
                <LoaderCircle size={18} className="spin-icon" />
                Processing...
              </>
            ) : (
              <>
                Generate Assessment
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Prediction;
