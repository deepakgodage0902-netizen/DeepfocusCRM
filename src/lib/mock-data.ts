import { Project, Client, DailyReport, User, ProjectType, ProjectHold, RevisionTask, Invoice, Expense } from './types';

export const currentUser: User = {
  userId: 'A1',
  name: 'Admin User',
  email: 'admin@focusflow.com',
  phone: '9998887776',
  role: 'Admin',
  status: 'Active',
  createdDate: '2023-01-01',
};

export const mockUsers: User[] = [
  {
    userId: 'A1',
    name: 'Admin User',
    email: 'admin@focusflow.com',
    phone: '9998887776',
    role: 'Admin',
    status: 'Active',
    createdDate: '2023-01-01',
  },
  {
    userId: 'E1',
    name: 'Rohan Editor',
    email: 'rohan@focusflow.com',
    phone: '9876543210',
    role: 'Editor',
    status: 'Active',
    createdDate: '2023-02-15',
  },
  {
    userId: 'E2',
    name: 'Anjali Editor',
    email: 'anjali@focusflow.com',
    phone: '9876543211',
    role: 'Editor',
    status: 'Active',
    createdDate: '2023-03-20',
  },
];

export const mockProjectTypes: ProjectType[] = [
  {
    typeId: 'pt1',
    typeName: 'Trailer',
    defaultPrice: 5000,
    defaultEditingDays: 3,
    description: 'High energy cinematic trailers',
    isActive: true,
    createdDate: '2023-01-01',
  },
  {
    typeId: 'pt2',
    typeName: 'Podcast',
    defaultPrice: 8000,
    defaultEditingDays: 5,
    description: 'Full length multi-cam podcast editing',
    isActive: true,
    createdDate: '2023-01-01',
  },
];

export const mockClients: Client[] = [
  {
    clientId: 'c1',
    clientName: 'Netflix India',
    companyName: 'Netflix Entertainment Services India LLP',
    phone: '1234567890',
    email: 'contact@netflix.com',
    address: 'Bandra-Kurla Complex, Mumbai, India',
    billingType: 'Per Project',
    createdDate: '2023-05-10',
  },
  {
    clientId: 'c2',
    clientName: 'Prime Video',
    companyName: 'Amazon India',
    phone: '0987654321',
    email: 'ops@amazon.in',
    address: 'Bengaluru, India',
    billingType: 'Monthly Retainer',
    createdDate: '2023-06-12',
  },
];

export const mockProjects: Project[] = [
  {
    projectId: 'DFP0001',
    projectName: 'Sacred Games S3 Trailer',
    clientId: 'c1',
    clientName: 'Netflix India',
    projectType: 'Trailer',
    assignedEditor: 'E1',
    priority: 'Urgent',
    status: 'In Progress',
    startDate: '2024-05-20',
    estimatedDays: 3,
    deadlineDate: '2024-05-25',
    createdBy: 'u1',
    createdDate: '2024-05-19',
    updatedDate: '2024-05-20',
    defaultPrice: 5000,
    projectValue: 7500,
    advanceReceived: 3000,
    balanceDue: 4500,
    revisionLimit: 3,
    usedRevisions: 1,
    hardDiskName: 'HD_RED_01',
    rawFootageLocation: '/Volumes/HD_RED_01/SACRED_GAMES/RAW',
    projectFileLocation: '/Volumes/HD_RED_01/SACRED_GAMES/PROJECTS',
    finalExportLocation: '/Volumes/HD_RED_01/SACRED_GAMES/EXPORTS',
    googleDriveLink: 'https://drive.google.com/sample',
  },
  {
    projectId: 'DFP0002',
    projectName: 'Modern Love Podcast Ep 12',
    clientId: 'c1',
    clientName: 'Netflix India',
    projectType: 'Podcast',
    assignedEditor: 'E2',
    priority: 'Normal',
    status: 'Correction',
    startDate: '2024-05-15',
    estimatedDays: 5,
    deadlineDate: '2024-05-22',
    createdBy: 'u1',
    createdDate: '2024-05-14',
    updatedDate: '2024-05-20',
    defaultPrice: 8000,
    projectValue: 8000,
    advanceReceived: 8000,
    balanceDue: 0,
    revisionLimit: 2,
    usedRevisions: 2,
    hardDiskName: 'HD_BLUE_04',
    rawFootageLocation: '/Volumes/HD_BLUE_04/PODCAST/RAW',
    projectFileLocation: '/Volumes/HD_BLUE_04/PODCAST/PROJECTS',
    finalExportLocation: '/Volumes/HD_BLUE_04/PODCAST/EXPORTS',
    googleDriveLink: 'https://drive.google.com/sample2',
  },
];

export const mockDailyReports: DailyReport[] = [
  {
    reportId: 'dr1',
    projectId: 'DFP0001',
    projectName: 'Sacred Games S3 Trailer',
    editorId: 'E1',
    editorName: 'Rohan Editor',
    date: '2024-05-20',
    hoursWorked: 8,
    workDone: 'Imported 4K raw footage. Audio sync completed for A-roll. Rough cut started.',
    status: 'In Progress',
  },
  {
    reportId: 'dr2',
    projectId: 'DFP0001',
    projectName: 'Sacred Games S3 Trailer',
    editorId: 'E1',
    editorName: 'Rohan Editor',
    date: '2024-05-21',
    hoursWorked: 6,
    workDone: 'Color grading applied to first 30 seconds. Sound design for transitions completed.',
    status: 'In Progress',
  },
];

export const mockProjectHolds: ProjectHold[] = [
  {
    holdId: 'h1',
    projectId: 'DFP0002',
    editorId: 'E2',
    holdStartDate: '2024-05-18',
    reason: 'Waiting Assets',
    notes: 'Missing B-roll for scene 4. Client informed.',
    totalHoldDays: 2,
    status: 'Active',
  }
];

export const mockRevisionTasks: RevisionTask[] = [
  {
    revisionId: 'rev1',
    projectId: 'DFP0002',
    projectName: 'Modern Love Podcast Ep 12',
    revisionNumber: 2,
    assignedEditor: 'E2',
    requestDate: '2024-05-19',
    status: 'Pending',
    notes: 'Fix audio dip at 04:20. Adjust subtitle color to white.',
  }
];

export const mockInvoices: Invoice[] = [
  {
    invoiceId: 'inv1',
    invoiceNumber: 'INV-2024-001',
    projectId: 'DFP0001',
    clientId: 'c1',
    clientName: 'Netflix India',
    invoiceDate: '2024-05-20',
    amount: 7500,
    paidAmount: 3000,
    pendingAmount: 4500,
    status: 'Partially Paid',
  },
  {
    invoiceId: 'inv2',
    invoiceNumber: 'INV-2024-002',
    projectId: 'DFP0002',
    clientId: 'c1',
    clientName: 'Netflix India',
    invoiceDate: '2024-05-15',
    amount: 8000,
    paidAmount: 8000,
    pendingAmount: 0,
    status: 'Paid',
  }
];

export const mockExpenses: Expense[] = [
  {
    expenseId: 'exp1',
    expenseDate: '2024-05-10',
    category: 'Hardware',
    description: 'New SSD for project DFP0001',
    amount: 12000,
    createdBy: 'u1',
  }
];