export type JobStatus = "upcoming" | "in-progress" | "completed";

export type WorkResult = "completed" | "partial";

export interface WorkReport {
  result: WorkResult;
  notes: string;
  quickNotes: string[];
  photos: string[];
  savedAt: string;
}

export interface Job {
  id: string;
  title: string;
  customer: string;
  contactPerson: string;
  address: string;
  date: string;
  startTime: string;
  endTime: string;
  status: JobStatus;
  notes?: string;
  report?: WorkReport;
}
