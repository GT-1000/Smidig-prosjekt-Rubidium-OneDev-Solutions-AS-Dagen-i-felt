import { useState, useId } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  MapPin,
  UserRound,
  ChevronRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { formatJobDate } from "../utils/date";
import type { Job } from "../types/Job";

interface JobCardProps {
  job: Job;
  expandable?: boolean;
}

const statusLabels = {
  completed: "Fullført",
  "in-progress": "Pågår nå",
  upcoming: "Kommende",
};

export default function JobCard({ job, expandable = false }: JobCardProps) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();

  const summary = (
    <>
      <div className="job-card-top">
        <span className="job-time">
          <Clock size={15} aria-hidden="true" />
          {job.startTime}–{job.endTime}
        </span>

        <span className={`job-status ${job.status}`}>
          {statusLabels[job.status]}
        </span>
      </div>

      <div className="job-card-heading">
        <div className="job-card-title">
          <h2>{job.customer}</h2>
          <p className="job-title">{job.title}</p>
        </div>

        <ChevronRight className="job-card-arrow" size={22} aria-hidden="true" />
      </div>
    </>
  );

  const metadata = (
    <div className="job-card-meta">
      <p className="job-date">
        <CalendarDays size={16} aria-hidden="true" />
        <span>{formatJobDate(job.date)}</span>
      </p>

      <p className="job-address">
        <MapPin size={16} aria-hidden="true" />
        <span>{job.address}</span>
      </p>

      <p className="job-contact">
        <UserRound size={16} aria-hidden="true" />
        <span>Kontaktperson: {job.contactPerson}</span>
      </p>
    </div>
  );

  if (!expandable) {
    return (
      <Link to={`/oppdrag/${job.id}`} className={`job-card ${job.status}`}>
        {summary}
        {metadata}
      </Link>
    );
  }

  return (
    <article className={`job-card ${job.status}`}>
      <Link to={`/oppdrag/${job.id}`} className="job-card-main">
        {summary}
      </Link>

      <button
        type="button"
        className="job-expand-button"
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() => setExpanded((previous) => !previous)}
      >
        {expanded ? "Skjul informasjon" : "Vis mer informasjon"}

        {expanded ? (
          <ChevronUp size={20} aria-hidden="true" />
        ) : (
          <ChevronDown size={20} aria-hidden="true" />
        )}
      </button>

      <div id={detailsId} hidden={!expanded}>
        <div className="job-description">
          <h3>Arbeidsbeskrivelse</h3>
          <p>
            {job.description ||
              (job.parentJobId
                ? "Oppfølging av tidligere oppdrag."
                : "Ingen arbeidsbeskrivelse tilgjengelig.")}
          </p>
        </div>
      </div>

      {metadata}
    </article>
  );
}
