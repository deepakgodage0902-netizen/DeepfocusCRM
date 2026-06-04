
export type UserRole = 'Admin' | 'Editor';
export type UserStatus = 'Active' | 'Inactive';

export interface User {
  userId: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  status: UserStatus;
  createdDate: string;
}

export type BillingType = 'Monthly Retainer' | 'Per Project';

export interface Client {
  clientId: string;
  clientName: string;
  companyName: string;
  phone: string;
  email: string;
  address: string;
  billingType: BillingType;
  createdDate: string;
}

export type ProjectPriority = 'Urgent' | 'High' | 'Normal' | 'Low';
export type ProjectStatus = 'New' | 'Assigned' | 'In Progress' | 'Review' | 'Correction' | 'On Hold' | 'Delivered';

export interface Project {
  projectId: string;
  projectName: string;
  clientId: string;
  clientName: string;
  projectType: string;
  assignedEditor: string;
  priority: ProjectPriority;
  status: ProjectStatus;
  deadlineDate: string;
  projectValue: number;
  advanceReceived: number;
  balanceDue: number;
  hardDiskName: string;
  rawFootageLocation: string;
  googleDriveLink: string;
}

export interface DailyReport {
  reportId: string;
  projectId: string;
  projectName: string;
  editorId: string;
  editorName: string;
  date: string;
  hoursWorked: number;
  workDone: string;
}

export interface Invoice {
  invoiceId: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  invoiceDate: string;
  amount: number;
  paidAmount: number;
  status: 'Paid' | 'Partially Paid' | 'Pending';
}

export interface Expense {
  expenseId: string;
  expenseDate: string;
  category: string;
  description: string;
  amount: number;
}
