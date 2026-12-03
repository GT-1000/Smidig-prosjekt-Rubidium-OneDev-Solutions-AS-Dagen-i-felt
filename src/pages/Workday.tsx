import JobCard from '../components/JobCard';
import type { Job } from '../types/Job';

interface WorkdayProps {
  jobs: Job[];
}

export default function Workday({ jobs }: WorkdayProps) {
  const today = new Intl.DateTimeFormat('nb-NO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());

  return (
    <main className="workday">
      <header className="workday-header">
        <p className="company-name">OneDev Solutions AS</p>
        <h1>Min arbeidsdag</h1>
        <p className="workday-date">{today}</p>
        <p className="job-count">{jobs.length} oppdrag i dag</p>
      </header>

      <section className="job-list" aria-label="Dagens oppdrag">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}

        <p className="helper-text">
          Alt du trenger, samlet på ett sted.
        </p>
      </section>

      <footer className="workday-footer">
        Rubidium · Dagen i felt
      </footer>
    </main>
  );
}
