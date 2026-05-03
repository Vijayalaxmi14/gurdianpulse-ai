import React, { useRef } from 'react';

const DoctorReport = ({ childName, data }) => {
  const reportRef = useRef();

  const handlePrint = () => {
    // This is the most reliable way to generate a PDF in a hackathon
    // It opens the browser's native print-to-PDF dialog
    window.print();
  };

  return (
    <div>
      {/* CSS for Professional PDF Printing */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-report, #printable-report * {
            visibility: visible;
          }
          #printable-report {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: #0a0f1e !important;
            -webkit-print-color-adjust: exact;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="flex justify-between items-center mb-8 no-print">
        <h3 className="text-xl font-bold text-white">Doctor Report Center</h3>
        <button 
          onClick={handlePrint}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Download PDF Report
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-800 shadow-2xl">
        <div id="printable-report" ref={reportRef} className="bg-[#0a0f1e] p-12 text-white font-sans max-w-[800px] mx-auto relative">
          {/* Header */}
          <div className="flex justify-between items-start border-b border-slate-800 pb-8 mb-8">
            <div>
              <h1 className="text-4xl font-black text-cyan-500 mb-2">GuardianPulse AI</h1>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Early Warning Health Report</p>
            </div>
            <div className="text-right">
              <p className="text-white font-bold">{new Date().toLocaleDateString()}</p>
              <p className="text-slate-500 text-sm">Report ID: GP-{Math.floor(Math.random()*100000)}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 mb-12">
            <div>
              <h4 className="text-cyan-500 font-bold uppercase text-xs tracking-widest mb-4">Patient Information</h4>
              <p className="text-xl font-bold mb-1">{childName || 'Rani'}</p>
              <p className="text-slate-400">Age: 12 | Role: Student</p>
            </div>
            <div className="text-right">
              <h4 className="text-cyan-500 font-bold uppercase text-xs tracking-widest mb-4">Health Status</h4>
              <p className="text-2xl font-black text-rose-500 uppercase">HIGH RISK</p>
              <p className="text-slate-400">Avg. Score: 61/100</p>
            </div>
          </div>

          <div className="mb-12">
            <h4 className="text-cyan-500 font-bold uppercase text-xs tracking-widest mb-6">7-Day Health Trend Analysis</h4>
            <div className="p-8 bg-slate-900/50 rounded-2xl border border-slate-800">
              <p className="text-slate-300 mb-4">The health trend shows a significant decline in immunity over the last 3 days.</p>
              <div className="flex items-end gap-2 h-20">
                {[40, 55, 70, 85, 60, 45, 35].map((h, i) => (
                  <div key={i} className="flex-1 bg-cyan-500/40 rounded-t-lg" style={{ height: `${h}%` }}></div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8 mb-12">
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <p className="text-slate-500 text-xs font-bold uppercase mb-2">Sleep Avg</p>
              <p className="text-2xl font-bold">5.8h</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <p className="text-slate-500 text-xs font-bold uppercase mb-2">Screen Avg</p>
              <p className="text-2xl font-bold">7.2h</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <p className="text-slate-500 text-xs font-bold uppercase mb-2">Mood Stability</p>
              <p className="text-2xl font-bold">Medium</p>
            </div>
          </div>

          <div className="mb-12">
            <h4 className="text-cyan-500 font-bold uppercase text-xs tracking-widest mb-4">AI Diagnostic Summary</h4>
            <p className="text-slate-300 leading-relaxed bg-slate-900/50 p-6 rounded-2xl border border-slate-800 italic">
              "The child shows signs of significant stress and sleep deprivation over the last week. Frequent mood swings and excessive screen time correlate with a declining health score. Immediate intervention regarding screen time and sleep hygiene is recommended to prevent chronic burnout."
            </p>
          </div>

          <div className="border-t border-slate-800 pt-8 mt-12 text-center">
            <p className="text-slate-500 text-xs uppercase font-bold tracking-widest">
              Generated by GuardianPulse AI — Shifting healthcare from reactive to proactive
            </p>
            <p className="text-slate-700 text-[10px] mt-2">
              Confidential Medical Information | Proprietary ML Analysis | innovateX hackathon 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorReport;
