import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function PasswordSection() {
  const navigate = useNavigate();

  const handleBackClick = () => {
    // Navigates back to the main login screen
    navigate('/login'); 
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    // Navigates to the dashboard after entering the password
    navigate('/dashboard'); 
  };

  return (
    <div className="p-8 lg:p-16 flex flex-col justify-between bg-white min-h-[600px] lg:min-h-auto">
      
      {/* Back Button */}
      <div className="flex justify-start">
        <button 
          onClick={handleBackClick} 
          type="button" 
          className="flex items-center gap-2 text-xs font-medium text-gray-500 hover:text-gray-800 transition bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back
        </button>
      </div>

      {/* Password Form Container */}
      <div className="max-w-md w-full mx-auto my-auto py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Secure Access</h2>
          <p className="text-sm text-gray-500 mt-2 max-w-xs mx-auto leading-relaxed">
            Enter your password to continue securely to your healthcare workspace.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handlePasswordSubmit}>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">Password</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              required
              className="w-full px-4 py-3 text-sm text-slate-800 border border-gray-200 rounded-xl focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition-all outline-none"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-medium text-sm py-3 px-4 rounded-xl shadow-md transition-colors duration-200"
          >
            Continue
          </button>
        </form>

        <div className="text-center mt-6">
          <p className="text-xs text-gray-500">
            Forgot your password?{' '}
            <button type="button" className="text-emerald-700 font-semibold underline hover:text-emerald-800">
              Reset here!
            </button>
          </p>
        </div>
      </div>

      {/* Compliance Badge */}
      <div className="border border-gray-100 rounded-2xl p-4 bg-slate-50/50 flex items-start gap-3 max-w-md mx-auto w-full">
        <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
        </div>
        <div>
          <h4 className="text-xs font-bold text-slate-800">Secure & HIPAA Ready</h4>
          <p className="text-[11px] text-gray-500 leading-normal mt-0.5">
            Your healthcare information is protected with enterprise grade encryption and secure authentication.
          </p>
        </div>
      </div>
      
    </div>
  );
}