import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';
import type { Job } from '../types/Job';

interface ArchiveProps {
  jobs: Job[];
}

export default function Archive({ jobs }: ArchiveProps) {
  const completedJobs = jobs.filter(
    (job) => job.status === 'completed'
  );

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">
        ← Min arbeidsdag
      </Link>

      <header className="detail-header">
        <h1>Arkiverte oppdrag</h1>
        <p>
          Historikk og dokumentasjon fra fullførte oppdrag.
        </p>
      </header>

      <p className="archive-count">
        {completedJobs.length} fullførte oppdrag
      </p>

      <section
        className="archive-list"
        aria-label="Fullførte oppdrag"
      >
        {completedJobs.length === 0 ? (
          <p className="empty-state">
            Du har ingen fullførte oppdrag ennå.
          </p>
        ) : (
          completedJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))
        )}
      </section>
    </main>
  );
}
