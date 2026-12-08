import { ClipboardPen, ArrowLeft, ShieldCheck, Save } from "lucide-react";
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import type { FormEvent } from "react";
import type { Job, WorkResult } from "../types/Job";

const QUICK_NOTES = [
  "Kunde informert",
  "Utstyr kontrollert",
  "Videre oppfølging nødvendig",
];

interface RegisterWorkProps {
  jobs: Job[];
  onSave: (
    jobId: string,
    result: WorkResult,
    notes: string,
    quickNotes: string[],
  ) => void;
}

interface WorkFormProps {
  job: Job;
  onSave: RegisterWorkProps["onSave"];
}

export default function RegisterWork({ jobs, onSave }: RegisterWorkProps) {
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

  return <WorkForm key={job.id} job={job} onSave={onSave} />;
}

function WorkForm({ job, onSave }: WorkFormProps) {
  const navigate = useNavigate();

  const [result, setResult] = useState<WorkResult | "">(
    job.report?.result ?? "",
  );

  const [notes, setNotes] = useState(job.report?.notes ?? "");

  const [quickNotes, setQuickNotes] = useState<string[]>(
    job.report?.quickNotes ?? [],
  );

  const [error, setError] = useState("");

  function toggleQuickNote(note: string) {
    setQuickNotes((previous) =>
      previous.includes(note)
        ? previous.filter((item) => item !== note)
        : [...previous, note],
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (result !== "completed" && result !== "partial") {
      setError("Velg om arbeidet er fullført eller delvis fullført.");
      return;
    }

    if (notes.length > 500) {
      setError("Notatet kan ikke inneholde mer enn 500 tegn.");
      return;
    }

    try {
      onSave(job.id, result, notes.trim(), quickNotes);
      navigate(`/oppdrag/${job.id}/bekreftelse`);
    } catch {
      setError("Arbeidet kunne ikke lagres. Prøv igjen.");
    }
  }

  return (
    <main className="detail-page">
      <Link to={`/oppdrag/${job.id}`} className="back-link">
        <ArrowLeft size={18} aria-hidden="true" />
        Tilbake til oppdrag
      </Link>

      <header className="detail-header">
        <div className="page-heading-icon">
          <ClipboardPen size={24} aria-hidden="true" />
        </div>

        <p className="page-eyebrow">Arbeidsregistrering</p>

        <h1>{job.report ? "Rediger registrert arbeid" : "Registrer arbeid"}</h1>

        <p>
          {job.customer} · {job.title}
        </p>
      </header>

      <form className="registration-form" onSubmit={handleSubmit}>
        <fieldset className="form-group">
          <legend>Arbeidsstatus</legend>

          <label
            className={`status-option ${result === "completed" ? "selected" : ""}`}
          >
            <input
              type="radio"
              name="result"
              checked={result === "completed"}
              onChange={() => setResult("completed")}
            />
            Fullført
          </label>

          <label
            className={`status-option ${result === "partial" ? "selected" : ""}`}
          >
            <input
              type="radio"
              name="result"
              checked={result === "partial"}
              onChange={() => setResult("partial")}
            />
            Delvis fullført
          </label>
        </fieldset>

        <section className="documentation-section">
          <h2>Dokumentasjon</h2>

          <fieldset className="form-group">
            <legend>Hurtignotater</legend>

            {QUICK_NOTES.map((note) => (
              <button
                key={note}
                type="button"
                aria-pressed={quickNotes.includes(note)}
                className={`quick-note ${quickNotes.includes(note) ? "selected" : ""}`}
                onClick={() => toggleQuickNote(note)}
              >
                <span aria-hidden="true">
                  {quickNotes.includes(note) ? "✓" : "+"}
                </span>
                {note}
              </button>
            ))}
          </fieldset>

          <div className="form-group">
            <label htmlFor="notes">Notater om utført arbeid</label>

            <textarea
              id="notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Beskriv arbeidet som er utført..."
              maxLength={500}
              rows={5}
            />

            <p className="character-count">{notes.length}/500 tegn</p>
          </div>

          <aside className="privacy-notice">
            <h3>
              <ShieldCheck size={18} aria-hidden="true" />
              Personvern
            </h3>
            <p>
              Arbeidsstatus, notater, hurtignotater, oppdrags-ID og
              lagringstidspunkt lagres lokalt i nettleseren på denne enheten.
            </p>
            <p>
              Andre med tilgang til samme nettleserprofil kan få tilgang til
              informasjonen. Registreringen sendes ikke til kontoret.
            </p>
            <p>
              Prototypen har ingen automatisk slettefrist. Data beholdes normalt
              til nettstedsdata slettes eller fjernes av nettleseren. Bruk kun
              fiktive opplysninger.
            </p>
          </aside>
        </section>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button className="primary-button" type="submit">
          <Save size={20} aria-hidden="true" />

          {job.report ? "Lagre endringer" : "Lagre arbeid"}
        </button>
      </form>
    </main>
  );
}
