import { useState } from 'react';
import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';
import { resetTestData } from '../utils/storage';
import type { Job } from '../types/Job';

interface WorkdayProps {
  jobs: Job[];
}

export default function Workday({ jobs }: WorkdayProps) {
  const [resetError, setResetError] = useState('');

  const today = new Intl.DateTimeFormat('nb-NO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());

  function handleReset() {
    const confirmed = window.confirm(
      'Vil du slette alle lokale testregistreringer og gjenopprette de opprinnelige testdataene?'
    );

    if (!confirmed) return;

    try {
      resetTestData();
      window.location.reload();
    } catch {
      setResetError(
        'Testdataene kunne ikke nullstilles. Prøv igjen.'
      );
    }
  }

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

        <Link to="/arkiv" className="secondary-button">
          Se arkiverte oppdrag
        </Link>
      </section>

      <footer className="workday-footer">
        <p>Rubidium · Dagen i felt</p>

        <div className="demo-controls">
          <p>Testversjon – kun fiktive data</p>

          <button
            type="button"
            className="reset-button"
            onClick={handleReset}
          >
            Nullstill testdata
          </button>

          {resetError && (
            <p className="error-message" role="alert">
              {resetError}
            </p>
          )}
        </div>
      </footer>
    </main>
  );
}
