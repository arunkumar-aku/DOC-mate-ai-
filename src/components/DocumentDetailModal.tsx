import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Fingerprint, Lock, ShieldCheck, X, FileText, Download, Calendar, EyeOff } from 'lucide-react';
import { Document } from '../types';

interface DocumentDetailModalProps {
  document: Document | null;
  onClose: () => void;
}

export default function DocumentDetailModal({ document, onClose }: DocumentDetailModalProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  // Reset states when document changes
  useEffect(() => {
    setIsUnlocked(false);
    setIsScanning(false);
    setScanProgress(0);
  }, [document]);

  if (!document) return null;

  const handleStartScan = () => {
    if (isScanning || isUnlocked) return;
    setIsScanning(true);
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setIsUnlocked(true);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.98 }}
          className="relative w-full max-w-lg bg-[#FFFDF8] border-2 border-[#8A8474] rounded-lg shadow-xl overflow-hidden font-sans text-[#0E2A26] z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#E0DBCF] bg-[#0E2A26] text-[#FFFDF8] px-6 py-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#8A8474]" />
              <span className="font-serif text-lg font-medium tracking-wide">{document.name}</span>
            </div>
            <button
              id="close-modal-btn"
              onClick={onClose}
              className="p-1.5 hover:bg-slate-800 rounded-full transition-colors text-[#E0DBCF] hover:text-[#FFFDF8]"
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {!isUnlocked ? (
              /* LOCKED SECURE STATE */
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="relative mb-6">
                  {/* Fingerprint container with Gold/Brass Accent #C9A227 */}
                  <motion.div
                    animate={isScanning ? { scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] } : {}}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    onClick={handleStartScan}
                    className="cursor-pointer w-20 h-20 bg-[#F7F4EC] border-2 border-[#C9A227]/30 rounded-full flex items-center justify-center transition-all hover:bg-[#F7F4EC]/80 text-[#C9A227]"
                    title="Click to simulate biometric unlock"
                  >
                    <Fingerprint className="w-12 h-12" />
                  </motion.div>

                  {/* Scanning ring */}
                  {isScanning && (
                    <svg className="absolute -inset-2 w-24 h-24 transform -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="44"
                        className="stroke-[#FFFDF8] fill-none"
                        strokeWidth="3"
                      />
                      <motion.circle
                        cx="48"
                        cy="48"
                        r="44"
                        className="stroke-[#C9A227] fill-none"
                        strokeWidth="3"
                        strokeDasharray={2 * Math.PI * 44}
                        initial={{ strokeDashoffset: 2 * Math.PI * 44 }}
                        animate={{ strokeDashoffset: (2 * Math.PI * 44) * (1 - scanProgress / 100) }}
                        transition={{ ease: 'linear' }}
                      />
                    </svg>
                  )}
                  
                  <div className="absolute -bottom-1 -right-1 bg-[#0E2A26] text-[#FFFDF8] p-1.5 rounded-full border border-[#E0DBCF]">
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                </div>

                <h3 className="font-serif text-xl font-medium mb-2 text-[#0E2A26]">
                  Biometric Verification Standard
                </h3>
                <p className="text-sm text-[#5B6B66] max-w-sm mb-6 leading-relaxed">
                  To protect sensitive details, this document credentials layer requires local biometric verification.
                </p>

                <button
                  id="start-biometric-scan-btn"
                  onClick={handleStartScan}
                  disabled={isScanning}
                  className={`w-full max-w-xs flex items-center justify-center gap-2 py-3 px-4 rounded-md font-medium text-sm transition-all shadow-sm ${
                    isScanning
                      ? 'bg-[#F7F4EC] text-[#8A8474] border border-[#E0DBCF] cursor-not-allowed'
                      : 'bg-[#C9A227] hover:bg-[#B08E1F] text-[#0E2A26] border border-[#B08E1F]'
                  }`}
                >
                  <Fingerprint className="w-4.5 h-4.5" />
                  {isScanning ? `Scanning Fingerprint... ${scanProgress}%` : 'Tap Fingerprint Sensor to Unlock'}
                </button>

                <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#8A8474]">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>AES-256 Zero-Knowledge Client Decrypt</span>
                </div>
              </div>
            ) : (
              /* UNLOCKED DETAIL VIEW (Feels like real organized documents) */
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                {/* Security Banner */}
                <div className="bg-[#EFFFFA] border border-emerald-700-border/30 px-4 py-3 rounded flex items-center gap-3">
                  <div className="bg-emerald-100 p-1 rounded-full text-[#639922]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="text-xs">
                    <p className="font-semibold text-[#0E2A26]">Decrypted Successfully</p>
                    <p className="text-[#5B6B66]">This mock scan is verified. In production, local secure storage handles raw file signatures.</p>
                  </div>
                </div>

                {/* Extracted Paperwork Sheet */}
                <div className="bg-[#FFFDF8] border border-[#E0DBCF] p-5 rounded space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E0DBCF]/50 pb-2">
                    <span className="text-xs font-mono text-[#8A8474]">OFFICIAL OCR TRANSCRIPT</span>
                    <span className="text-xs font-mono text-emerald-700 font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-700 rounded-full animate-ping" />
                      SECURE SIGNATURE
                    </span>
                  </div>

                  {/* Document Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-2">
                    {document.fields.map((field, idx) => (
                      <div key={idx} className="border-b border-[#F7F4EC] pb-2">
                        <span className="block text-xs font-mono text-[#8A8474] uppercase tracking-wider">{field.label}</span>
                        <span className="block text-sm font-medium text-[#0E2A26] mt-0.5">{field.value}</span>
                      </div>
                    ))}
                    {document.expiryDate && (
                      <div className="border-b border-[#F7F4EC] pb-2">
                        <span className="block text-xs font-mono text-[#8A8474] uppercase tracking-wider">EXPIRY DATE</span>
                        <span className={`block text-sm font-semibold mt-0.5 ${
                          document.status === 'critical' ? 'text-[#A32D2D]' : document.status === 'warning' ? 'text-[#D85A30]' : 'text-[#639922]'
                        }`}>
                          {document.expiryDate} {document.daysToExpiry ? `(${document.daysToExpiry} days left)` : ''}
                        </span>
                      </div>
                    )}
                    <div className="border-b border-[#F7F4EC] pb-2 col-span-1 sm:col-span-2">
                      <span className="block text-xs font-mono text-[#8A8474] uppercase tracking-wider">SECURE DIGITAL VAULT SIGNATURE</span>
                      <span className="block text-xs font-mono text-[#5B6B66] mt-0.5 truncate bg-[#F7F4EC] p-1.5 rounded border border-[#E0DBCF]/30">
                        sha256-0x7F9B{document.id}82F{document.maskedNumber.replace(/ /g, '')}BCA9FFED9931CC
                      </span>
                    </div>
                  </div>
                </div>

                {/* OCR & Encryption Integration Comments */}
                <div className="text-[10px] font-mono text-[#8A8474] bg-[#F7F4EC] p-3 rounded border border-[#E0DBCF]/50">
                  <div className="font-semibold text-[#0E2A26] mb-1">// SYSTEM INTEGRATION NOTES FOR DEVELOPERS</div>
                  <p className="mb-1">* INTEGRATION: Tesseract.js or Google Cloud Document AI parses fields into JSON.</p>
                  <p>* SECURE CRYPTO: Envelope encryption uses individual AES-256 keys decrypted locally in WebAssembly via HKDF.</p>
                </div>

                {/* Modal Actions */}
                <div className="flex gap-3 justify-end pt-2">
                  <button
                    id="lock-back-btn"
                    onClick={() => setIsUnlocked(false)}
                    className="flex items-center gap-2 text-xs text-[#3E6259] hover:text-[#0E2A26] font-medium py-2 px-3 hover:underline"
                  >
                    <EyeOff className="w-3.5 h-3.5" />
                    Re-lock Credentials
                  </button>
                  <button
                    id="download-doc-btn"
                    onClick={() => alert(`Simulated document download for ${document.name}.`)}
                    className="flex items-center gap-2 text-xs bg-[#0E2A26] text-[#FFFDF8] py-2 px-4 rounded hover:bg-[#1A3A36] transition-colors border border-[#0e2a26]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF File
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
