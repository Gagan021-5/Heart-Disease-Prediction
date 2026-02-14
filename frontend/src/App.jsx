import React from "react";
import Home from "./pages/Home"; 
import { Activity, Shield, Github } from "lucide-react";

export default function App() {
  return (
    // MAIN APP SHELL - Light Theme
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-700">
      
      {/* 1. CLEAN PREMIUM NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo Section */}
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Activity className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Health<span className="text-indigo-600">ify</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors">Dashboard</a>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors">Patients</a>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors">Reports</a>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-4">
              <button className="text-sm font-semibold text-gray-600 hover:text-gray-900">Log in</button>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm hover:shadow-md">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. MAIN CONTENT */}
      <main className="flex-grow flex flex-col items-center justify-center py-12 px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Shield className="w-3.5 h-3.5" /> 
            Clinical Analysis
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-4">
            Heart Health Prediction
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed">
            Enter patient vitals below to generate a real-time risk assessment using our advanced machine learning model.
          </p>
        </div>

        {/* Card Container - White Glass Effect */}
        <div className="w-full max-w-5xl bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-gray-100 p-1 md:p-2">
           {/* NOTE: Since your Home component might still be styled for Dark Mode,
              you might want to update Home.jsx to use 'bg-white' and 'text-gray-900' 
              instead of 'bg-slate-900' to match this theme perfectly.
           */}
           <Home />
        </div>

      </main>

      {/* 3. MINIMAL FOOTER */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl  mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © 2024 Healthify AI. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}