export type JobStatus = 'upcoming' | 'in-progress' | 'completed';

export interface Job {
  id: string;
  title: string;
  customer: string;
  address: string;
  startTime: string;
  endTime: string;
  status: JobStatus;
  notes?: string;
}
