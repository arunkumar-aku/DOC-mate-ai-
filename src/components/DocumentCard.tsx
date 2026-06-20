import React from 'react';
import { ShieldAlert, Calendar, User, Eye, Lock } from 'lucide-react';
import { Document } from '../types';

interface DocumentCardProps {
  document: Document;
  onClick: () => void;
}

export default function DocumentCard({ document, onClick }: DocumentCardProps) {
  // Determine border and status colors based on the design language requirements
  let borderStyle = 'border-[0.5px] border-[#E0DBCF]';
  let dotColor = 'bg-[#639922]'; // Green default
  let expiryTextColor = 'text-[#5B6B66]';

  if (document.status === 'warning') {
    borderStyle = 'border-[1.5px] border-[#E0997B]'; // 1.5px amber/terracotta border
    dotColor = 'bg-[#D85A30]';
    expiryTextColor = 'text-[#D85A30]';
  } else if (document.status === 'critical') {
    borderStyle = 'border-[1.5px] border-[#A32D2D]'; // 1.5px crimson border
    dotColor = 'bg-[#A32D2D]';
    expiryTextColor = 'text-[#A32D2D]';
  }

  // Get human relative relation label
  const getOwnerLabel = (owner: string) => {
    switch (owner) {
      case 'self': return 'Self (Devendra)';
      case 'parents': return 'Father (Ramesh)';
      case 'spouse': return 'Spouse (Sujata)';
      case 'children': return 'Son (Aarav)';
      default: return 'Self';
    }
  };

  return (
    <div
      onClick={onClick}
      className={`folder-card pt-4 pb-5 px-5 select-none relative bg-[#FFFDF8] cursor-pointer hover:translate-y-[-2px] transition-all hover:bg-[#FFFDF8]/90 ${borderStyle}`}
    >
      {/* Folder Tab Cutout Styling */}
      <div className="absolute top-[-12px] left-4 h-[12px] px-3 bg-[#FFFDF8] rounded-t-sm border-t border-l border-r border-[#E0DBCF] flex items-center">
        <span className="text-[9px] font-mono tracking-widest text-[#5B6B66] uppercase font-semibold">
          {document.type}
        </span>
      </div>

      {/* Status Dot in top-right */}
      <div className="absolute top-2.5 right-3.5 flex items-center gap-1.5">
        <span className="text-[9px] font-mono text-[#8A8474]">STATUS</span>
        <span className={`w-2.5 h-2.5 rounded-full ${dotColor} inline-block`} />
      </div>

      {/* Main card details */}
      <div className="mt-2 space-y-3.5">
        <div>
          <h4 className="font-serif text-[17px] font-medium text-[#0E2A26] leading-tight mt-1">
            {document.name}
          </h4>
          <span className="inline-block text-[10px] text-[#E0DBCF] font-mono mt-0.5">
            MEMBER: {getOwnerLabel(document.ownerId)}
          </span>
        </div>

        {/* Masked credentials numbers: letter-spaced sans, muted color */}
        <div className="bg-[#F7F4EC] p-2.5 rounded border border-[#E0DBCF]/20 flex justify-between items-center">
          <span className="font-mono tracking-wider text-xs text-[#5B6B66] font-semibold">
            {document.maskedNumber}
          </span>
          <span className="text-[10px] font-mono text-[#8A8474] flex items-center gap-1">
            <Lock className="w-3 h-3 text-[#E0DBCF]" /> Encrypted
          </span>
        </div>

        {/* Expiry text */}
        <div className="flex items-center justify-between text-xs pt-1.5 border-t border-[#F7F4EC]">
          {document.expiryDate ? (
            <div className={`flex items-center gap-1.5 ${expiryTextColor} font-medium`}>
              <Calendar className="w-3.5 h-3.5" />
              <span>
                {document.status === 'valid' ? `Valid through ${document.expiryDate}` : `Expires in ${document.daysToExpiry} days`}
              </span>
            </div>
          ) : (
            <div className="text-[#8A8474] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#E0DBCF]" />
              <span>Lifetime Validity</span>
            </div>
          )}
          
          {/* Accent Gold/Brass Security Seal Component (our single precious accent element #C9A227) */}
          <div className="flex items-center gap-1 text-[10px] font-semibold text-[#C9A227] select-none bg-[#C9A227]/5 px-1.5 py-0.5 rounded border border-[#C9A227]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
            SEAL
          </div>
        </div>
      </div>
    </div>
  );
}
