import React, { useState } from "react";
import { Activity, HeartPulse } from "lucide-react";
import InputField from "../components/InputField";
import ResultCard from "../components/ResultCard";
import api from "../services/api";

const initial = {
  Age: "45",
  Sex: "1",
  ChestPainType: "ATA",
  RestingBP: "120",
  Cholesterol: "200",
  FastingBS: "0",
  RestingECG: "Normal",
  MaxHR: "150",
  ExerciseAngina: "N",
  Oldpeak: "1.0",
  ST_Slope: "Flat",
};

export default function Home() {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  function handleChange(name, value) {
    setForm((s) => ({ ...s, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const payload = { ...form };
      const { data } = await api.predict(payload);
      setResult(data);
    } catch (err) {
      const msg = err?.response?.data?.error?.message || err.message || "Prediction request failed.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-sky-100 rounded-2xl mb-4">
          <HeartPulse className="w-7 h-7 text-sky-500" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Heart Disease Predictor</h1>
        <p className="text-gray-600 max-w-xl mx-auto">Advanced AI-powered cardiovascular risk assessment. Enter clinical parameters below for an instant analysis.</p>
      </div>

      <div className="bg-white shadow rounded-2xl p-6 md:p-8">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-3">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Patient Vitals</h4>
              <div className="h-2" />
            </div>

            <InputField label="Age" name="Age" value={form.Age} onChange={handleChange} type="number" required />
            <InputField label="Sex" name="Sex" value={form.Sex} onChange={handleChange} options={[{ value: 0, label: "Female" }, { value: 1, label: "Male" }]} required />
            <InputField label="Resting BP (mm Hg)" name="RestingBP" value={form.RestingBP} onChange={handleChange} type="number" required />
            <InputField label="Cholesterol (mg/dL)" name="Cholesterol" value={form.Cholesterol} onChange={handleChange} type="number" required />
            <InputField label="Fasting BS" name="FastingBS" value={form.FastingBS} onChange={handleChange} options={[{ value: 0, label: "0" }, { value: 1, label: "1" }]} required />
            <InputField label="Max Heart Rate" name="MaxHR" value={form.MaxHR} onChange={handleChange} type="number" required />

            <div className="lg:col-span-3">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-4">Clinical Metrics</h4>
              <div className="h-2" />
            </div>

            <InputField label="Chest Pain Type" name="ChestPainType" value={form.ChestPainType} onChange={handleChange} options={[{value:"ATA", label:"ATA"}, {value:"NAP", label:"NAP"}, {value:"ASY", label:"ASY"}, {value:"TA", label:"TA"}]} required />
            <InputField label="Resting ECG" name="RestingECG" value={form.RestingECG} onChange={handleChange} options={["Normal","ST","LVH"]} required />
            <InputField label="Exercise Angina" name="ExerciseAngina" value={form.ExerciseAngina} onChange={handleChange} options={[{value: "Y", label: "Yes"}, {value: "N", label: "No"}]} required />
            <InputField label="Oldpeak" name="Oldpeak" value={form.Oldpeak} onChange={handleChange} type="number" placeholder="0.0" required />
            <InputField label="ST Slope" name="ST_Slope" value={form.ST_Slope} onChange={handleChange} options={["Up","Flat","Down"]} required />
          </div>

          <div className="mt-6 border-t pt-6 flex flex-col items-center">
            <button
              type="submit"
              disabled={loading}
              className={`w-full max-w-sm py-3 rounded-lg font-semibold text-white ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-sky-600 hover:bg-sky-700'}`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2"><Activity className="animate-spin w-4 h-4" /> Processing...</span>
              ) : (
                <span className="flex items-center justify-center gap-2">Run Prediction</span>
              )}
            </button>

            {error && (
              <div className="mt-4 p-3 bg-rose-50 border border-rose-100 text-rose-700 rounded-md text-sm flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
                {error}
              </div>
            )}
          </div>
        </form>

        <ResultCard result={result} />
      </div>
    </div>
  );
}
