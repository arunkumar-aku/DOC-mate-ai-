import { Document, TaskGuidanceItem, FamilyMember, ChatMessage } from './types';

export const FAMILY_MEMBERS: FamilyMember[] = [
  { id: 'self', name: 'Devendra Kumar', relation: 'Self', avatarInitials: 'DK' },
  { id: 'parents', name: 'Ramesh Kumar (Father)', relation: 'Parents', avatarInitials: 'RK' },
  { id: 'spouse', name: 'Sujata Kumar (Spouse)', relation: 'Spouse', avatarInitials: 'SK' },
  { id: 'children', name: 'Aarav Kumar (Son)', relation: 'Children', avatarInitials: 'AK' }
];

export const MOCK_DOCUMENTS: Document[] = [
  // --- SELF DOCUMENTS ---
  {
    id: 'doc-self-1',
    name: 'Aadhaar Card',
    type: 'Aadhaar',
    maskedNumber: 'XXXX XXXX 4821',
    ownerId: 'self',
    status: 'valid',
    scanDate: '2025-01-15',
    fields: [
      { label: 'Full Name', value: 'Devendra Kumar' },
      { label: 'Aadhaar Number', value: '4821 9901 4821' },
      { label: 'Date of Birth', value: '15/08/1962' },
      { label: 'Gender', value: 'Male' },
      { label: 'Address', value: 'H.No 142, Sector 15, Faridabad, Haryana, 121007' }
    ]
  },
  {
    id: 'doc-self-2',
    name: 'PAN Card',
    type: 'PAN',
    maskedNumber: 'XXXXX 9081 X',
    ownerId: 'self',
    status: 'valid',
    scanDate: '2025-01-16',
    fields: [
      { label: 'Name', value: 'DEVENDRA KUMAR' },
      { label: 'Father\'s Name', value: 'RAMESH KUMAR' },
      { label: 'Permanent Account Number', value: 'BPLPK 9081 Q' },
      { label: 'Date of Birth', value: '15/08/1962' }
    ]
  },
  {
    id: 'doc-self-3',
    name: 'Indian Passport',
    type: 'Passport',
    maskedNumber: 'XXXXX 451',
    expiryDate: '2026-08-03', // Expiring in ~45 days (given local time is June 19, 2026)
    daysToExpiry: 45,
    ownerId: 'self',
    status: 'warning', // Warning border / terracotta color
    scanDate: '2025-02-01',
    fields: [
      { label: 'Passport Number', value: 'Z 9831 451' },
      { label: 'Surname', value: 'KUMAR' },
      { label: 'Given Name(s)', value: 'DEVENDRA' },
      { label: 'Nationality', value: 'INDIAN' },
      { label: 'Place of Birth', value: 'DELHI' },
      { label: 'Date of Issue', value: '04/08/2016' },
      { label: 'Date of Expiry', value: '03/08/2026' }
    ]
  },
  {
    id: 'doc-self-4',
    name: 'Car Policy & Insurance',
    type: 'Insurance',
    maskedNumber: 'POL-XXX-918',
    expiryDate: '2026-06-25', // Expiring in 6 days (critical red)
    daysToExpiry: 6,
    ownerId: 'self',
    status: 'critical', // Critical red border
    scanDate: '2025-06-18',
    fields: [
      { label: 'Policy Holder', value: 'Devendra Kumar' },
      { label: 'Insurer', value: 'United India Insurance Co' },
      { label: 'Policy Number', value: 'POL-551-918-99' },
      { label: 'Vehicle Number', value: 'HR 29 AC 0411' },
      { label: 'Insured Declared Value', value: '₹4,50,000' },
      { label: 'Expiry Date', value: '25/06/2026' }
    ]
  },

  // --- PARENTS DOCUMENTS ---
  {
    id: 'doc-parent-1',
    name: 'Father Aadhaar Card',
    type: 'Aadhaar',
    maskedNumber: 'XXXX XXXX 1032',
    ownerId: 'parents',
    status: 'valid',
    scanDate: '2025-03-10',
    fields: [
      { label: 'Full Name', value: 'Ramesh Kumar' },
      { label: 'Aadhaar Number', value: '1032 5582 1032' },
      { label: 'Date of Birth', value: '10/01/1938' },
      { label: 'Address', value: 'H.No 142, Sector 15, Faridabad, Haryana, 121007' }
    ]
  },
  {
    id: 'doc-parent-2',
    name: 'Senior Citizen Medical Cover',
    type: 'Insurance',
    maskedNumber: 'MED-XXX-012',
    expiryDate: '2026-09-18', // ~90 days warning
    daysToExpiry: 91,
    ownerId: 'parents',
    status: 'valid',
    scanDate: '2025-09-19',
    fields: [
      { label: 'Primary Insured', value: 'Ramesh Kumar' },
      { label: 'Provider', value: 'Star Health Insurance' },
      { label: 'Policy Number', value: 'MED-771-012-10' },
      { label: 'Sum Insured', value: '₹5,000,000' },
      { label: 'Expiry Date', value: '18/09/2026' }
    ]
  },

  // --- SPOUSE DOCUMENTS ---
  {
    id: 'doc-spouse-1',
    name: 'Sujata Aadhaar Card',
    type: 'Aadhaar',
    maskedNumber: 'XXXX XXXX 8812',
    ownerId: 'spouse',
    status: 'valid',
    scanDate: '2025-01-20',
    fields: [
      { label: 'Full Name', value: 'Sujata Kumar' },
      { label: 'Aadhaar Number', value: '8812 4001 8812' },
      { label: 'Date of Birth', value: '22/11/1966' },
      { label: 'Address', value: 'H.No 142, Sector 15, Faridabad, Haryana, 121007' }
    ]
  },
  {
    id: 'doc-spouse-2',
    name: 'Spouse PAN Card',
    type: 'PAN',
    maskedNumber: 'XXXXX 7702 X',
    ownerId: 'spouse',
    status: 'valid',
    scanDate: '2025-01-22',
    fields: [
      { label: 'Name', value: 'SUJATA KUMAR' },
      { label: 'Father\'s Name', value: 'KESHAV CHANDRA' },
      { label: 'Permanent Account Number', value: 'AKPPK 7702 R' },
      { label: 'Date of Birth', value: '22/11/1966' }
    ]
  },
  {
    id: 'doc-spouse-3',
    name: 'Sujata Driving Licence',
    type: 'Driving Licence',
    maskedNumber: 'DL-XXXXX 5521',
    expiryDate: '2026-06-22', // Expiring in 3 days (critical red)
    daysToExpiry: 3,
    ownerId: 'spouse',
    status: 'critical',
    scanDate: '2025-01-24',
    fields: [
      { label: 'Licence Holder', value: 'SUJATA KUMAR' },
      { label: 'Licence Number', value: 'DL-122006005521' },
      { label: 'Valid Till', value: '22/06/2026' },
      { label: 'Authorized to Drive', value: 'LMV (Light Motor Vehicle)' }
    ]
  },

  // --- CHILDREN DOCUMENTS ---
  {
    id: 'doc-child-1',
    name: 'Aarav Secondary Marksheet',
    type: 'Education Certificates',
    maskedNumber: 'ROLL-XXXX-094',
    ownerId: 'children',
    status: 'valid',
    scanDate: '2025-05-10',
    fields: [
      { label: 'Student Name', value: 'Aarav Kumar' },
      { label: 'Board Name', value: 'CBSE Secondary School Examination' },
      { label: 'Roll Number', value: '21683094' },
      { label: 'Year', value: '2022' },
      { label: 'CGPA / Percentage', value: '94.2%' }
    ]
  }
];

