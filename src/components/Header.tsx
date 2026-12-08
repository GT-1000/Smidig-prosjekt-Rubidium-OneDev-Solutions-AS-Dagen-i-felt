import { Layers, CalendarDays } from "lucide-react";
import type { Job } from "../types/Job";

interface HeaderProps {
  jobs: Job[];
}

export default function Header({ jobs }: HeaderProps) {
  const today = new Intl.DateTimeFormat("nb-NO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  const completedCount = jobs.filter(
    (job) => job.status === "completed",
  ).length;

  const inProgressCount = jobs.filter(
    (job) => job.status === "in-progress",
  ).length;

  const upcomingCount = jobs.filter((job) => job.status === "upcoming").length;

  return (
    <header className="workday-header">
      <div className="brand-row">
        <div className="brand-icon">
          <Layers size={22} aria-hidden="true" />
        </div>

        <div className="brand-identity">
          <p className="brand-name">OneDevOS</p>
          <p className="company-name">OneDev Solutions AS</p>
        </div>
      </div>

      <div className="header-intro">
        <p className="workday-date">
          <CalendarDays size={16} aria-hidden="true" />
          <span>{today}</span>
        </p>

        <h1>Min arbeidsdag</h1>

        <p className="job-count">
          {jobs.length === 1
            ? "Du har 1 oppdrag i dag"
            : `Du har ${jobs.length} oppdrag i dag`}
        </p>
      </div>

      <div
        className="status-summary"
        aria-label="Statusoversikt for dagens oppdrag"
      >
        <div className="summary-card summary-completed">
          <span className="summary-value">{completedCount}</span>
          <span className="summary-label">Fullført</span>
        </div>

        <div className="summary-card summary-in-progress">
          <span className="summary-value">{inProgressCount}</span>
          <span className="summary-label">Pågår</span>
        </div>

        <div className="summary-card summary-upcoming">
          <span className="summary-value">{upcomingCount}</span>
          <span className="summary-label">Kommende</span>
        </div>
      </div>
    </header>
  );
}
