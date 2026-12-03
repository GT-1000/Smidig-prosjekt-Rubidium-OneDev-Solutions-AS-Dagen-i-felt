import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import type { FormEvent } from 'react';
import type { Job, WorkResult } from '../types/Job';

interface RegisterWorkProps {
  jobs: Job[];
  onSave: (
    jobId: string,
    result: WorkResult,
    notes: string
  ) => void;
}

export default function RegisterWork({
  jobs,
  onSave,
}: RegisterWorkProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find((job) => job.id === id);

  const [result, setResult] = useState<WorkResult | ''>('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!job) return;

    if (result !== 'completed' && result !== 'partial') {
      setError('Velg om arbeidet er fullført eller delvis fullført.');
      return;
    }

    if (notes.length > 500) {
      setError('Notatet kan ikke inneholde mer enn 500 tegn.');
      return;
    }

    try {
      onSave(job.id, result, notes.trim());
      navigate(`/oppdrag/${job.id}/bekreftelse`);
    } catch {
      setError('Arbeidet kunne ikke lagres. Prøv igjen.');
    }
  }

  return (
    <main className="detail-page">
      <Link
        to={`/oppdrag/${job.id}`}
        className="back-link"
      >
        ← Tilbake til oppdrag
      </Link>

      <header className="detail-header">
        <h1>Registrer arbeid</h1>
        <p>{job.customer} · {job.title}</p>
      </header>

      <form className="registration-form" onSubmit={handleSubmit}>
        <fieldset className="form-group">
          <legend>Arbeidsstatus</legend>

          <label className={`status-option ${result === 'completed' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="result"
              checked={result === 'completed'}
              onChange={() => setResult('completed')}
            />
            Fullført
          </label>

          <label className={`status-option ${result === 'partial' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="result"
              checked={result === 'partial'}
              onChange={() => setResult('partial')}
            />
            Delvis fullført
          </label>
        </fieldset>

        <div className="form-group">
          <label htmlFor="notes">
            Notater om utført arbeid
          </label>

          <textarea
            id="notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Beskriv arbeidet som er utført..."
            maxLength={500}
            rows={5}
          />

          <p className="character-count">
            {notes.length}/500 tegn
          </p>
        </div>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button className="primary-button" type="submit">
          Lagre arbeid
        </button>
      </form>
    </main>
  );
}
