import { formatJobDate } from "../utils/date";
import {
  ClipboardList,
  ArrowLeft,
  MapPin,
  Navigation,
  CalendarPlus,
} from "lucide-react";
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
          <span>Arbeidsbeskrivelse</span>
          <p>
            {job.description ||
              (job.parentJobId
                ? "Oppfølging av tidligere oppdrag."
                : "Ingen arbeidsbeskrivelse tilgjengelig.")}
          </p>
        </div>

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

          <a
            className="address-link"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(job.address)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={20} aria-hidden="true" />
            {job.address}
          </a>

          <a
            className="navigation-button"
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(job.address)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Navigation size={18} aria-hidden="true" />
            Veibeskrivelse
          </a>

          <p className="map-helper">Åpnes i Google Maps.</p>
        </div>

        <div className="detail-field">
          <span>Dato</span>
          <p>{formatJobDate(job.date)}</p>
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
            <span>Bildedokumentasjon</span>

            {job.report.photos.length === 0 ? (
              <p>Ingen bilder registrert</p>
            ) : (
              <div className="photo-grid">
                {job.report.photos.map((photo, index) => (
                  <div className="photo-preview" key={index}>
                    <img src={photo} alt={`Arbeidsbilde ${index + 1}`} />
                  </div>
                ))}
              </div>
            )}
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

      <Link
        to={`/oppdrag/${job.id}/booking`}
        className="secondary-button booking-button"
      >
        <CalendarPlus size={20} aria-hidden="true" />
        Book oppfølgingsavtale
      </Link>
    </main>
  );
}
