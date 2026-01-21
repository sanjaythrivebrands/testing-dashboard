# Data Models

## Project Model
```typescript
{
  id: string;              // Auto-generated: proj-{timestamp}
  projectName: string;     // Required
  description: string;     // Required
  owner: string;          // Required
  createdAt: string;      // Auto-generated ISO timestamp
}
```

## Test Entry (Issue/Bug) Model
```typescript
{
  id: string;                    // Auto-generated: issue-{timestamp}
  projectId: string;             // Required - links to Project
  testDate: string;              // Required - ISO date string
  moduleName: string;            // Required
  problemName: string;           // Required
  explainProblem: string;        // Required
  problemType: ProblemType;      // Required - enum
  problemValid: boolean;         // Required
  informedTo: string;            // Required
  informDate: string;            // Required - ISO date string
  closeDate?: string;            // Optional - auto-set on close
  solvingStatus: SolvingStatus; // Required - enum
  repeatedProblem: boolean;      // Required
  visibility: Visibility;        // Required - enum
  projectHolderUpdate: string;   // Optional - updated by Handler
}
```

## Enums
- ProblemType: "Data" | "Frontend" | "Backend" | "Filter" | "API" | "Other"
- SolvingStatus: "Open" | "In Progress" | "Resolved" | "Closed"
- Visibility: "Overall" | "Separate"
- UserRole: "Tester" | "Project Handler"

