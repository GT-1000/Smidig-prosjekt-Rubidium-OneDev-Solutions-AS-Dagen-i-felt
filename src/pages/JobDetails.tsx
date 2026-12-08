import { ClipboardList, ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import type { Job } from "../types/Job";

interface JobDetailsProps {
  jobs: Job[];
}

export default function JobDetails({ jobs }: JobDetailsProps) {
  const { id } = useParams();
  const job = jobs.find((job) => job.id === id);

  if (!job) {
    return (
      <main className="detail-page">
        <h1>Oppdrag ikke funnet</h1>
        <Link to="/" className="back-link">
          Tilbake til arbeidsdagen
        </Link>
      </main>
    );
  }

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} aria-hidden="true" />
        Min arbeidsdag
      </Link>

      <header className="detail-header">
        <div className="page-heading-top">
          <div className="page-heading-icon">
            <ClipboardList size={24} aria-hidden="true" />
          </div>

          <span className={`job-status ${job.status}`}>
            {job.status === "completed"
              ? "Fullført"
              : job.status === "in-progress"
                ? "Pågår nå"
                : "Kommende"}
          </span>
        </div>

        <p className="page-eyebrow">Oppdragsdetaljer</p>
        <h1>{job.title}</h1>
        <p>{job.customer}</p>
      </header>

      <section className="detail-section">
        <h2>Oppdragsinformasjon</h2>

        <div className="detail-field">
          <span>Kunde</span>
          <p>{job.customer}</p>
        </div>

        <div className="detail-field">
          <span>Kontaktperson</span>
          <p>{job.contactPerson}</p>
        </div>

        <div className="detail-field">
          <span>Arbeidssted</span>
          <p>{job.address}</p>
        </div>

        <div className="detail-field">
          <span>Tidspunkt</span>
          <p>
            {job.startTime}–{job.endTime}
          </p>
        </div>
      </section>

      {job.report && (
        <section className="detail-section report-section">
          <h2>Registrert arbeid</h2>

          <div className="detail-field">
            <span>Status</span>
            <p>
              {job.report.result === "completed"
                ? "Fullført"
                : "Delvis fullført"}
            </p>
          </div>

          <div className="detail-field">
            <span>Hurtignotater</span>
            <p>{job.report.quickNotes.join(" · ") || "Ingen hurtignotater"}</p>
          </div>

          <div className="detail-field">
            <span>Notater</span>
            <p>{job.report.notes || "Ingen notater"}</p>
          </div>
        </section>
      )}

      {job.status === "completed" && (
        <p className="completed-message">Dette oppdraget er fullført.</p>
      )}

      {job.report ? (
        <Link to={`/oppdrag/${job.id}/registrer`} className="primary-button">
          {job.status === "completed"
            ? "Rediger registrert arbeid"
            : "Rediger eller fullfør arbeid"}
        </Link>
      ) : job.status !== "completed" ? (
        <Link to={`/oppdrag/${job.id}/registrer`} className="primary-button">
          Registrer arbeid
        </Link>
      ) : null}
    </main>
  );
}
