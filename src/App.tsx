import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FolderLock, 
  Sparkles, 
  CheckSquare, 
  Users, 
  Bell, 
  User, 
  Lock, 
  LogOut, 
  ShieldCheck, 
  HeartHandshake, 
  Eye, 
  FileLock2, 
  HelpCircle,
  Menu,
  Phone,
  Bookmark
} from 'lucide-react';

import { Document } from './types';
import { MOCK_DOCUMENTS } from './mockData';

// Subcomponents
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import VaultView from './components/VaultView';
import AIAssistant from './components/AIAssistant';
import TaskGuidance from './components/TaskGuidance';
import FamilyVault from './components/FamilyVault';
import ExpiryReminders from './components/ExpiryReminders';
import DocumentDetailModal from './components/DocumentDetailModal';

export default function App() {
  const [view, setView] = useState<'landing' | 'auth' | 'dashboard'>('landing');
  const [activeTab, setActiveTab] = useState<'vault' | 'assistant' | 'tasks' | 'family' | 'reminders' | 'profile'>('vault');
  const [documents, setDocuments] = useState<Document[]>(MOCK_DOCUMENTS);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle adding custom scanned docs
  const handleAddDocument = (newDoc: Document) => {
    setDocuments((prev) => [newDoc, ...prev]);
  };

  // Helper navigate helper that locks detail
  const handleOpenDoc = (doc: Document) => {
    setSelectedDoc(doc);
  };

  const handleOpenDocById = (docId: string) => {
    const doc = documents.find(d => d.id === docId);
    if (doc) setSelectedDoc(doc);
  };

  // Profile View Card details
  const renderProfileTab = () => {
    return (
      <div className="max-w-2xl mx-auto bg-[#FFFDF8] border border-[#E0DBCF] rounded p-6 space-y-6 font-sans text-[#0E2A26]">
        {/* Profile Card Header */}
        <div className="flex flex-col sm:flex-row items-center gap-5 pb-5 border-b border-[#E0DBCF]/30">
          <div className="w-16 h-16 rounded-full bg-[#0E2A26] border-2 border-[#C9A227] flex items-center justify-center font-serif text-2xl text-[#C9A227] font-semibold">
            DK
          </div>
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-2xl font-medium">Devendra Kumar</h3>
            <p className="text-xs text-[#5B6B66] mt-0.5">Primary Cabinet Holder • Age: 64 years</p>
            <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#FFFDF8] border border-[#639922]/40 rounded text-[10px] text-[#639922] font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 fill-current" />
              Verified Digital Identity
            </div>
          </div>
        </div>

        {/* Profile Detail Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="border-b border-[#F7F4EC] pb-2">
            <span className="block text-[10px] font-mono text-[#8A8474] uppercase">Mobile Number</span>
            <span className="block text-sm font-medium">+91 98765 48102</span>
          </div>

          <div className="border-b border-[#F7F4EC] pb-2">
            <span className="block text-[10px] font-mono text-[#8A8474] uppercase">Support Contact Link</span>
            <span className="block text-sm font-medium">Sujata Kumar (Spouse proxy linked)</span>
          </div>

          <div className="border-b border-[#F7F4EC] pb-2">
            <span className="block text-[10px] font-mono text-[#8A8474] uppercase">Regional Location Code</span>
            <span className="block text-sm font-medium">Faridabad, Haryana, IN</span>
          </div>

          <div className="border-b border-[#F7F4EC] pb-2">
            <span className="block text-[10px] font-mono text-[#8A8474] uppercase">Secure Cabinet Backup Status</span>
            <span className="block text-xs text-[#639922] font-semibold">ONLINE BACKUP SYNC OK (2026-06-19)</span>
          </div>
        </div>

        {/* Security Seals & Client specifications */}
        <div className="p-4 bg-[#F7F4EC] border border-[#E0DBCF]/30 rounded space-y-3">
          <h4 className="font-serif font-semibold text-sm">Security & Privacy Governance</h4>
          <p className="text-xs text-[#5B6B66] leading-relaxed">
            DocMate stores every document locally in a secure container box utilizing AES-256 GCM client-side encryption. The cloud never holds your raw scans or biometric descriptors; everything performs strictly in-browser for complete zero-knowledge integrity.
          </p>
          <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-[#8A8474]">
            <span className="px-2 py-0.5 bg-[#FFFDF8] rounded border border-[#E0DBCF]/30 font-semibold">[ AES-256 DECRYPTOR ACTIVE ]</span>
            <span className="px-2 py-0.5 bg-[#FFFDF8] rounded border border-[#E0DBCF]/30 font-semibold">[ ZERO CLOUD FOOTPRINT ]</span>
          </div>
        </div>

        {/* Log Out action */}
        <div className="pt-4 flex justify-between items-center border-t border-[#E0DBCF]/30">
          <p className="text-xs text-[#8A8474]">Need to log out from this session?</p>
          <button
            id="profile-logout-btn"
            onClick={() => setView('landing')}
            className="flex items-center gap-1.5 text-xs text-[#A32D2D] md:hover:text-red-700 font-semibold border border-dashed border-[#A32D2D]/30 py-2 px-4 rounded hover:bg-[#A32D2D]/5 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Safely Lock & Exit Cabinet
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#0E2A26] flex flex-col selection:bg-[#3E6259] selection:text-[#FFFDF8]">
      
      {/* 1. APP BAR HEADER */}
      <header className="sticky top-0 z-40 bg-[#0E2A26] text-[#FFFDF8] border-b border-[#3E6259] py-3 px-4 sm:px-6 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Name */}
          <div 
            onClick={() => view !== 'dashboard' && setView('landing')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="bg-[#3E6259] p-1.5 rounded-full text-[#C9A227] border border-[#C9A227]/20">
              <FileLock2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-medium tracking-wide">DocMate AI</span>
              <span className="hidden sm:inline-block text-[9px] font-mono text-[#E0DBCF] ml-2 tracking-wider">SECURE DIGITAL CABINET</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Header Right */}
            {view === 'landing' && (
              <button
                id="header-signin-btn"
                onClick={() => setView('auth')}
                className="text-xs bg-[#3E6259] md:hover:bg-[#2C4942] text-[#FFFDF8] py-2 px-4 rounded border border-[#C9A227]/30 transition-colors cursor-pointer"
              >
                Sign In to Vault
              </button>
            )}

            {view === 'auth' && (
              <button
                id="header-landing-btn"
                onClick={() => setView('landing')}
                className="text-xs text-[#E0DBCF] hover:text-[#FFFDF8] py-1.5 hover:underline flex items-center gap-1 cursor-pointer"
              >
                Back to Welcome Screen
              </button>
            )}

            {view === 'dashboard' && (
              <div className="flex items-center gap-3">
                {/* Gold lock status tag for trust */}
                <div className="hidden md:flex items-center gap-1 text-[10px] bg-[#C9A227]/10 text-[#C9A227] px-2.5 py-1 rounded border border-[#C9A227]/30 font-semibold font-mono">
                  <Lock className="w-3 h-3" /> E2E CRYPTO OK
                </div>

                {/* Quick Devendra Kumar indicator */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#3E6259] text-[#FFFDF8] border border-[#C9A227]/40 flex items-center justify-center font-serif text-xs font-semibold">
                    DK
                  </div>
                  <span className="hidden sm:inline-block text-xs font-semibold text-[#FFFDF8] max-w-[120px] truncate">
                    Devendra Kumar
                  </span>
                </div>

                <button
                  id="header-logout-btn"
                  onClick={() => setView('landing')}
                  className="p-1.5 hover:bg-[#3E6259] rounded-full text-[#E0DBCF] hover:text-[#FFFDF8] transition-all cursor-pointer"
                  title="Lock Vault & Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 2. CHOOSE PRIMARY MAIN PANEL VIEW */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {view === 'landing' && (
          <LandingPage onGetStarted={() => setView('auth')} />
        )}

        {view === 'auth' && (
          <div className="py-10">
            <AuthPage onAuthSuccess={() => { setView('dashboard'); setActiveTab('vault'); }} />
          </div>
        )}

        {view === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* DESKTOP SIDEBAR NAVIGATION (hidden on mobile) */}
            <aside className="hidden lg:block lg:col-span-3 bg-[#FFFDF8] border border-[#E0DBCF] rounded p-5 space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A8474]">Folders & Tools</span>
                <p className="text-xs text-[#5B6B66]">Manage documents, AI assistance, and checklists.</p>
              </div>

              <nav className="space-y-1.5">
                {[
                  { id: 'vault', label: 'Document Vault', icon: FolderLock },
                  { id: 'assistant', label: 'AI Chat Advisor', icon: Sparkles },
                  { id: 'tasks', label: 'Task Checklists', icon: CheckSquare },
                  { id: 'family', label: 'Family Sub-folders', icon: Users },
                  { id: 'reminders', label: 'Expiry Reminders', icon: Bell },
                  { id: 'profile', label: 'Cabinet Profile', icon: User }
                ].map((tab) => {
                  const IconComponent = tab.icon;
                  const isActive = activeTab === tab.id;

                  // Add notification badge to reminders
                  const hasCritical = documents.some(d => d.expiryDate && d.status === 'critical');

                  return (
                    <button
                      key={tab.id}
                      id={`sidebar-nav-${tab.id}`}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded text-sm text-left transition-all font-medium cursor-pointer ${
                        isActive
                          ? 'bg-[#0E2A26] text-[#FFFDF8] font-semibold shadow-xs'
                          : 'text-[#5B6B66] hover:bg-[#F7F4EC] hover:text-[#0E2A26]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <IconComponent className={`w-4.5 h-4.5 ${isActive ? 'text-[#C9A227]' : 'text-[#8A8474]'}`} />
                        <span>{tab.label}</span>
                      </div>

                      {tab.id === 'reminders' && hasCritical && (
                        <span className="w-2 h-2 rounded-full bg-[#A32D2D] animate-ping" />
                      )}
                    </button>
                  );
                })}
              </nav>

              <hr className="border-[#E0DBCF]/30" />

              {/* Offline physical security seal reminder */}
              <div className="bg-[#F7F4EC] p-3.5 rounded border border-[#E0DBCF]/40 text-[11px] text-[#5B6B66] leading-relaxed">
                <div className="font-semibold text-[#0E2A26] flex items-center gap-1 mb-1 font-mono uppercase">
                  <ShieldCheck className="w-4 h-4 text-[#C9A227]" /> Offline Trust
                </div>
                Your cabinet processes scans locally. Unused files remain encrypted inside your secure sandbox and are never forwarded to central storage pools.
              </div>
            </aside>

            {/* MAIN ACTIVE SUBVIEW AREA */}
            <div className="lg:col-span-9 space-y-6">
              
              {/* MOBILE TABLET TAB SELECTOR BAR (displays only below lg widths) */}
              <div className="lg:hidden bg-[#FFFDF8] border border-[#E0DBCF] rounded p-2 overflow-x-auto flex gap-2 no-scrollbar scroll-smooth">
                {[
                  { id: 'vault', label: 'Vault', icon: FolderLock },
                  { id: 'assistant', label: 'Chat Help', icon: Sparkles },
                  { id: 'tasks', label: 'Tasks', icon: CheckSquare },
                  { id: 'family', label: 'Family', icon: Users },
                  { id: 'reminders', label: 'Expiry', icon: Bell },
                  { id: 'profile', label: 'Profile', icon: User }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      id={`mobile-nav-${tab.id}`}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded text-xs whitespace-nowrap font-medium transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#0E2A26] text-[#FFFDF8] font-semibold'
                          : 'bg-[#F7F4EC] text-[#5B6B66] border border-[#E0DBCF]/30'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* RENDER THE ACTUAL CONTENT SUB-PAGES */}
              <div className="min-h-[500px]">
                {activeTab === 'vault' && (
                  <VaultView
                    documents={documents}
                    onAddDocument={handleAddDocument}
                    onOpenDocument={handleOpenDoc}
                  />
                )}

                {activeTab === 'assistant' && (
                  <AIAssistant onOpenDocument={handleOpenDocById} />
                )}

                {activeTab === 'tasks' && (
                  <TaskGuidance />
                )}

                {activeTab === 'family' && (
                  <FamilyVault
                    documents={documents}
                    onAddDocument={handleAddDocument}
                    onOpenDocument={handleOpenDoc}
                  />
                )}

                {activeTab === 'reminders' && (
                  <ExpiryReminders onOpenDocument={handleOpenDoc} />
                )}

                {activeTab === 'profile' && renderProfileTab()}
              </div>

            </div>

          </div>
        )}

      </main>

      {/* 3. FOOTER */}
      <footer className="bg-[#FFFDF8] border-t border-[#E0DBCF]/40 py-6 px-4 mt-12 text-center text-xs text-[#8A8474] font-sans">
        <div className="max-w-7xl mx-auto space-y-2">
          <p className="font-serif font-medium text-[#0E2A26]">
            DocMate AI — A Calm Household Proof Companion
          </p>
          <p className="max-w-md mx-auto text-[11px] leading-relaxed">
            Designed as an intuitive, highly accessible paper organizer. All security verifications, biometric checks, and envelope encryption decodes execute inside your local device cache.
          </p>
          <p className="text-[10px] text-[#E0DBCF] pt-1">
            © 2026 DocMate Personal Archive Foundation. ISO-27001 Cryptographic Standards Parity.
          </p>
        </div>
      </footer>

      {/* 4. DOCUMENT DETAIL PRIVACY VIEWER MODAL */}
      <DocumentDetailModal
        document={selectedDoc}
        onClose={() => setSelectedDoc(null)}
      />

    </div>
  );
}
