import { Archive as ArchiveIcon, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";
import type { Job } from "../types/Job";

interface ArchiveProps {
  jobs: Job[];
}

export default function Archive({ jobs }: ArchiveProps) {
  const completedJobs = jobs.filter((job) => job.status === "completed");

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} aria-hidden="true" />
        Min arbeidsdag
      </Link>

      <header className="detail-header">
        <div className="page-heading-icon">
          <ArchiveIcon size={24} aria-hidden="true" />
        </div>

        <p className="page-eyebrow">Historikk</p>

        <h1>Arkiverte oppdrag</h1>

        <p>Historikk og dokumentasjon fra fullførte oppdrag.</p>
      </header>

      <p className="archive-count">
        {completedJobs.length === 1
          ? "1 fullført oppdrag"
          : `${completedJobs.length} fullførte oppdrag`}
      </p>

      <section className="archive-list" aria-label="Fullførte oppdrag">
        {completedJobs.length === 0 ? (
          <p className="empty-state">Du har ingen fullførte oppdrag ennå.</p>
        ) : (
          completedJobs.map((job) => <JobCard key={job.id} job={job} />)
        )}
      </section>
    </main>
  );
}
