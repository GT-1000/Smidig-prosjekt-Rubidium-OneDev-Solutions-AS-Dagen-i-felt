import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import JobCard from "../components/JobCard";
import { getLocalDate } from "../utils/date";
import type { Job } from "../types/Job";

interface CalendarProps {
  jobs: Job[];
}

export default function Calendar({ jobs }: CalendarProps) {
  const today = getLocalDate();
  const [searchParams] = useSearchParams();

  const [selectedDate, setSelectedDate] = useState(() => {
    const requestedDate = searchParams.get("dato");

    if (requestedDate && /^\d{4}-\d{2}-\d{2}$/.test(requestedDate)) {
      const parsed = new Date(`${requestedDate}T12:00:00`);

      if (
        Number.isFinite(parsed.getTime()) &&
        getLocalDate(parsed) === requestedDate
      ) {
        return requestedDate;
      }
    }

    return today;
  });

  const selected = new Date(`${selectedDate}T12:00:00`);
  const monday = new Date(selected);

  monday.setDate(selected.getDate() - ((selected.getDay() + 6) % 7));

  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });

  const selectedJobs = jobs
    .filter((job) => job.date === selectedDate)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  function changeWeek(direction: number) {
    const date = new Date(selected);
    date.setDate(date.getDate() + direction * 7);
    setSelectedDate(getLocalDate(date));
  }

  return (
    <main className="detail-page">
      <header className="detail-header">
        <div className="page-heading-icon">
          <CalendarDays size={24} aria-hidden="true" />
        </div>

        <p className="page-eyebrow">Planlegging</p>
        <h1>Kalender</h1>
        <p>Få oversikt over kommende oppdrag.</p>
      </header>

      <section className="detail-section">
        <div className="calendar-toolbar">
          <button
            type="button"
            onClick={() => changeWeek(-1)}
            aria-label="Forrige uke"
          >
            <ChevronLeft size={22} />
          </button>

          <h2>
            {monday.toLocaleDateString("nb-NO", {
              day: "numeric",
              month: "short",
            })}
            {" – "}
            {weekDays[6].toLocaleDateString("nb-NO", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </h2>

          <button
            type="button"
            onClick={() => changeWeek(1)}
            aria-label="Neste uke"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="calendar-week">
          {weekDays.map((date) => {
            const dateKey = getLocalDate(date);
            const count = jobs.filter((job) => job.date === dateKey).length;

            return (
              <button
                key={dateKey}
                type="button"
                className={`calendar-day ${
                  selectedDate === dateKey ? "selected" : ""
                }`}
                aria-pressed={selectedDate === dateKey}
                aria-current={dateKey === today ? "date" : undefined}
                aria-label={`${date.toLocaleDateString("nb-NO")}, ${count} oppdrag`}
                onClick={() => setSelectedDate(dateKey)}
              >
                <span>
                  {date.toLocaleDateString("nb-NO", {
                    weekday: "short",
                  })}
                </span>
                <strong>{date.getDate()}</strong>
                <small>{count > 0 ? `${count} stk` : "–"}</small>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="secondary-button calendar-today"
          onClick={() => setSelectedDate(today)}
        >
          Tilbake til i dag
        </button>
      </section>

      <section className="job-list">
        <h2>
          {selected.toLocaleDateString("nb-NO", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </h2>

        <p className="helper-text">{selectedJobs.length} planlagte oppdrag</p>

        {selectedJobs.length === 0 && (
          <div className="empty-state">Ingen oppdrag denne dagen.</div>
        )}

        {selectedJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </section>
    </main>
  );
}
