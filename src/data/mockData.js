export const citizenCases = [
  { id: 'kulkarni', title: 'Kulkarni vs. Pune Municipal Corp.', cnr: 'MHPU01-004521-2025', status: 'Hearing Scheduled', nextHearing: '22 January 2027', court: 'District & Sessions Court, Pune' },
  { id: 'boundary', title: 'Property Boundary Clarification (Plot 42)', cnr: 'MHPU02-001894-2024', status: 'Order Awaited', nextHearing: '04 February 2027', court: 'Civil Court, Pune' },
  { id: 'pension', title: 'Active Senior Citizen Pension Appeal', cnr: 'MHPU01-009112-2025', status: 'Active', nextHearing: '18 February 2027', court: 'District Court, Pune' },
]

export const lawyerClients = [
  { name: 'Ramesh Kulkarni', caseTitle: 'Kulkarni vs. Pune Municipal Corp.', cnr: 'MHPU01-004521-2025', next: 'Next: 22 Jan 2027', id: 'kulkarni' },
  { name: 'Sunita Patil', caseTitle: 'Patil Family Partition Suit', cnr: 'MHPU03-002119-2024', next: 'Today, 2:00 PM', id: 'boundary' },
  { name: 'Harishchandra Joshi', caseTitle: 'Joshi vs. State Bank Pension Cell', cnr: 'MHPU01-007834-2025', next: 'Next: 29 Jan 2027', id: 'pension' },
]

export const reminders = [
  { id: 'whatsapp', label: 'WhatsApp Reminders', detail: 'Send hearing alerts to your WhatsApp number (+91 98765 43210).', enabled: true, icon: 'chat' },
  { id: 'sms', label: 'SMS Reminders', detail: 'Send standard text messages even if you do not have mobile internet.', enabled: true, icon: 'sms' },
  { id: 'three-days', label: 'Reminder 3 days before hearing', detail: 'Gives you enough time to prepare documents and plan travel.', enabled: true, icon: 'event' },
  { id: 'one-day', label: 'Reminder 1 day before hearing', detail: 'A final gentle reminder the morning before your court date.', enabled: true, icon: 'calendar_clock' },
  { id: 'changes', label: 'Notification when a hearing date changes', detail: 'Immediate alert if the court reschedules or postpones your hearing.', enabled: true, icon: 'notifications_active' },
]
