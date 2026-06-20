import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, Landmark, FileText, IndianRupee, Car, Shield, ChevronRight, HelpCircle } from 'lucide-react';
import { MOCK_TASKS, MOCK_DOCUMENTS } from '../mockData';
import { TaskGuidanceItem, Document } from '../types';

export default function TaskGuidance() {
  const [selectedTaskId, setSelectedTaskId] = useState<string>(MOCK_TASKS[0].id);

  const selectedTask = MOCK_TASKS.find((t) => t.id === selectedTaskId) || MOCK_TASKS[0];

  // Helper to map string names to Lucide icons
  const renderTaskIcon = (iconName: string) => {
    switch (iconName) {
      case 'Landmark':
        return <Landmark className="w-5 h-5" />;
      case 'FileText':
        return <FileText className="w-5 h-5" />;
      case 'IndianRupee':
        return <IndianRupee className="w-5 h-5" />;
      case 'Car':
        return <Car className="w-5 h-5" />;
      case 'Shield':
        return <Shield className="w-5 h-5" />;
      default:
        return <HelpCircle className="w-5 h-5" />;
    }
  };

  // Check if user has a document of the required type
  const checkDocumentStatus = (docType: Document['type']) => {
    // Search user's documents (ownerId: 'self')
    const found = MOCK_DOCUMENTS.find(
      (doc) => doc.type === docType && doc.ownerId === 'self'
    );
    return {
      hasDoc: !!found,
      docDetails: found
    };
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans">
      {/* LEFT SIDE: Task List Selector */}
      <div className="lg:col-span-5 space-y-3">
        <div className="mb-4">
          <h3 className="font-serif text-lg font-medium text-[#0E2A26]">Task Library</h3>
          <p className="text-xs text-[#5B6B66] mt-0.5">Step-by-step companion guides for official applications.</p>
        </div>

        <div className="space-y-2">
          {MOCK_TASKS.map((task) => {
            const isSelected = task.id === selectedTaskId;
            // Calculate progress
            const totalRequired = task.requirements.filter(r => r.isRequired).length;
            const completedRequired = task.requirements.filter(r => {
              if (!r.isRequired) return false;
              const { hasDoc } = checkDocumentStatus(r.documentType);
              return hasDoc;
            }).length;

            return (
              <button
                key={task.id}
                id={`task-btn-${task.id}`}
                onClick={() => setSelectedTaskId(task.id)}
                className={`w-full text-left p-4 rounded border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0E2A26] text-[#FFFDF8] border-[#0E2A26] shadow-sm'
                    : 'bg-[#FFFDF8] hover:bg-[#F7F4EC] text-[#0E2A26] border-[#E0DBCF]/50'
                }`}
              >
                <div className="flex gap-3 items-center">
                  <div className={`p-2 rounded ${isSelected ? 'bg-[#3E6259] text-[#C9A227]' : 'bg-[#F7F4EC] text-[#3E6259]'}`}>
                    {renderTaskIcon(task.icon)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif font-medium text-[#0E2A26] dark:text-[#FFFDF8] text-sm leading-snug truncate">
                      {task.title}
                    </h4>
                    <p className={`text-[11px] mt-1 ${isSelected ? 'text-[#E0DBCF]' : 'text-[#8A8474]'}`}>
                      {completedRequired === totalRequired 
                        ? '✔️ All primary documents ready' 
                        : `Awaiting ${totalRequired - completedRequired} critical documents`
                      }
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 opacity-60 ${isSelected ? 'text-[#FFFDF8]' : 'text-[#0E2A26]'}`} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT SIDE: Task Requirement Analysis Sheet */}
      <div className="lg:col-span-7 bg-[#FFFDF8] border border-[#E0DBCF] rounded p-6 shadow-xs relative">
        {/* Custom Folder Tab Accent for Paper feel */}
        <div className="absolute top-0 right-10 bg-[#0E2A26] text-[#FFFDF8] px-4 py-1 text-[10px] uppercase font-mono rounded-b border-x border-b border-[#E0DBCF]/50">
          SECURE CHECKLIST
        </div>

        <div className="space-y-6">
          {/* Header Description */}
          <div>
            <div className="flex items-center gap-2 text-xs text-[#3E6259] mb-1">
              {renderTaskIcon(selectedTask.icon)}
              <span className="font-mono tracking-wider uppercase text-[10px]">GUIDED SEQUENCE</span>
            </div>
            <h2 className="font-serif text-2xl font-medium text-[#0E2A26] tracking-wide">
              {selectedTask.title}
            </h2>
            <p className="text-sm text-[#5B6B66] mt-2 leading-relaxed">
              {selectedTask.description}
            </p>
          </div>

          <hr className="border-[#E0DBCF]/40" />

          {/* REQUIRED DOCUMENTS CHECKLIST */}
          <div>
            <h3 className="font-serif text-base font-semibold text-[#0E2A26] mb-3 flex items-center gap-1.5">
              <span>Required Paperwork Verification</span>
            </h3>

            <div className="space-y-3">
              {selectedTask.requirements.map((req) => {
                const { hasDoc, docDetails } = checkDocumentStatus(req.documentType);
                
                return (
                  <div
                    key={req.id}
                    className={`p-3.5 rounded border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      hasDoc
                        ? 'bg-[#F2F7ED] border-[#C2DBB0] text-[#0E2A26]'
                        : req.isRequired
                        ? 'bg-[#FDF5F2] border-[#E0997B] text-[#0E2A26]'
                        : 'bg-[#FFFDF8] border-[#E0DBCF]/40 text-[#5B6B66]'
                    }`}
                  >
                    <div className="flex gap-3 items-start">
                      <div className="mt-0.5 shrink-0">
                        {hasDoc ? (
                          <CheckCircle2 className="w-5 h-5 text-[#639922]" />
                        ) : req.isRequired ? (
                          <AlertCircle className="w-5 h-5 text-[#D85A30]" />
                        ) : (
                          <HelpCircle className="w-5 h-5 text-[#8A8474]" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{req.documentType}</span>
                          {req.isRequired ? (
                            <span className="text-[9px] font-mono tracking-wider uppercase px-1.5 py-0.5 bg-[#A32D2D] text-[#FFFDF8] rounded">
                              Required
                            </span>
                          ) : (
                            <span className="text-[9px] font-mono tracking-wider uppercase px-1.5 py-0.5 bg-[#F7F4EC] text-[#8A8474] rounded border border-[#E0DBCF]/40">
                              Optional
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#5B6B66] mt-1 leading-snug">
                          {req.description}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      {hasDoc ? (
                        <div className="text-xs">
                          <span className="font-mono text-[#8A8474]">Found: </span>
                          <span className="font-semibold text-[#639922] underline">{docDetails?.maskedNumber}</span>
                        </div>
                      ) : (
                        <div className="text-xs text-[#D85A30] font-sans font-medium">
                          {req.isRequired ? 'Missing - Please Scan' : 'Optional document missing'}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <hr className="border-[#E0DBCF]/40" />

          {/* APPLICATION SEQUENCE */}
          <div>
            <h3 className="font-serif text-base font-semibold text-[#0E2A26] mb-3">
              Plain-Language Action Sequence
            </h3>
            
            <div className="relative border-l border-[#E0DBCF]/50 pl-5 space-y-5 ml-2.5">
              {selectedTask.steps.map((step, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline point */}
                  <span className="absolute -left-[29px] top-0.5 w-4 h-4 bg-[#0E2A26] border border-[#FFFDF8] rounded-full flex items-center justify-center text-[9px] text-[#FFFDF8] font-mono">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-[#0E2A26] leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
