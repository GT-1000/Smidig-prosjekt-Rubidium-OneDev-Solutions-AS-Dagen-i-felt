import { CalendarDays } from "lucide-react";
import { formatJobDate } from "../utils/date";
import { Link } from "react-router-dom";
import { Clock, MapPin, UserRound, ChevronRight } from "lucide-react";
import type { Job } from "../types/Job";

interface JobCardProps {
  job: Job;
}

const statusLabels = {
  completed: "Fullført",
  "in-progress": "Pågår nå",
  upcoming: "Kommende",
};

export default function JobCard({ job }: JobCardProps) {
  return (
    <Link to={`/oppdrag/${job.id}`} className={`job-card ${job.status}`}>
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
    </Link>
  );
}
