import React, { useState } from 'react';
import { Settings as SettingsIcon, X } from 'lucide-react';

const CookieBanner = () => {
  const [visible, setVisible] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [cookies, setCookies] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });


  const handleAcceptAll = () => {
    setCookies({ necessary: true, analytics: true, marketing: true });
    setVisible(false);
    localStorage.setItem('cookiePrefs', JSON.stringify({ necessary: true, analytics: true, marketing: true }));
  };

  const handleDenyAll = () => {
    setCookies({ necessary: true, analytics: false, marketing: false });
    setVisible(false);
    localStorage.setItem('cookiePrefs', JSON.stringify({ necessary: true, analytics: false, marketing: false }));
  };

  const handleSave = () => {
    setVisible(false);
    localStorage.setItem('cookiePrefs', JSON.stringify(cookies));
  };

  const handleToggle = (type: string) => {
    if (type === 'necessary') return; // Always enabled
    setCookies((prev) => ({ ...prev, [type]: !prev[type as keyof typeof prev] }));
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-xs w-full text-sm font-medium rounded-2xl shadow-2xl border border-[#B6B09F] bg-white/95 backdrop-blur-md p-5 flex flex-col gap-3 animate-fade-in" style={{ fontFamily: 'inherit' }}>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-lg font-black text-[#B6B09F]">🍪 Cookies</span>
        <button
          className="ml-auto p-1 rounded-full hover:bg-[#EAE4D5] transition"
          onClick={() => setShowSettings((s) => !s)}
          aria-label="Cookie Settings"
        >
          <SettingsIcon className="w-5 h-5 text-[#B6B09F]" />
        </button>
        <button
          className="ml-1 p-1 rounded-full hover:bg-[#EAE4D5] transition"
          onClick={() => setVisible(false)}
          aria-label="Close Cookie Banner"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>
      <div className="text-gray-700 leading-snug">
        We use cookies to enhance your experience, analyze site usage, and assist in our marketing efforts. <span className="font-semibold text-[#B6B09F]">Manage your preferences below.</span>
      </div>
      {showSettings ? (
        <div className="space-y-2 mt-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold">Necessary</span>
            <input type="checkbox" checked disabled className="accent-[#B6B09F] w-5 h-5" />
          </div>
          <div className="flex items-center justify-between">
            <span>Analytics</span>
            <input type="checkbox" checked={cookies.analytics} onChange={() => handleToggle('analytics')} className="accent-[#B6B09F] w-5 h-5" />
          </div>
          <div className="flex items-center justify-between">
            <span>Marketing</span>
            <input type="checkbox" checked={cookies.marketing} onChange={() => handleToggle('marketing')} className="accent-[#B6B09F] w-5 h-5" />
          </div>
          <div className="flex gap-2 mt-3">
            <button
              className="flex-1 py-2 rounded-lg bg-[#B6B09F] text-white font-bold hover:bg-black transition"
              onClick={handleSave}
            >
              Save Preferences
            </button>
            <button
              className="flex-1 py-2 rounded-lg border border-[#B6B09F] text-[#B6B09F] font-bold hover:bg-[#B6B09F] hover:text-white transition"
              onClick={() => setShowSettings(false)}
            >
              Back
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2 mt-2">
          <div className="flex gap-2">
            <button
              className="flex-1 py-2 rounded-lg bg-[#B6B09F] text-white font-bold hover:bg-black transition"
              onClick={handleAcceptAll}
            >
              Accept All
            </button>
            <button
              className="flex-1 py-2 rounded-lg border border-[#B6B09F] text-[#B6B09F] font-bold hover:bg-[#B6B09F] hover:text-white transition"
              onClick={handleDenyAll}
            >
              Deny
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CookieBanner;
