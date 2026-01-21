export type ProblemType = "Data" | "Frontend" | "Backend" | "Filter" | "API" | "Other";
export type SolvingStatus = "Open" | "In Progress" | "Resolved" | "Closed";
export type Visibility = "Overall" | "Separate";
export type UserRole = "Tester" | "Project Handler";

export interface Project {
  id: string;
  projectName: string;
  description: string;
  owner: string;
  createdAt: string;
}

export interface TestEntry {
  id: string;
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
}

export interface ProjectStats {
  totalIssues: number;
  open: number;
  inProgress: number;
  resolved: number;
  closed: number;
}

