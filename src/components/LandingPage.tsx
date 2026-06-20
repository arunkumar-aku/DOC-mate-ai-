import { motion } from 'motion/react';
import { Lock, ShieldCheck, Eye, Sparkles, FolderLock, FileDigit, HelpCircle, Users, Bell, ArrowRight, HeartHandshake } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="space-y-16 py-6 font-sans text-[#0E2A26]">
      {/* HERO SECTION - Elegant serif paper-trail companion */}
      <div className="max-w-3xl mx-auto text-center space-y-6 px-4 md:pt-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EAE6D8] border border-[#E0DBCF] rounded-full text-xs font-medium text-[#3E6259]">
          <HeartHandshake className="w-3.5 h-3.5 text-[#C9A227]" />
          <span>A Quiet Companion For Indian Households</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#0E2A26] leading-tight">
          Your family’s vital documents, securely organized in plain sight.
        </h1>

        <p className="text-base sm:text-lg text-[#5B6B66] max-w-2xl mx-auto leading-relaxed">
          No complicated grids or tech clutter. DocMate AI reads your Aadhaar, PAN, Passport, and medical files like an organized filing cabinet, helping you prepare for bank accounts, passport reissues, and school registrations.
        </p>

        <div className="pt-4">
          <button
            id="hero-get-started-btn"
            onClick={onGetStarted}
            className="h-12 px-8 rounded bg-[#0E2A26] sm:hover:bg-[#1A3A36] text-[#FFFDF8] font-serif text-base font-medium border border-[#0E2A26] shadow-sm transition-all inline-flex items-center gap-2 group cursor-pointer"
          >
            Open My Digital Cabinet
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* TRUST STRIP - AES-256, Zero-Knowledge, Biometrics */}
      <div className="bg-[#FFFDF8] border-y border-[#E0DBCF]/30 py-6">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-3.5 justify-center md:justify-start">
            {/* Lock icon gets the ONLY brass gold accent (#C9A227) */}
            <div className="p-2 bg-[#F7F4EC] rounded-full text-[#C9A227] border border-[#C9A227]/40">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs font-mono text-[#8A8474] uppercase">Zero-Knowledge Storage</span>
              <p className="text-sm font-semibold text-[#0E2A26] mt-0.5">End-to-End Client Encrypted</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3.5 justify-center md:justify-start border-y md:border-y-0 md:border-x border-[#E0DBCF]/20 py-4 md:py-0 md:px-6">
            <div className="p-2 bg-[#F7F4EC] rounded-full text-[#3E6259] border border-[#E0DBCF]/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs font-mono text-[#8A8474] uppercase">Local Signature Keys</span>
              <p className="text-sm font-semibold text-[#0E2A26] mt-0.5">Biometric Unlock Demanded</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3.5 justify-center md:justify-start">
            <div className="p-2 bg-[#F7F4EC] rounded-full text-[#3E6259] border border-[#E0DBCF]/30">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs font-mono text-[#8A8474] uppercase">Uncluttered Privacy</span>
              <p className="text-sm font-semibold text-[#0E2A26] mt-0.5">Quiet Paperwork Hierarchy</p>
            </div>
          </div>
        </div>
      </div>

      {/* CORE FEATURES GRID - Bento layout with Folder-themed style cards */}
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-medium">Built for Families and Seniors</h2>
          <p className="text-sm text-[#5B6B66] mt-2 max-w-lg mx-auto leading-relaxed">
            Every feature mimics the tactile confidence of physical paperwork without the anxiety of fintech screens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="folder-card pt-6 pb-6 px-5 relative bg-[#FFFDF8] border border-[#E0DBCF]/50">
            {/* Raised Folder Tab cutout */}
            <div className="absolute top-[-10px] left-4 h-[10px] px-2.5 bg-[#FFFDF8] rounded-t-sm border-t border-l border-r border-[#E0DBCF]/50 flex items-center">
              <span className="text-[8px] font-mono tracking-widest text-[#8A8474] uppercase">CABINET</span>
            </div>
            <div className="p-2.5 bg-[#F7F4EC] rounded text-[#3E6259] w-10 h-10 flex items-center justify-center border border-[#E0DBCF]/20 mb-4">
              <FolderLock className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold">Document Vault</h3>
            <p className="text-xs text-[#5B6B66] mt-1.5 leading-relaxed">
              Store your Aadhaar, PAN, Passport, block-level pension letters, and school cover files in folders clearly separated by family member.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="folder-card pt-6 pb-6 px-5 relative bg-[#FFFDF8] border border-[#E0DBCF]/50">
            <div className="absolute top-[-10px] left-4 h-[10px] px-2.5 bg-[#FFFDF8] rounded-t-sm border-t border-l border-r border-[#E0DBCF]/50 flex items-center">
              <span className="text-[8px] font-mono tracking-widest text-[#8A8474] uppercase">OCR SCAN</span>
            </div>
            <div className="p-2.5 bg-[#F7F4EC] rounded text-[#3E6259] w-10 h-10 flex items-center justify-center border border-[#E0DBCF]/20 mb-4">
              <FileDigit className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold">Smart OCR Scanner</h3>
            <p className="text-xs text-[#5B6B66] mt-1.5 leading-relaxed">
              Just take a photo from your phone or tablet. Our client-side scanner identifies vital fields automatically, keeping information searchable.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="folder-card pt-6 pb-6 px-5 relative bg-[#FFFDF8] border border-[#E0DBCF]/50">
            <div className="absolute top-[-10px] left-4 h-[10px] px-2.5 bg-[#FFFDF8] rounded-t-sm border-t border-l border-r border-[#E0DBCF]/50 flex items-center">
              <span className="text-[8px] font-mono tracking-widest text-[#8A8474] uppercase">AI VOICE</span>
            </div>
            <div className="p-2.5 bg-[#F7F4EC] rounded text-[#3E6259] w-10 h-10 flex items-center justify-center border border-[#E0DBCF]/20 mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold">Voice Companion</h3>
            <p className="text-xs text-[#5B6B66] mt-1.5 leading-relaxed">
              Skip compiling complex search boxes. Ask our quiet companion via mic: <span className="font-serif italic italic-text">"When does my daughter's passport expire?"</span> and receive direct, simple answers.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="folder-card pt-6 pb-6 px-5 relative bg-[#FFFDF8] border border-[#E0DBCF]/50">
            <div className="absolute top-[-10px] left-4 h-[10px] px-2.5 bg-[#FFFDF8] rounded-t-sm border-t border-l border-r border-[#E0DBCF]/50 flex items-center">
              <span className="text-[8px] font-mono tracking-widest text-[#8A8474] uppercase">GUIDES</span>
            </div>
            <div className="p-2.5 bg-[#F7F4EC] rounded text-[#3E6259] w-10 h-10 flex items-center justify-center border border-[#E0DBCF]/20 mb-4">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold">Task-Based Guidance</h3>
            <p className="text-xs text-[#5B6B66] mt-1.5 leading-relaxed">
              Open bank accounts, apply for pension plans, or buy vehicles using personalized step checklists that flag which documents you still need to scan.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="folder-card pt-6 pb-6 px-5 relative bg-[#FFFDF8] border border-[#E0DBCF]/50">
            <div className="absolute top-[-10px] left-4 h-[10px] px-2.5 bg-[#FFFDF8] rounded-t-sm border-t border-l border-r border-[#E0DBCF]/50 flex items-center">
              <span className="text-[8px] font-mono tracking-widest text-[#8A8474] uppercase">EXPIRY</span>
            </div>
            <div className="p-2.5 bg-[#F7F4EC] rounded text-[#3E6259] w-10 h-10 flex items-center justify-center border border-[#E0DBCF]/20 mb-4">
              <Bell className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold">Visual Expiry Reminders</h3>
            <p className="text-xs text-[#5B6B66] mt-1.5 leading-relaxed">
              See document deadlines immediately inside your vault with status dots and borders. Send simple SMS notification links to family members.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="folder-card pt-6 pb-6 px-5 relative bg-[#FFFDF8] border border-[#E0DBCF]/50">
            <div className="absolute top-[-10px] left-4 h-[10px] px-2.5 bg-[#FFFDF8] rounded-t-sm border-t border-l border-r border-[#E0DBCF]/50 flex items-center">
              <span className="text-[8px] font-mono tracking-widest text-[#8A8474] uppercase">HOUSEHOLD</span>
            </div>
            <div className="p-2.5 bg-[#F7F4EC] rounded text-[#3E6259] w-10 h-10 flex items-center justify-center border border-[#E0DBCF]/20 mb-4">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold">Family Vaults</h3>
            <p className="text-xs text-[#5B6B66] mt-1.5 leading-relaxed">
              Store paper assets safely for aging parents, spouses, and children, enabling easy management of senior citizen saving schemes or educational profiles.
            </p>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS SECTION - Strictly sequential (Scan → Store → Ask) */}
      <div className="bg-[#FFFDF8] border border-[#E0DBCF]/45 max-w-5xl mx-auto rounded p-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono uppercase text-[#8A8474]">SIMPLE 3-STEP FLOW</span>
          <h2 className="font-serif text-2xl font-semibold">How DocMate Stays out of the way</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="text-center space-y-3 relative z-10">
            <div className="w-10 h-10 rounded-full bg-[#0E2A26] border border-[#E0DBCF] text-[#C9A227] flex items-center justify-center font-mono font-semibold mx-auto">
              1
            </div>
            <h3 className="font-serif font-semibold text-lg">Scan Simple Photo</h3>
            <p className="text-xs text-[#5B6B66] leading-relaxed">
              Hold your document under your camera. DocMate locks down raw files and extracts relevant registration details locally.
            </p>
          </div>

          <div className="text-center space-y-3 relative z-10">
            <div className="w-10 h-10 rounded-full bg-[#0E2A26] border border-[#E0DBCF] text-[#C9A227] flex items-center justify-center font-mono font-semibold mx-auto">
              2
            </div>
            <h3 className="font-serif font-semibold text-lg">Store Under Family Folders</h3>
            <p className="text-xs text-[#5B6B66] leading-relaxed">
              Paper slips receive visual status dots (green, amber, or red) representing validity, tucked behind secure finger lock verifications.
            </p>
          </div>

          <div className="text-center space-y-3 relative z-10">
            <div className="w-10 h-10 rounded-full bg-[#0E2A26] border border-[#E0DBCF] text-[#C9A227] flex items-center justify-center font-mono font-semibold mx-auto">
              3
            </div>
            <h3 className="font-serif font-semibold text-lg">Ask Quiet AI</h3>
            <p className="text-xs text-[#5B6B66] leading-relaxed">
              Ask about visa processes or loan eligibility. The integrated chat parses checklists to coordinate what files are missing.
            </p>
          </div>

          {/* Dotted connector lines for steps */}
          <div className="hidden md:block absolute top-5 left-[16.6%] right-[16.6%] h-0.5 border-t border-dashed border-[#E0DBCF]/60 z-0" />
        </div>
      </div>

      {/* CTA SECTION */}
      <div className="max-w-4xl mx-auto text-center py-8 px-4 space-y-6">
        <h2 className="font-serif text-3xl font-medium">Ready to secure your physical paperwork?</h2>
        <p className="text-sm text-[#5B6B66] max-w-md mx-auto">
          Take 2 minutes to scan Aadhaar, PAN, or health licenses, and establish secure biometric seals.
        </p>
        <button
          id="cta-get-started-btn"
          onClick={onGetStarted}
          className="h-11 px-8 rounded bg-[#3E6259] hover:bg-[#2C4942] text-[#FFFDF8] font-serif font-medium border border-[#2c4942] transition-colors cursor-pointer"
        >
          Begin Secure Vault Initialization
        </button>
      </div>
    </div>
  );
}
