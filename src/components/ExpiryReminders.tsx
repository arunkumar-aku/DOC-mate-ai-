import { motion } from 'motion/react';
import { Calendar, AlertTriangle, Clock, ArrowRight, BellRing, Bell, Check } from 'lucide-react';
import { MOCK_DOCUMENTS } from '../mockData';
import { Document } from '../types';

interface ExpiryRemindersProps {
  onOpenDocument: (document: Document) => void;
}

export default function ExpiryReminders({ onOpenDocument }: ExpiryRemindersProps) {
  // Extract and filter documents that have expiry dates
  const dynamicDocuments = MOCK_DOCUMENTS.filter((doc) => doc.expiryDate);

  // Sort by daysToExpiry ascending
  const sortedExpirations = [...dynamicDocuments].sort((a, b) => {
    return (a.daysToExpiry || 999) - (b.daysToExpiry || 999);
  });

  // Calculate urgency counts
  const criticalCount = sortedExpirations.filter((d) => d.status === 'critical').length;
  const warningCount = sortedExpirations.filter((d) => d.status === 'warning').length;

  const triggerSmsAlert = (docName: string, relativeLabel: string) => {
    alert(`Alert notification configured! SMS reminder sent to ${relativeLabel}'s linked phone number regarding ${docName} expiration.`);
  };

  const getOwnerLabel = (owner: string) => {
    switch (owner) {
      case 'self': return 'Devendra';
      case 'parents': return 'Ramesh Kumar';
      case 'spouse': return 'Sujata';
      case 'children': return 'Aarav';
      default: return 'Self';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div>
        <h2 className="font-serif text-3xl font-medium text-[#0E2A26] tracking-wide">
          Expiry Watch Calendar
        </h2>
        <p className="text-xs text-[#5B6B66] mt-1.5">
          Track upcoming official renewals with customized status seals and real-time reminders.
        </p>
      </div>

      {/* Urgency Summary Dashboard Widget */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#FFFDF8] border border-[#A32D2D]/30 p-4 rounded flex items-center gap-3.5 shadow-xs">
          <div className="p-3 bg-[#A32D2D]/10 rounded-full text-[#A32D2D]">
            <AlertTriangle className="w-5 h-5 fill-current" />
          </div>
          <div>
            <span className="block text-[10px] font-mono text-[#8A8474] uppercase">Critical Action</span>
            <span className="block text-xl font-serif font-semibold text-[#A32D2D]">{criticalCount} Files</span>
            <span className="block text-[11px] text-[#5B6B66] mt-0.5">Expires in less than 7 days</span>
          </div>
        </div>

        <div className="bg-[#FFFDF8] border border-[#E0997B]/30 p-4 rounded flex items-center gap-3.5 shadow-xs">
          <div className="p-3 bg-[#D85A30]/10 rounded-full text-[#D85A30]">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] font-mono text-[#8A8474] uppercase">Warning Scope</span>
            <span className="block text-xl font-serif font-semibold text-[#D85A30]">{warningCount} Files</span>
            <span className="block text-[11px] text-[#5B6B66] mt-0.5">Expires in 30 to 90 days</span>
          </div>
        </div>

        <div className="bg-[#FFFDF8] border border-[#E0DBCF]/30 p-4 rounded flex items-center gap-3.5 shadow-xs">
          <div className="p-3 bg-emerald-100 rounded-full text-[#639922]">
            <Check className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] font-mono text-[#8A8474] uppercase">Lifetime or Valid</span>
            <span className="block text-xl font-serif font-semibold text-[#0E2A26]">7 Files Clean</span>
            <span className="block text-[11px] text-[#5B6B66] mt-0.5">No immediate action needed</span>
          </div>
        </div>
      </div>

      {/* Reminders List sorted by urgency with exact design specifications */}
      <div className="bg-[#FFFDF8] border border-[#E0DBCF] rounded p-5 space-y-4">
        <div className="border-b border-[#E0DBCF]/30 pb-3 flex items-center justify-between">
          <span className="font-serif font-medium text-base text-[#0E2A26]">Urgent Renewal Timeline</span>
          <span className="text-[10px] font-mono text-[#8A8474] uppercase">SORTED BY CHRONOLOGICAL DEADLINE</span>
        </div>

        <div className="divide-y divide-[#E0DBCF]/20">
          {sortedExpirations.map((doc) => {
            const daysLeft = doc.daysToExpiry || 0;
            let statusStyle = '';
            let dotColor = '';
            let borderStyle = '';

            if (doc.status === 'critical') {
              statusStyle = 'text-[#A32D2D]';
              dotColor = 'bg-[#A32D2D]';
              borderStyle = 'border-l-4 border-[#A32D2D]';
            } else if (doc.status === 'warning') {
              statusStyle = 'text-[#D85A30]';
              dotColor = 'bg-[#D85A30]';
              borderStyle = 'border-l-4 border-[#E0997B]';
            } else {
              statusStyle = 'text-[#639922]';
              dotColor = 'bg-[#639922]';
              borderStyle = 'border-l-4 border-[#639922]';
            }

            return (
              <div
                key={doc.id}
                className={`py-4 px-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-[#F7F4EC]/30 ${borderStyle}`}
              >
                <div className="flex gap-3 items-start">
                  {/* Category Status Dot */}
                  <span className={`w-3 h-3 rounded-full ${dotColor} shrink-0 mt-1.5`} />

                  <div>
                    <h4
                      onClick={() => onOpenDocument(doc)}
                      className="font-serif font-semibold text-base text-[#0E2A26] hover:underline cursor-pointer flex items-center gap-2"
                    >
                      {doc.name}
                      <span className="text-[10px] font-mono font-normal uppercase bg-[#F7F4EC] border border-[#E0DBCF]/30 px-2 py-0.5 rounded text-[#5B6B66]">
                        {doc.type}
                      </span>
                    </h4>
                    
                    <p className="text-xs text-[#5B6B66] mt-1">
                      Belongs to: <strong>{getOwnerLabel(doc.ownerId)}</strong> • Masked Number: <span className="font-mono text-[11px]">{doc.maskedNumber}</span>
                    </p>

                    {/* Expiration warning statement using matching status color */}
                    <p className={`text-xs font-semibold mt-2 ${statusStyle}`}>
                      🔔 Expires in {daysLeft} days (Valid till {doc.expiryDate})
                    </p>
                  </div>
                </div>

                {/* Notification Trigger block for Accessibility */}
                <div className="flex sm:flex-col gap-2 items-end">
                  <button
                    id={`sms-btn-${doc.id}`}
                    onClick={() => triggerSmsAlert(doc.name, getOwnerLabel(doc.ownerId))}
                    className="text-xs border border-[#E0DBCF]/50 md:hover:border-[#3E6259] py-2 px-3.5 bg-[#FFFDF8] hover:bg-[#F7F4EC] rounded text-[#3E6259] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Bell className="w-3.5 h-3.5" />
                    Push Phone SMS
                  </button>
                  <button
                    id={`view-btn-${doc.id}`}
                    onClick={() => onOpenDocument(doc)}
                    className="text-xs bg-[#0E2A26] hover:bg-[#1A3A36] text-[#FFFDF8] py-2 px-4 rounded transition-colors border border-[#0e2a26] inline-flex items-center gap-1 cursor-pointer"
                  >
                    Open Document
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
