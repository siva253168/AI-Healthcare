import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginSection() {
  const navigate = useNavigate();
  // State to manage which tab is active ('phone' or 'uniqueId')
  const [loginMethod, setLoginMethod] = useState('phone');

  const handleContinue = (e) => {
    e.preventDefault(); 
    
    
    if (loginMethod === 'phone') {
      navigate('/verify'); 
    } else {
      navigate('/password');
    }
  };

  return (
    <div className="p-8 lg:p-16 flex flex-col justify-between bg-white min-h-[600px] lg:min-h-auto">
      <div className="hidden lg:block h-6"></div>

      <div className="max-w-md w-full mx-auto my-auto py-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Welcome Back!</h2>
          <p className="text-xs text-gray-500 mt-2 max-w-xs mx-auto leading-relaxed">
            Continue securely using your phone number or Unique ID.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-gray-500 mb-2">Login with</label>
          <div className="grid grid-cols-2 gap-2 bg-gray-50 p-1.5 rounded-xl border border-gray-100">
            {/* Phone Number Tab */}
            <button 
              type="button" 
              onClick={() => setLoginMethod('phone')}
              className={`flex items-center justify-center gap-2 text-xs font-medium py-2.5 px-4 rounded-lg transition-all ${
                loginMethod === 'phone' 
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-100/50 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.62214C2.25 5.72621 2.97614 5 3.87207 5H6.94274C7.45892 5 7.91572 5.32172 8.08182 5.80482L9.12132 8.83151C9.28821 9.31742 9.07604 9.85199 8.61869 10.0931L6.96696 10.9637C8.01633 13.0642 9.73513 14.7733 11.8447 15.8143L12.7212 14.167C12.9644 13.7118 13.5015 13.5013 13.9889 13.6703L17.027 14.7214C17.5113 14.889 17.8333 15.3468 17.8333 15.8642V18.9149C17.8333 19.8109 17.1072 20.537 16.2113 20.537H15.0112C7.96215 20.537 2.25 14.8248 2.25 7.77583V6.62214Z" />
              </svg>
              Phone Number
            </button>
            {/* Unique ID Tab */}
            <button 
              type="button" 
              onClick={() => setLoginMethod('uniqueId')}
              className={`flex items-center justify-center gap-2 text-xs font-medium py-2.5 px-4 rounded-lg transition-all ${
                loginMethod === 'uniqueId' 
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-100/50 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
              Unique ID
            </button>
          </div>
        </div>

        <form className="space-y-5" onSubmit={handleContinue}>
          
          {/* Dynamic Input Switching based on Tab Selection */}
          {loginMethod === 'phone' ? (
            <div className="animate-fade-in">
              <label className="block text-xs font-semibold text-gray-500 mb-2">Phone Number</label>
              <div className="flex border border-gray-200 rounded-xl focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-100 transition-all overflow-hidden bg-white">
                <div className="flex items-center gap-1 px-3 bg-slate-50 border-r border-gray-100 text-sm font-medium text-slate-700 cursor-pointer">
                  <span>🇮🇳</span> <span>+91</span> <span className="text-[10px] text-gray-400">▼</span>
                </div>
                <input type="tel" placeholder="Enter phone number" required className="w-full px-4 py-3 text-sm text-slate-800 placeholder-gray-400 outline-none" />
              </div>
            </div>
          ) : (
            <div className="animate-fade-in">
              <label className="block text-xs font-semibold text-gray-500 mb-2">Unique ID</label>
              <div className="flex items-center border border-gray-200 rounded-xl focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-100 transition-all overflow-hidden bg-white px-3">
                <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 14.25h.008v.008H15v-.008Zm-3 0h.008v.008H12v-.008Zm-3 0h.008v.008H9v-.008Zm-3 0h.008v.008H6v-.008Zm9-3h.008v.008H15v-.008Zm-3 0h.008v.008H12v-.008Zm-3 0h.008v.008H9v-.008Zm-3 0h.008v.008H6v-.008Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
                </svg>
                <input type="text" placeholder="Enter your unique ID" required className="w-full px-3 py-3 text-sm text-slate-800 placeholder-gray-400 outline-none" />
              </div>
            </div>
          )}

          <button type="submit" className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-medium text-sm py-3 px-4 rounded-xl shadow-md transition-colors duration-200 mt-2">
            Continue
          </button>
        </form>

        {/* Footers */}
        <div className="text-center mt-5">
          <p className="text-xs text-gray-500">
            Don't have an account? <button type="button" className="text-emerald-700 font-semibold underline hover:text-emerald-800">Sign up</button>
          </p>
        </div>

        <p className="text-[10px] text-gray-400 text-center leading-relaxed mt-8 max-w-sm mx-auto">
          By continuing, you agree to receive updates from the MediConnect team and confirm that you have read, understood, and agree to MediConnect's <button type="button" className="text-slate-600 underline hover:text-emerald-700">Terms & Conditions</button> and <button type="button" className="text-slate-600 underline hover:text-emerald-700">Privacy Policy</button>.
        </p>
      </div>

      {/* Compliance Badge */}
      <div className="border border-gray-100 rounded-2xl p-4 bg-slate-50/50 flex items-start gap-3 max-w-md mx-auto w-full mt-4 lg:mt-0">
        <div className="p-2 bg-emerald-100 text-brand-darkGreen rounded-lg shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
        </div>
        <div>
          <h4 className="text-xs font-bold text-slate-800">Secure & HIPAA Ready</h4>
          <p className="text-[11px] text-gray-500 leading-normal mt-0.5">Your healthcare information is protected with enterprise grade encryption and secure authentication.</p>
        </div>
      </div>
    </div>
  );
}