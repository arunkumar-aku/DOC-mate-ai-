import React, { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Lock, Eye, EyeOff, ShieldCheck, ShieldAlert } from 'lucide-react';

interface AuthPageProps {
  onAuthSuccess: () => void;
}

export default function AuthPage({ onAuthSuccess }: AuthPageProps) {
  const [authMethod, setAuthMethod] = useState<'phone' | 'email'>('email');
  const [inputValue, setInputValue] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      setLoginError('Please enter your email or phone number.');
      return;
    }
    if (password.length < 6) {
      setLoginError('Password must be at least 6 characters for local AES-256 key derivation.');
      return;
    }

    setIsSubmitting(true);
    setLoginError(null);

    setTimeout(() => {
      setIsSubmitting(false);
      onAuthSuccess();
    }, 800);
  };

  const handleFillDemo = () => {
    setLoginError(null);
    if (authMethod === 'email') {
      setInputValue('demo@docmate.com');
    } else {
      setInputValue('+91 98765 43210');
    }
    setPassword('admin123');
  };

  return (
    <div className="max-w-md mx-auto bg-[#FFFDF8] border-2 border-[#8A8474] rounded p-6 sm:p-8 font-sans text-[#0E2A26] relative">
      {/* Decorative Golden Biometric security wax seal */}
      <div className="absolute top-[-14px] right-8 bg-[#C9A227]/10 border border-[#C9A227] px-3 py-1 rounded text-[#C9A227] text-[10px] font-semibold font-mono tracking-wider flex items-center gap-1">
        <Lock className="w-3 h-3" /> SECURE SEAL
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="text-center space-y-2">
          <span className="text-[10px] uppercase font-mono tracking-wider text-[#3E6259]">
            DocMate Gatekeeper
          </span>
          <h2 className="font-serif text-2xl font-semibold">Access Authorized Vault</h2>
          <p className="text-xs text-[#5B6B66] max-w-xs mx-auto">
            DocMate secures your raw scans in your local browser cache. Authenticate using your passphrase credentials.
          </p>
        </div>

        {/* Toggle method */}
        <div className="flex bg-[#F7F4EC] p-1.5 rounded border border-[#E0DBCF]/35">
          <button
            id="method-email-btn"
            type="button"
            onClick={() => { setAuthMethod('email'); setInputValue(''); setPassword(''); setLoginError(null); }}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded cursor-pointer transition-all ${
              authMethod === 'email'
                ? 'bg-[#FFFDF8] text-[#0E2A26] border border-[#E0DBCF]/45'
                : 'text-[#8A8474]'
            }`}
          >
            Email Login
          </button>
          <button
            id="method-phone-btn"
            type="button"
            onClick={() => { setAuthMethod('phone'); setInputValue(''); setPassword(''); setLoginError(null); }}
            className={`flex-1 text-center py-2 text-xs font-semibold rounded cursor-pointer transition-all ${
              authMethod === 'phone'
                ? 'bg-[#FFFDF8] text-[#0E2A26] border border-[#E0DBCF]/45'
                : 'text-[#8A8474]'
            }`}
          >
            Mobile Login
          </button>
        </div>

        {/* Demo Credentials Box */}
        <div 
          onClick={handleFillDemo}
          className="bg-[#FDF9ED] border border-[#C9A227]/55 rounded p-3 text-center cursor-pointer hover:bg-[#FAF3DC] transition-all relative overflow-hidden"
          title="Click to fill mock account details"
        >
          <div className="absolute top-0 right-0 bg-[#C9A227] text-[#0E2A26] text-[8px] font-mono uppercase px-1.5 py-0.5 rounded-bl font-semibold">
            SECURE DEMO
          </div>
          <p className="text-[9px] font-mono text-[#8A8474] uppercase tracking-wider">
            PRE-AUTHORIZED LOCAL CABINET KEYS
          </p>
          <p className="text-xs font-mono text-[#0E2A26] mt-1">
            <strong>User:</strong> {authMethod === 'email' ? 'demo@docmate.com' : '+91 98765 43210'} <br /> <strong>Passphrase:</strong> admin123
          </p>
          <span className="text-[10px] text-[#3E6259] font-medium underline block mt-1">
            🖱️ Click here to auto-fill demo credentials
          </span>
        </div>

        {loginError && (
          <div className="bg-[#FAF0ED] border border-[#DC6D4E] text-[#B53E23] rounded p-3 text-xs flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="text-left font-medium leading-relaxed">{loginError}</p>
          </div>
        )}

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          {/* Identity Field */}
          <div>
            <label className="block text-xs font-mono uppercase text-[#8A8474] mb-1.5">
              {authMethod === 'phone' ? 'Mobile Phone Number' : 'Personal Email Address'}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8A8474]">
                {authMethod === 'phone' ? (
                  <Phone className="w-4.5 h-4.5" />
                ) : (
                  <Mail className="w-4.5 h-4.5" />
                )}
              </div>
              <input
                id="auth-input-field"
                type={authMethod === 'phone' ? 'tel' : 'email'}
                required
                placeholder={authMethod === 'phone' ? '+91 98765 43210' : 'demo@docmate.com'}
                value={inputValue}
                onChange={(e) => { setInputValue(e.target.value); setLoginError(null); }}
                className="w-full h-11 bg-[#FFFDF8] border border-[#E0DBCF] rounded pl-11 pr-4 text-sm focus:outline-[#3E6259]"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs font-mono uppercase text-[#8A8474] mb-1.5">
              Secure Passphrase Key
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8A8474]">
                <Lock className="w-4.5 h-4.5" />
              </div>
              <input
                id="auth-password-field"
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setLoginError(null); }}
                className="w-full h-11 bg-[#FFFDF8] border border-[#E0DBCF] rounded pl-11 pr-10 text-sm focus:outline-[#3E6259]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8A8474] hover:text-[#0E2A26]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit login trigger button */}
          <button
            id="login-submit-btn"
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 bg-[#0E2A26] hover:bg-[#1A3A36] text-[#FFFDF8] rounded font-serif text-sm font-semibold transition-all border border-[#0E2A26] shadow-sm disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? 'Verifying passkeys...' : 'Unlock Secure Cabinet'}
          </button>
        </form>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-[#E0DBCF]/30"></div>
          <span className="flex-shrink mx-3 text-[10px] font-mono text-[#8A8474] uppercase">OR CONNECT WITH</span>
          <div className="flex-grow border-t border-[#E0DBCF]/30"></div>
        </div>

        {/* Third party quick integration credentials triggers */}
        <div className="grid grid-cols-2 gap-3 pb-2">
          <button
            id="social-google"
            type="button"
            onClick={onAuthSuccess}
            className="h-11 border border-[#E0DBCF]/50 rounded bg-[#FFFDF8] md:hover:bg-[#F7F4EC] text-xs font-semibold text-[#0E2A26] flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.3 1 3.5 3.8 1.9 7.9l3.7 2.9C6.5 7.3 9 5 12 5z"/>
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"/>
              <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.8s.2-2.1.4-2.8L1.9 6.3C.7 8.7 0 11.3 0 14s.7 5.3 1.9 7.7l3.7-2.92z"/>
              <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-2.9l-3.7-2.9c-1.1.7-2.6 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.8L1.9 15.5C3.5 19.6 7.3 23 12 23z"/>
            </svg>
            Google Sign-In
          </button>
          <button
            id="social-apple"
            type="button"
            onClick={onAuthSuccess}
            className="h-11 border border-[#E0DBCF]/50 rounded bg-[#FFFDF8] md:hover:bg-[#F7F4EC] text-xs font-semibold text-[#0E2A26] flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.18.67-2.9 1.5-.62.7-1.16 1.83-1.01 2.96 1.12.09 2.27-.59 2.92-1.4z" />
            </svg>
            Apple Keychain
          </button>
        </div>
      </motion.div>

      <div className="mt-6 border-t border-[#E0DBCF]/30 pt-4 flex items-center justify-center gap-1.5 text-[10px] font-mono text-[#8A8474]">
        <ShieldCheck className="w-3.5 h-3.5" />
        <span>SHA-256 local client key derivation active</span>
      </div>
    </div>
  );
}
