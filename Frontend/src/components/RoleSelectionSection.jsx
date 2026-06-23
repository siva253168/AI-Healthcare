import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RoleSelectionSection() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('Patient');

  // Role Options Data
  const roles = [
    { id: 'Patient', title: 'Patient', desc: 'Book appointments, consult doctor, and manage your healthcare.', icon: '❤️' },
    { id: 'Doctor', title: 'Doctor', desc: 'Manage appointments, consultations, and patient care.', icon: '🩺' },
    { id: 'Hospital', title: 'Hospital', desc: 'Manage departments, staff, patients, and operations.', icon: '🏥' },
    { id: 'Laboratory', title: 'Laboratory', desc: 'Manage test requests, reports, and diagnostics.', icon: '🔬' },
    { id: 'Pharmacy', title: 'Pharmacy', desc: 'Manage prescriptions, inventory, and medicine orders.', icon: '💊' },
    { id: 'Insurance Vendor', title: 'Insurance Vendor', desc: 'Manage policies, claims, approvals, and coverage.', icon: '🛡️' }
  ];

  const handleContinue = () => {
    navigate('/login');
  };

  return (
    <div className="p-8 lg:p-12 flex flex-col justify-center bg-white min-h-[600px] lg:min-h-auto w-full">
      <div className="max-w-2xl w-full mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Welcome to MediConnect</h2>
          <p className="text-sm text-gray-500 mt-2">Choose your account type to continue</p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`text-left p-5 rounded-2xl border transition-all duration-200 ${
                selectedRole === role.id 
                  ? 'border-emerald-700 bg-emerald-50/30 shadow-sm' 
                  : 'border-gray-200 hover:border-emerald-300 hover:bg-gray-50'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 text-sm ${
                selectedRole === role.id ? 'bg-emerald-700 text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                {role.icon}
              </div>
              <h3 className="font-bold text-slate-800 text-sm mb-1">{role.title}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">{role.desc}</p>
            </button>
          ))}
        </div>

        {/* Action Button */}
        <button 
          onClick={handleContinue}
          className="w-full bg-brand-darkGreen bg-emerald-800 hover:bg-emerald-900 text-white font-medium text-sm py-3.5 px-4 rounded-xl shadow-md transition-colors duration-200"
        >
          Continue as {selectedRole}
        </button>

      </div>
    </div>
  );
}