import React, { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Heart, ClipboardCheck, ArrowRight, ShieldCheck, Plus, Upload, Camera, X, FileText } from 'lucide-react';
import { FAMILY_MEMBERS } from '../mockData';
import { Document, FamilyMember } from '../types';
import DocumentCard from './DocumentCard';

interface FamilyVaultProps {
  documents: Document[];
  onAddDocument: (newDoc: Document) => void;
  onOpenDocument: (document: Document) => void;
}

export default function FamilyVault({ documents, onAddDocument, onOpenDocument }: FamilyVaultProps) {
  const [activeTab, setActiveTab] = useState<string>('self');
  const [showScanner, setShowScanner] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  // Scanner Form inputs
  const [scanDocName, setScanDocName] = useState('');
  const [scanDocType, setScanDocType] = useState<Document['type']>('Aadhaar');
  const [scanNumber, setScanNumber] = useState('');
  const [scanExpiry, setScanExpiry] = useState('');

  const currentMember = FAMILY_MEMBERS.find((m) => m.id === activeTab) || FAMILY_MEMBERS[0];

  // Get documents belonging to this family member
  const memberDocs = documents.filter((doc) => doc.ownerId === activeTab);

  // Handle mock scan saving for family member
  const handleAddNewDoc = (e: FormEvent) => {
    e.preventDefault();
    if (!scanDocName.trim()) return;

    const newDoc: Document = {
      id: `doc-scanned-${Date.now()}`,
      name: scanDocName,
      type: scanDocType,
      maskedNumber: scanNumber || 'XXXX XXXX 9982',
      ownerId: activeTab, // Auto-assign to current selected folder!
      status: scanExpiry ? 'warning' : 'valid',
      expiryDate: scanExpiry || undefined,
      daysToExpiry: scanExpiry ? 90 : undefined,
      scanDate: new Date().toISOString().split('T')[0],
      fields: [
        { label: 'Scanned Document Name', value: scanDocName },
        { label: 'Document Number', value: scanNumber || 'NUM-9982-AC0' },
        { label: 'Category', value: scanDocType },
        { label: 'File Scanned On', value: new Date().toLocaleDateString() },
        { label: 'Household Member Folder', value: currentMember.name },
        { label: 'Validation Proof', value: 'CLIENT_AES_LOCAL_SIGNED_OK' }
      ]
    };

    onAddDocument(newDoc);
    setShowScanner(false);
    
    // Clear form inputs
    setScanDocName('');
    setScanNumber('');
    setScanExpiry('');
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header and description */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-medium text-[#0E2A26] tracking-wide">
            Family Vault Hub
          </h2>
          <p className="text-xs text-[#5B6B66] mt-1">
            Safeguard and manage important household papers for physical proxy applications.
          </p>
        </div>

        <div className="bg-[#FFFDF8] border border-[#C9A227]/30 text-xs px-3.5 py-1.5 rounded text-[#C9A227] font-semibold flex items-center gap-1.5 self-start">
          <Heart className="w-3.5 h-3.5 fill-current" />
          Household Proxy Assistance Active
        </div>
      </div>

      {/* BIG TAB BUTTON CARDS (Accessible for seniors) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {FAMILY_MEMBERS.map((member) => {
          const isSelected = member.id === activeTab;
          const docCount = documents.filter((d) => d.ownerId === member.id).length;

          return (
            <button
              key={member.id}
              id={`family-tab-${member.id}`}
              onClick={() => setActiveTab(member.id)}
              className={`text-left p-4 rounded border transition-all cursor-pointer relative overflow-hidden ${
                isSelected
                  ? 'bg-[#0E2A26] text-[#FFFDF8] border-[#0E2A26] shadow-sm'
                  : 'bg-[#FFFDF8] hover:bg-[#F7F4EC] text-[#0E2A26] border-[#A8A296]/50'
              }`}
            >
              <div className="flex items-center gap-3">
                {/* Humanist big circular avatar design */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-serif text-sm font-semibold shrink-0 ${
                  isSelected ? 'bg-[#3E6259] text-[#C9A227]' : 'bg-[#F7F4EC] text-[#0E2A26] border border-[#A8A296]/30'
                }`}>
                  {member.avatarInitials}
                </div>
                <div>
                  <h4 className="font-serif font-medium text-sm sm:text-base leading-tight truncate">
                    {member.name.split(' ')[0]}
                  </h4>
                  <p className={`text-[11px] font-sans ${isSelected ? 'text-[#8A8474]' : 'text-[#8A8474]'}`}>
                    {member.relation}
                  </p>
                </div>
              </div>

              {/* Document counter count */}
              <div className="mt-4 flex items-center justify-between">
                <span className={`text-[10px] font-mono ${isSelected ? 'text-[#A8A296]' : 'text-[#8A8474]'}`}>
                  FOLDER FILES
                </span>
                <span className={`text-xs font-semibold font-mono ${
                  isSelected ? 'text-[#FFFDF8]' : 'text-[#0E2A26]'
                }`}>
                  {docCount} {docCount === 1 ? 'Scan' : 'Scans'}
                </span>
              </div>

              {/* Small accent bar */}
              {isSelected && (
                <div className="absolute left-0 bottom-0 top-0 w-1 bg-[#C9A227]" />
              )}
            </button>
          );
        })}
      </div>

      <hr className="border-[#E0DBCF]/40" />

      {/* MEMBER VAULT PREVIEW */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#FFFDF8] border border-[#E0DBCF]/45 p-4 rounded-t-sm gap-3">
          <div>
            <h3 className="font-serif text-lg font-medium text-[#0E2A26]">
              {currentMember.name}'s Credentials File
            </h3>
            <p className="text-xs text-[#5B6B66] mt-0.5">
              Securely stored under individual validation profiles.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono uppercase bg-[#F7F4EC] border border-[#E0DBCF]/30 px-2.5 py-1 rounded text-[#5B6B66]">
              RELATION: {currentMember.relation}
            </span>
            <button
              id={`add-doc-family-${currentMember.id}`}
              onClick={() => setShowScanner(true)}
              className="bg-[#0E2A26] hover:bg-[#1A3A36] text-[#FFFDF8] text-xs font-semibold px-3 py-1.5 rounded flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> Scan Document
            </button>
          </div>
        </div>

        {/* Member Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-7 pt-2">
          {/* Quick upload card inside the grid */}
          <div
            onClick={() => setShowScanner(true)}
            className="folder-card min-h-[178px] border-dashed border-2 border-[#E0DBCF] bg-[#FFFDF8]/30 flex flex-col items-center justify-center text-center p-5 cursor-pointer hover:border-[#3E6259] hover:bg-[#FFFDF8]/60 transition-all select-none relative group"
          >
            {/* Mock raised tab */}
            <div className="absolute top-[-12px] left-4 h-[12px] w-28 bg-[#F7F4EC] group-hover:bg-[#FFFDF8]/60 border-t border-l border-r border-[#E0DBCF]/60 rounded-t-sm flex items-center justify-center">
              <span className="text-[8px] font-mono tracking-wider text-[#8A8474]">+ FAMILY FOLDER</span>
            </div>

            <div className="bg-[#FFFDF8] p-3 rounded-full border border-[#E0DBCF]/40 text-[#3E6259] group-hover:scale-105 transition-transform">
              <Upload className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-base font-semibold text-[#0E2A26] mt-3">
              Scan to {currentMember.name}'s File
            </h4>
            <p className="text-xs text-[#8A8474] mt-1 pr-4 pl-4 leading-relaxed">
              Drag photo, PDF, or capture using camera sensor.
            </p>
          </div>

          {memberDocs.map((doc) => (
            <div key={doc.id}>
              <DocumentCard
                document={doc}
                onClick={() => onOpenDocument(doc)}
              />
            </div>
          ))}

          {memberDocs.length === 0 && (
            <div className="col-span-full py-12 text-center bg-[#FFFDF8] rounded border border-dashed border-[#E0DBCF] text-[#8A8474] px-4">
              <Users className="w-8 h-8 mx-auto text-[#E0DBCF] mb-2" />
              <p className="font-serif text-base font-semibold text-[#0E2A26]">No documents scanned yet</p>
              <p className="text-xs text-[#8A8474] mt-1 max-w-sm mx-auto leading-relaxed">
                Add {currentMember.name}'s Aadhaar, Passport, or Health covers using the Scan triggers in this Family Folder.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* SECURE SCANNING MODAL FLOW (Prefilled with currentMember owner) */}
      <AnimatePresence>
        {showScanner && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            {/* Backdrop click closes */}
            <div className="absolute inset-0" onClick={() => setShowScanner(false)} />

            <div className="relative w-full max-w-lg bg-[#FFFDF8] border-2 border-[#8A8474] rounded shadow-xl overflow-hidden z-10 p-6">
              <div className="flex items-center justify-between border-b border-[#E0DBCF]/30 pb-3 mb-4">
                <div>
                  <span className="font-serif text-lg font-medium text-[#0E2A26] block">Scan Document for {currentMember.name}</span>
                  <p className="text-[10px] text-[#8A8474] font-mono uppercase tracking-wider mt-0.5">VAULT DIRECT REPOSITORY</p>
                </div>
                <button
                  id="close-scanner-btn"
                  onClick={() => setShowScanner(false)}
                  className="p-1 rounded-full hover:bg-[#F7F4EC] transition-colors"
                >
                  <X className="w-5 h-5 text-[#8A8474]" />
                </button>
              </div>

              {/* Drag and Drop Mock Zone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setIsDragOver(false); alert("File received! DocMate is analyzing scan parameters with offline OCR algorithms..."); }}
                className={`border-2 border-dashed rounded p-6 text-center transition-all ${
                  isDragOver ? 'border-[#3E6259] bg-[#EAE6D8]' : 'border-[#E0DBCF]/60 bg-[#FFFDF8]'
                }`}
              >
                <div className="flex justify-center gap-3 mb-2">
                  <div className="p-2.5 rounded-full bg-[#F7F4EC] text-[#3E6259]">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div className="p-2.5 rounded-full bg-[#F7F4EC] text-[#3E6259]">
                    <Camera className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-sm font-semibold text-[#0E2A26]">Drag file here or use device camera</p>
                <p className="text-[11px] text-[#8A8474] mt-1">Directly encrypted into {currentMember.name}'s sandbox folder</p>
              </div>

              {/* Quick Metadata fields */}
              <form onSubmit={handleAddNewDoc} className="space-y-4 mt-5">
                <div>
                  <label className="block text-xs font-mono uppercase text-[#8A8474] mb-1">Document Name/Title</label>
                  <input
                    id="scan-name"
                    type="text"
                    required
                    placeholder="e.g. Ramesh's Aadhaar Scan"
                    value={scanDocName}
                    onChange={(e) => setScanDocName(e.target.value)}
                    className="w-full h-10 border border-[#E0DBCF] bg-[#FFFDF8] rounded px-3 text-sm focus:outline-[#3E6259]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#8A8474] mb-1">Document Type</label>
                    <select
                      id="scan-type"
                      value={scanDocType}
                      onChange={(e) => setScanDocType(e.target.value as Document['type'])}
                      className="w-full h-10 border border-[#E0DBCF] bg-[#FFFDF8] rounded px-3 text-sm focus:outline-[#3E6259]"
                    >
                      <option value="Aadhaar">Aadhaar</option>
                      <option value="PAN">PAN</option>
                      <option value="Passport">Passport</option>
                      <option value="Driving Licence">Driving Licence</option>
                      <option value="Insurance">Insurance</option>
                      <option value="Medical Records">Medical Records</option>
                      <option value="Education Certificates">Education Certificates</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#8A8474] mb-1">Folder Owner (Prefilled)</label>
                    <div className="w-full h-10 border border-[#E0DBCF] bg-[#F7F4EC] text-[#0E2A26] rounded px-3 text-sm flex items-center font-semibold">
                      {currentMember.name} ({currentMember.relation})
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#8A8474] mb-1">Document Number</label>
                    <input
                      id="scan-num"
                      type="text"
                      placeholder="e.g. 5564 9128 4402"
                      value={scanNumber}
                      onChange={(e) => setScanNumber(e.target.value)}
                      className="w-full h-10 border border-[#E0DBCF] bg-[#FFFDF8] rounded px-3 text-sm focus:outline-[#3E6259]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#8A8474] mb-1">Expiry Date (Optional)</label>
                    <input
                      id="scan-expiry"
                      type="date"
                      value={scanExpiry}
                      onChange={(e) => setScanExpiry(e.target.value)}
                      className="w-full h-10 border border-[#E0DBCF] bg-[#FFFDF8] rounded px-3 text-sm focus:outline-[#3E6259]"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-2 border-t border-[#E0DBCF]/25">
                  <button
                    type="button"
                    onClick={() => setShowScanner(false)}
                    className="h-10 px-4 rounded text-xs text-[#8A8474] hover:text-[#0E2A26] font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-10 px-5 bg-[#0E2A26] text-[#FFFDF8] rounded text-xs font-semibold hover:bg-[#1A3A36] transition-colors"
                  >
                    Save Encrypted Scan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
