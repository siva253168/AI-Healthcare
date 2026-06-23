import React from 'react';
import { useNavigate } from 'react-router-dom';
import InfoSection from '../components/InfoSection';
import OtpSection from '../components/OtpSection';

export default function VerificationPage() {
  const navigate = useNavigate();

  return (
    <main className="max-w-7xl w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 min-h-[600px] lg:min-h-[700px]">
      <InfoSection />
      <OtpSection onBack={() => navigate('/')} />
    </main>
  );
}