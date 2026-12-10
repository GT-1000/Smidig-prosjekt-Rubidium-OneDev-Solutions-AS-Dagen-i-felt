import { getLocalDate } from "../utils/date";
import Header from "../components/Header";
import JobCard from "../components/JobCard";
import type { Job } from "../types/Job";
import type { ProfileSettings } from "../utils/profile";

interface WorkdayProps {
  jobs: Job[];
  profile: ProfileSettings;
}

export default function Workday({ jobs, profile }: WorkdayProps) {
  const todaysJobs = jobs.filter((job) => job.date === getLocalDate());

  const visibleJobs = todaysJobs.filter(
    (job) => profile.showCompletedJobs || job.status !== "completed",
  );

  return (
    <main className="workday">
      <Header jobs={todaysJobs} />

      <p className="profile-greeting">Hei, {profile.displayName}!</p>

      <section className="job-list" aria-labelledby="daily-jobs-heading">
        <div className="section-heading">
          <h2 id="daily-jobs-heading">Dagens oppdrag</h2>
        </div>

        {visibleJobs.length === 0 && (
          <div className="empty-state">
            {todaysJobs.length === 0
              ? "Du har ingen oppdrag i dag."
              : "Alle dagens oppdrag er fullført og skjult."}
          </div>
        )}

        {visibleJobs.map((job) => (
          <JobCard key={job.id} job={job} expandable />
        ))}

        <p className="helper-text">Alt du trenger, samlet på ett sted.</p>
      </section>

      <footer className="workday-footer">
        <p>Rubidium · Dagen i felt</p>
        <p>Testversjon – kun fiktive data</p>
      </footer>
    </main>
  );
}
