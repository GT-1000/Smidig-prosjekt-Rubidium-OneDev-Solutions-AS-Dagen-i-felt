import { useState } from "react";
import { ArrowLeft, CalendarPlus, Save } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import type { FormEvent } from "react";
import type { Job, FollowUpBooking } from "../types/Job";
import { getLocalDate } from "../utils/date";

interface BookingProps {
  jobs: Job[];
  onBook: (booking: FollowUpBooking) => void;
}

export default function Booking({ jobs, onBook }: BookingProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find((job) => job.id === id);

  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState("");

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
    setError("");

    if (!job) return;

    if (!date || !startTime || !endTime) {
      setError("Velg dato, starttid og sluttid.");
      return;
    }

    if (new Date(`${date}T${startTime}:00`).getTime() <= Date.now()) {
      setError("Avtalen må være frem i tid.");
      return;
    }

    if (endTime <= startTime) {
      setError("Sluttiden må være etter starttiden.");
      return;
    }

    const hasOverlap = jobs.some(
      (existingJob) =>
        existingJob.date === date &&
        startTime < existingJob.endTime &&
        endTime > existingJob.startTime,
    );

    if (hasOverlap) {
      setError(
        "Du har allerede et oppdrag i dette tidsrommet. Velg et annet tidspunkt.",
      );
      return;
    }

    const booking: FollowUpBooking = {
      id: crypto.randomUUID(),
      parentJobId: job.id,
      title: "Oppfølging – " + job.title,
      customer: job.customer,
      contactPerson: job.contactPerson,
      address: job.address,
      date,
      startTime,
      endTime,
    };

    try {
      onBook(booking);
      navigate(`/kalender?dato=${date}`);
    } catch {
      setError("Avtalen kunne ikke lagres. Prøv igjen.");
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
          <CalendarPlus size={24} aria-hidden="true" />
        </div>

        <p className="page-eyebrow">Planlegging</p>
        <h1>Book oppfølgingsavtale</h1>
        <p>
          {job.customer} · {job.title}
        </p>
      </header>

      <section className="detail-section">
        <h2>Avtaleinformasjon</h2>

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
      </section>

      <form className="detail-section booking-form" onSubmit={handleSubmit}>
        <h2>Velg dato og tidspunkt</h2>

        <div className="form-group">
          <label htmlFor="booking-date">Dato</label>
          <input
            id="booking-date"
            type="date"
            min={getLocalDate()}
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="booking-start">Starttid</label>
          <input
            id="booking-start"
            type="time"
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="booking-end">Sluttid</label>
          <input
            id="booking-end"
            type="time"
            value={endTime}
            onChange={(event) => setEndTime(event.target.value)}
            required
          />
        </div>

        <p className="helper-text">
          Avtalen lagres lokalt på denne enheten. Ingen bekreftelse sendes til
          kunden.
        </p>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button className="primary-button" type="submit">
          <Save size={20} aria-hidden="true" />
          Lagre oppfølgingsavtale
        </button>
      </form>
    </main>
  );
}
