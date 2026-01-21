export type ProblemType = "Data" | "Frontend" | "Backend" | "Filter" | "API" | "Other";
export type SolvingStatus = "Open" | "In Progress" | "Resolved" | "Closed";
export type Visibility = "Overall" | "Separate";
export type UserRole = "Admin" | "Tester" | "Developer";

export interface Project {
  id: string;
  _id?: string; // MongoDB ID
  projectName: string;
  description: string;
  owner: string;
  createdAt: string;
  createdBy?: string;
}

export interface TestEntry {
  id: string;
  _id?: string; // MongoDB ID
  projectId: string;
  testDate: string;
  moduleName: string;
  problemName: string;
  explainProblem: string;
  problemType: ProblemType;
  problemValid: boolean;
  informedTo: string;
  informDate: string;
  closeDate?: string;
  solvingStatus: SolvingStatus;
  repeatedProblem: boolean;
  visibility: Visibility;
  projectHolderUpdate: string;
  createdBy?: string;
}

export interface ProjectStats {
  totalIssues: number;
  open: number;
  inProgress: number;
  resolved: number;
  closed: number;
}

export interface Note {
  id: string;
  _id?: string;
  projectId: string;
  userId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  user?: {
    name: string;
    email: string;
  };
}
