import { Link, useParams } from 'react-router-dom';
import { jobs } from '../data/jobs';

export default function JobDetails() {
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
        ← Min arbeidsdag
      </Link>

      <header className="detail-header">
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
          <span>Arbeidssted</span>
          <p>{job.address}</p>
        </div>

        <div className="detail-field">
          <span>Tidspunkt</span>
          <p>{job.startTime}–{job.endTime}</p>
        </div>
      </section>
    </main>
  );
}
