import type { Job } from '../types/Job';

interface JobCardProps {
  job: Job;
}

const statusLabels = {
  completed: 'Fullført',
  'in-progress': 'Pågår nå',
  upcoming: 'Kommende',
};

export default function JobCard({ job }: JobCardProps) {
  return (
    <article className={`job-card ${job.status}`}>
      <div className="job-card-top">
        <span className="job-time">
          {job.startTime}–{job.endTime}
        </span>

        <span className={`job-status ${job.status}`}>
          {statusLabels[job.status]}
        </span>
      </div>

      <h2>{job.customer}</h2>
      <p className="job-title">{job.title}</p>
      <p className="job-address">{job.address}</p>
    </article>
  );
}