export const MOCK_TASKS: TaskGuidanceItem[] = [
  {
    id: 'task-bank',
    title: 'Open Senior Citizen Saving Bank Account',
    icon: 'Landmark',
    description: 'Guidelines to open a high-yield Senior Citizen Savings Scheme (SCSS) or a savings bank account with simple offline verification helper checklists.',
    steps: [
      'Download and complete the SB-3 account opening application or visit the nearest bank branch.',
      'Affix passport-sized photos on the application form.',
      'Submit the required identity and age-proof documents for KYC verification.',
      'Deposit the initial funds (SCSS requires minimum ₹1,000, max ₹30 Lakhs).'
    ],
    requirements: [
      { id: 'req-bank-1', documentType: 'Aadhaar', description: 'Address and identity confirmation', isRequired: true },
      { id: 'req-bank-2', documentType: 'PAN', description: 'Mandatory for tax statements and transactions above ₹50,000', isRequired: true },
      { id: 'req-bank-3', documentType: 'Passport', description: 'Alternative ID if Aadhaar address is outdated', isRequired: false }
    ]
  },
  {
    id: 'task-passport',
    title: 'Apply for Fresh / Reissue Passport',
    icon: 'FileText',
    description: 'Process details to renew or issue an Indian Passport under normal or Tatkaal scheme.',
    steps: [
      'Register on the Passport Seva Online Portal and log in.',
      'Click "Apply for Fresh Passport/Reissue of Passport" link and fill the online form.',
      'Click "Pay and Schedule Appointment" to book your slot at the Passport Seva Kendra (PSK).',
      'Print the application receipt and carry original documents to the PSK on appointment day.'
    ],
    requirements: [
      { id: 'req-pass-1', documentType: 'Aadhaar', description: 'Proof of address and nationality', isRequired: true },
      { id: 'req-pass-2', documentType: 'PAN', description: 'Supporting financial signature or identity proof', isRequired: false },
      { id: 'req-pass-3', documentType: 'Birth Certificate' as any, description: 'Mandatory proof of date of birth if born after 26/01/1989', isRequired: true }
    ]
  },
  {
    id: 'task-loan',
    title: 'Apply for a Personal/Pensioner Loan',
    icon: 'IndianRupee',
    description: 'Simplify the verification process for senior citizen and family pension loans.',
    steps: [
      'Verify credit health scores or check eligibility thresholds for pensioner income.',
      'Compile historical proof of income tax returns or official pension disbursement files.',
      'Submit the physical application package along with verified original document photocopies.'
    ],
    requirements: [
      { id: 'req-loan-1', documentType: 'Aadhaar', description: 'Biometric verified identity record', isRequired: true },
      { id: 'req-loan-2', documentType: 'PAN', description: 'Linked tax history verification', isRequired: true },
      { id: 'req-loan-3', documentType: 'Insurance', description: 'Proof of life insurance policy for continuous coverage security', isRequired: false }
    ]
  },
  {
    id: 'task-vehicle',
    title: 'Buy and Register a New Vehicle',
    icon: 'Car',
    description: 'Get your physical file packet prepared for regional state RTO vehicle registration.',
    steps: [
      'Verify the sales invoice and temporary registration document issued by the auto dealer.',
      'Ensure valid motor insurance is activated (mandatory before driving on roads).',
      'Pay the road tax online at Vahan portal and schedule RTO inspection.'
    ],
    requirements: [
      { id: 'req-veh-1', documentType: 'Aadhaar', description: 'Permanent local address proof', isRequired: true },
      { id: 'req-veh-2', documentType: 'PAN', description: 'High-value transaction details link', isRequired: true },
      { id: 'req-veh-3', documentType: 'Insurance', description: 'Active motor cover document', isRequired: true }
    ]
  },
  {
    id: 'task-scheme',
    title: 'Apply for State PM-Kisan / Social Pension Scheme',
    icon: 'Shield',
    description: 'Guiding non-technical heads of households to secure monthly old-age or widow pensions.',
    steps: [
      'Download the State Social Welfare application form.',
      'Get the age or income certificate verified by local Revenue / Tehsil officer.',
      'Submit the completed dossier to the block office or municipal secretariat.'
    ],
    requirements: [
      { id: 'req-sch-1', documentType: 'Aadhaar', description: 'Direct Benefit Transfer (DBT) linked Aadhaar verification', isRequired: true },
      { id: 'req-sch-2', documentType: 'PAN', description: 'Secondary identity record', isRequired: false },
      { id: 'req-sch-3', documentType: 'Medical Records', description: 'Physiotherapy or age-related disability certificates if applicable', isRequired: false }
    ]
  }
];

export const SUGGESTED_QUESTIONS = [
  "When does my Passport expire?",
  "Which documents are missing to open a Bank Account?",
  "Find Ramesh Kumar's medical active cover",
  "How long is my Car Insurance valid?"
];

export const PRESEEDED_CONVERSATION: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'user',
    text: 'When does my passport expire?',
    timestamp: '11:40 AM'
  },
  {
    id: 'msg-2',
    sender: 'assistant',
    text: 'Your **Indian Passport** (masked: **XXXXX 451**) is scheduled to expire on **August 3, 2026**. That is in **45 days** from today.\n\nSince this is in the 30-90 days window, I have highlighted it with an amber indicator in your vault. I highly recommend updating your paperwork or applying for a digital reissue soon. Would you like me to show the step-by-step guidance for a Passport application?',
    timestamp: '11:40 AM'
  }
];
