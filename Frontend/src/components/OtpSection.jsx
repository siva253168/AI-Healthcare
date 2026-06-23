import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OtpSection() {
  const navigate = useNavigate();
  
  
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    
    if (timeLeft === 0) return;
    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const handleBackClick = () => {
    navigate('/login'); 
  };

  const handleResendOTP = () => {
    setTimeLeft(30);
    console.log("OTP Resent!");
  };

  const handleVerify = (e) => {
    e.preventDefault();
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

      {/* Main OTP Container */}
      <div className="max-w-md w-full mx-auto my-auto py-8">
        
        {/* Header Texts */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Secure Access</h2>
          <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto leading-relaxed">
            We've sent a 6-digit verification code to your registered phone number.
          </p>
          
          {/* Phone Number Display & Edit Button */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="text-sm font-semibold text-slate-700 tracking-wide">+91 1010 110 100</span>
            <button 
              onClick={handleBackClick} 
              type="button" 
              className="flex items-center gap-1 text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100 hover:bg-emerald-100 transition"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
              </svg>
              Edit
            </button>
          </div>
        </div>

        {/* OTP Input Form */}
        <form className="space-y-6" onSubmit={handleVerify}>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">OTP</label>
            <div className="flex justify-between gap-2">
              {[...Array(6)].map((_, index) => (
                <input 
                  key={index} 
                  type="text" 
                  maxLength="1" 
                  className="w-full aspect-square text-center font-semibold text-xl text-slate-800 border border-gray-200 rounded-xl focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition-all outline-none bg-white" 
                />
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3 font-medium">
              We have sent you an OTP!
            </p>
          </div>

          <button 
            type="submit" 
            className="w-full bg-brand-darkGreen bg-emerald-800 text-white font-medium text-sm py-3 px-4 rounded-xl shadow-md transition-colors duration-200"
          >
            Verify OTP
          </button>
        </form>

        {/* Dynamic Resend Timer Logic */}
        <div className="text-center mt-6 h-6">
          {timeLeft > 0 ? (
            <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5">
              Didn't receive an OTP? Resend in {timeLeft} seconds
              <svg className="w-3.5 h-3.5 animate-spin-slow" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
            </p>
          ) : (
            <p className="text-xs text-gray-500">
              Didn't receive an OTP?{' '}
              <button 
                type="button" 
                onClick={handleResendOTP}
                className="text-emerald-700 font-semibold underline hover:text-emerald-800 transition"
              >
                Resend OTP!
              </button>
            </p>
          )}
        </div>
      </div>

      {/* Compliance Badge */}
      <div className="border border-gray-100 rounded-2xl p-4 bg-slate-50/50 flex items-start gap-3 max-w-md mx-auto w-full">
        <div className="p-2 bg-emerald-100 text-brand-darkGreen rounded-lg shrink-0">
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