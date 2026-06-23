





// import React from 'react';
// import InfoSection from './components/InfoSection';
// import OtpSection from './components/OtpSection';

// function App() {
//   return (
//     <div className="min-h-screen flex flex-col justify-between bg-red-50 p-4 md:p-8">
//       {/* Upper Navigation Header */}
//       <header className="max-w-7xl w-full mx-auto flex justify-between items-center px-4 py-3">
//         <div className="flex items-center gap-2">
//           {/* Heart Logo Placeholder Matching MediConnect */}
//           <svg className="w-8 h-8 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
//             <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
//           </svg>
//           <div>
//             <span className="font-bold text-lg text-slate-800 tracking-tight block leading-none">MediConnect</span>
//             <span className="text-[10px] text-gray-500 tracking-wider">Healthcare Ecosystem</span>
//           </div>
//         </div>
        
//         <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600">
//           <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
//           </svg>
//           <span>Need Help? <a href="#" className="text-emerald-700 underline font-medium">Contact Support</a></span>
//         </div>
//       </header>

//       {/* Main Interface Module */}
//       <main className="max-w-7xl w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-2 bg-emerald-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 min-h-[600px] lg:min-h-[700px]">
//         <InfoSection />
//         <OtpSection />
//       </main>

//       {/* Footer Branding */}
//       <footer className="max-w-7xl w-full mx-auto text-center lg:text-left px-4 pt-6 text-xs text-gray-400">
//         © 2026 MediConnect. All rights reserved.
//       </footer>
//     </div>
//   );
// }

// export default App;


import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RoleSelectionPage from './pages/RoleSelectionPage';
import LoginPage from './pages/LoginPage';
import VerificationPage from './pages/VerificationPage';
import PasswordPage from './pages/PasswordPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col justify-between bg-gray-50 p-4 md:p-8">
        
        {/* Top Layout Header */}
        <header className="max-w-7xl w-full mx-auto flex justify-between items-center px-4 py-3">
          <Link to="/" className="flex items-center gap-2 select-none">
            <svg className="w-8 h-8 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            <div>
              <span className="font-bold text-lg text-slate-800 tracking-tight block leading-none">MediConnect</span>
              <span className="text-[10px] text-gray-500 tracking-wider">Healthcare Ecosystem</span>
            </div>
          </Link>
          
          <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span>Need Help? <a href="#" className="text-emerald-700 underline font-medium">Contact Support</a></span>
          </div>
        </header>

        {/* Dynamic Route Content Switcher */}
        {/* <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/verify" element={<VerificationPage />} />
          <Route path="/password" element={<PasswordPage/>} />
        </Routes> */}
        <Routes>
          {/* 2. ரூட்டிங்கை மாற்றுகிறோம் */}
          <Route path="/" element={<RoleSelectionPage />} /> 
          <Route path="/login" element={<LoginPage />} />
          <Route path="/verify" element={<VerificationPage />} />
          <Route path="/password" element={<PasswordPage />} />
        </Routes>

        {/* Layout Footer */}
        <footer className="max-w-7xl w-full mx-auto text-center lg:text-left px-4 pt-6 text-xs text-gray-400">
          © 2026 MediConnect. All rights reserved.
        </footer>
      </div>
    </Router>
  );
}

export default App;