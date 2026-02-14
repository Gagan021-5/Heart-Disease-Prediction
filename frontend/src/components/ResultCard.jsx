import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, AlertTriangle } from "lucide-react";

export default function ResultCard({ result }) {
  if (!result) return null;

  const { prediction, label, confidence } = result;
  const isDanger = prediction === 1;
  const percentage = Math.min(100, Math.max(0, (confidence * 100).toFixed(1)));

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mt-6 p-5 rounded-xl border shadow-sm relative overflow-hidden ${
        isDanger ? "bg-rose-50 border-rose-100" : "bg-emerald-50 border-emerald-100"
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <div className={`text-xs font-semibold uppercase tracking-wide ${isDanger ? 'text-rose-600' : 'text-emerald-600'}`}>
            Analysis Result
          </div>
          <div className="flex items-center gap-3 mt-2">
            {isDanger ? (
              <AlertTriangle className="text-rose-600 w-6 h-6" />
            ) : (
              <CheckCircle className="text-emerald-600 w-6 h-6" />
            )}
            <h3 className="text-xl font-bold text-gray-800">{label}</h3>
          </div>
        </div>

        <div className="text-right">
          <div className="text-xs text-gray-500 uppercase">Prediction</div>
          <div className={`mt-2 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${isDanger ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
            {isDanger ? 'POSITIVE' : 'NEGATIVE'}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-500">AI Confidence Score</span>
          <span className="font-mono text-gray-800">{percentage}%</span>
        </div>
        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className={`${isDanger ? 'bg-gradient-to-r from-rose-500 to-orange-400' : 'bg-gradient-to-r from-emerald-500 to-teal-400'} h-full rounded-full`}
          />
        </div>
      </div>
    </motion.div>
  );
}