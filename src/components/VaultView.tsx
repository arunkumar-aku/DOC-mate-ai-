import React, { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Fingerprint, Upload, Plus, Camera, Filter, X, ShieldAlert, Sparkles, FileText } from 'lucide-react';
import { Document } from '../types';
import DocumentCard from './DocumentCard';

interface VaultViewProps {
  documents: Document[];
  onAddDocument: (newDoc: Document) => void;
  onOpenDocument: (document: Document) => void;
}

export default function VaultView({ documents, onAddDocument, onOpenDocument }: VaultViewProps) {
  const [filterType, setFilterType] = useState<string>('all');
  const [showScanner, setShowScanner] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  // Scanner Form inputs
  const [scanDocName, setScanDocName] = useState('');
  const [scanDocType, setScanDocType] = useState<Document['type']>('Aadhaar');
  const [scanNumber, setScanNumber] = useState('');
  const [scanOwner, setScanOwner] = useState<Document['ownerId']>('self');
  const [scanExpiry, setScanExpiry] = useState('');

  // Handle mock scan saving
  const handleAddNewDoc = (e: FormEvent) => {
    e.preventDefault();
    if (!scanDocName.trim()) return;

    // Simulate custom scanned document OCR parsing
    const newDoc: Document = {
      id: `doc-scanned-${Date.now()}`,
      name: scanDocName,
      type: scanDocType,
      maskedNumber: scanNumber || 'XXXX XXXX 9982',
      ownerId: scanOwner,
      status: scanExpiry ? 'warning' : 'valid',
      expiryDate: scanExpiry || undefined,
      daysToExpiry: scanExpiry ? 75 : undefined,
      scanDate: new Date().toISOString().split('T')[0],
      fields: [
        { label: 'Scanned Document Name', value: scanDocName },
        { label: 'Document Number', value: scanNumber || 'NUM-9982-AC0' },
        { label: 'Category', value: scanDocType },
        { label: 'File Scanned On', value: new Date().toLocaleDateString() },
        { label: 'Verification Signature', value: 'VERIFIED_MOCK_OCR_OK_2026' }
      ]
    };

    onAddDocument(newDoc);
    setShowScanner(false);
    
    // Clear form inputs
    setScanDocName('');
    setScanNumber('');
    setScanExpiry('');
  };

  // Filter list
  const filteredDocs = documents.filter((doc) => {
    if (filterType === 'all') return true;
    if (filterType === 'warning') return doc.status === 'warning';
    if (filterType === 'critical') return doc.status === 'critical';
    return doc.type === filterType;
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="font-serif text-3xl font-medium text-[#0E2A26] tracking-wide">
              Your Vault
            </h2>
            <span className="bg-[#0E2A26] text-[#FFFDF8] border border-[#3E6259] text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 self-center">
              <Lock className="w-3.5 h-3.5" /> Locked Vault Layer
            </span>
          </div>
          <p className="text-xs text-[#5B6B66] mt-1.5 font-sans">
            Displaying {filteredDocs.length} of {documents.length} secure scanned documents.
          </p>
        </div>

        {/* Categories / Urgency Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full no-scrollbar">
          <Filter className="w-4 h-4 text-[#8A8474] flex-shrink-0" />
          {[
            { id: 'all', label: 'All Paperwork' },
            { id: 'critical', label: '🔴 Urgent' },
            { id: 'warning', label: '🟡 Warning' },
            { id: 'Aadhaar', label: 'Aadhaar' },
            { id: 'PAN', label: 'PAN' },
            { id: 'Passport', label: 'Passport' },
            { id: 'Insurance', label: 'Insurance' }
          ].map((item) => (
            <button
              key={item.id}
              id={`filter-${item.id}`}
              onClick={() => setFilterType(item.id)}
              className={`text-xs px-3 py-1.5 rounded transition-all whitespace-nowrap cursor-pointer ${
                filterType === item.id
                  ? 'bg-[#EAE6D8] border border-[#8A8474] text-[#0E2A26] font-medium'
                  : 'bg-[#FFFDF8] hover:bg-[#F7F4EC] text-[#5B6B66] border border-[#A8A296]/30'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Vault Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-7 pt-2">
        {/* Dash Scan Document Card (add-new-action) */}
        <div
          onClick={() => setShowScanner(true)}
          className="folder-card min-h-[178px] border-dashed border-2 border-[#E0DBCF] bg-[#FFFDF8]/30 flex flex-col items-center justify-center text-center p-5 cursor-pointer hover:border-[#3E6259] hover:bg-[#FFFDF8]/60 transition-all select-none relative group"
        >
          {/* Mock raised tab */}
          <div className="absolute top-[-12px] left-4 h-[12px] w-20 bg-[#F7F4EC] group-hover:bg-[#FFFDF8]/60 border-t border-l border-r border-[#E0DBCF]/60 rounded-t-sm flex items-center justify-center">
            <span className="text-[8px] font-mono tracking-wider text-[#8A8474]">+ NEW SCAN</span>
          </div>

          <div className="bg-[#FFFDF8] p-3 rounded-full border border-[#E0DBCF]/40 text-[#3E6259] group-hover:scale-105 transition-transform">
            <Upload className="w-6 h-6" />
          </div>
          <h4 className="font-serif text-base font-semibold text-[#0E2A26] mt-3">
            Scan New Document File
          </h4>
          <p className="text-xs text-[#8A8474] mt-1 pr-4 pl-4 leading-relaxed">
            Drag photo PDF, or use camera scanning on tablet or phone.
          </p>
        </div>

        {/* Existing verified paperwork cards */}
        {filteredDocs.map((doc) => (
          <div key={doc.id}>
            <DocumentCard
              document={doc}
              onClick={() => onOpenDocument(doc)}
            />
          </div>
        ))}
      </div>

      {filteredDocs.length === 0 && (
        <div className="text-center py-12 bg-[#FFFDF8] rounded border border-[#E0DBCF]/50">
          <p className="font-serif text-lg text-[#0E2A26] font-medium">No results matches applied filter</p>
          <p className="text-sm text-[#8A8474]">Try clearing the search filter above or scan a new document folder.</p>
        </div>
      )}

      {/* Security Assurance Footer strip on the page */}
      <div className="bg-[#FFFDF8] border-t-2 border-[#C9A227]/30 border-b border-x border-[#E0DBCF]/50 rounded-b p-4 flex flex-col sm:flex-row items-center gap-3.5 self-center mt-6">
        <div className="bg-[#F7F4EC] p-3 rounded-full text-[#C9A227] shrink-0 border border-[#C9A227]/30">
          <Fingerprint className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs font-semibold text-[#0E2A26] flex items-center gap-1.5 uppercase font-mono tracking-wider">
            🔒 Protected by Local Signature Checks
          </span>
          <p className="text-xs text-[#5B6B66] leading-relaxed mt-1">
            Every document card holds masked metadata parameters locally. All raw content remains secure behind local cryptographic sandbox layers and zero-knowledge end-to-end decryption. DocMate never transmits physical scans onto third-party systems.
          </p>
        </div>
      </div>

      {/* SCANNING MODAL FLOW (Interactive mock file drop & form) */}
      <AnimatePresence>
        {showScanner && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            {/* Backdrop click closes */}
            <div className="absolute inset-0" onClick={() => setShowScanner(false)} />

            <div className="relative w-full max-w-lg bg-[#FFFDF8] border-2 border-[#8A8474] rounded shadow-xl overflow-hidden z-10 p-6">
              <div className="flex items-center justify-between border-b border-[#E0DBCF]/30 pb-3 mb-4">
                <span className="font-serif text-lg font-medium text-[#0E2A26]">Scan Document Wizard</span>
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
                onDrop={(e) => { e.preventDefault(); setIsDragOver(false); alert("File received! DocMate is analyzing image parameters..."); }}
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
                <p className="text-[11px] text-[#8A8474] mt-1">Supports PNG, JPG, or PDF file formats up to 10MB</p>
              </div>

              {/* Quick Metadata fields */}
              <form onSubmit={handleAddNewDoc} className="space-y-4 mt-5">
                <div>
                  <label className="block text-xs font-mono uppercase text-[#8A8474] mb-1">Document Name/Title</label>
                  <input
                    id="scan-name"
                    type="text"
                    required
                    placeholder="e.g. My Life Insurance"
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
                    <label className="block text-xs font-mono uppercase text-[#8A8474] mb-1">Vault Folder (Owner)</label>
                    <select
                      id="scan-owner"
                      value={scanOwner}
                      onChange={(e) => setScanOwner(e.target.value as Document['ownerId'])}
                      className="w-full h-10 border border-[#E0DBCF] bg-[#FFFDF8] rounded px-2 text-sm focus:outline-[#3E6259]"
                    >
                      <option value="self">Self (Devendra)</option>
                      <option value="parents">Parents (Ramesh)</option>
                      <option value="spouse">Spouse (Sujata)</option>
                      <option value="children">Children (Aarav)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#8A8474] mb-1">Document Number</label>
                    <input
                      id="scan-num"
                      type="text"
                      placeholder="e.g. 8831 9012 4018"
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
