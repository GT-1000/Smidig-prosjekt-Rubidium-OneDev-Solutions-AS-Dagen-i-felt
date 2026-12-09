import { Check, House } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import type { Job } from "../types/Job";

interface ConfirmationProps {
  jobs: Job[];
}

export default function Confirmation({ jobs }: ConfirmationProps) {
  const { id } = useParams();
  const job = jobs.find((job) => job.id === id);

  if (!job || !job.report) {
    return (
      <main className="detail-page">
        <h1>Ingen registrering funnet</h1>
        <Link to="/" className="back-link">
          Tilbake til arbeidsdagen
        </Link>
      </main>
    );
  }

  return (
    <main className="detail-page">
      <header className="confirmation-header">
        <div className="success-icon" aria-hidden="true">
          <Check size={42} strokeWidth={2.5} />
        </div>

        <h1>Arbeid lagret</h1>
        <p>Registreringen er lagret på denne enheten.</p>
      </header>

      <section className="detail-section">
        <h2>Oppsummering</h2>

        <div className="detail-field">
          <span>Oppdrag</span>
          <p>{job.title}</p>
        </div>

        <div className="detail-field">
          <span>Kunde</span>
          <p>{job.customer}</p>
        </div>

        <div className="detail-field">
          <span>Arbeidsstatus</span>
          <p>
            {job.report.result === "completed" ? "Fullført" : "Delvis fullført"}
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
          <span>Sist lagret</span>
          <p>{new Date(job.report.savedAt).toLocaleString("nb-NO")}</p>
        </div>
      </section>

      <Link to="/" className="primary-button">
        <House size={20} aria-hidden="true" />
        Tilbake til Min arbeidsdag
      </Link>
    </main>
  );
}
