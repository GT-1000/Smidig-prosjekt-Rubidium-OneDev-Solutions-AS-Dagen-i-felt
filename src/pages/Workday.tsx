import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Archive, RotateCcw } from "lucide-react";
import Header from "../components/Header";
import JobCard from "../components/JobCard";
import { resetTestData } from "../utils/storage";
import type { Job } from "../types/Job";

interface WorkdayProps {
  jobs: Job[];
}

export default function Workday({ jobs }: WorkdayProps) {
  const [resetError, setResetError] = useState("");

  function handleReset() {
    const confirmed = window.confirm(
      "Vil du slette alle lokale testregistreringer og gjenopprette de opprinnelige testdataene?",
    );

    if (!confirmed) return;

    try {
      resetTestData();
      window.location.reload();
    } catch {
      setResetError("Testdataene kunne ikke nullstilles. Prøv igjen.");
    }
  }

  return (
    <main className="workday">
      <Header jobs={jobs} />

      <section className="job-list" aria-labelledby="daily-jobs-heading">
        <div className="section-heading">
          <h2 id="daily-jobs-heading">Dagens oppdrag</h2>

          <CalendarDays size={20} aria-hidden="true" />
        </div>

        {jobs.length === 0 && (
          <div className="empty-state">Du har ingen oppdrag i dag.</div>
        )}

        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}

        <p className="helper-text">Alt du trenger, samlet på ett sted.</p>

        <Link to="/arkiv" className="secondary-button">
          <Archive size={19} aria-hidden="true" />
          Se arkiverte oppdrag
        </Link>
      </section>

      <footer className="workday-footer">
        <p>Rubidium · Dagen i felt</p>

        <div className="demo-controls">
          <p>Testversjon – kun fiktive data</p>

          <button type="button" className="reset-button" onClick={handleReset}>
            <RotateCcw size={16} aria-hidden="true" />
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
