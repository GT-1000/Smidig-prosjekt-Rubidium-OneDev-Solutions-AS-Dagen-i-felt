import BottomNavigation from "./components/BottomNavigation";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Workday from "./pages/Workday";
import JobDetails from "./pages/JobDetails";
import RegisterWork from "./pages/RegisterWork";
import Confirmation from "./pages/Confirmation";
import Archive from "./pages/Archive";
import { loadJobs, saveReport } from "./utils/storage";
import type { WorkResult, WorkReport } from "./types/Job";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState(loadJobs);

  function handleSave(
    jobId: string,
    result: WorkResult,
    notes: string,
    quickNotes: string[],
  ) {
    const report: WorkReport = {
      result,
      notes,
      quickNotes,
      savedAt: new Date().toISOString(),
    };

    saveReport(jobId, report);

    setJobs((previousJobs) =>
      previousJobs.map((job) =>
        job.id === jobId
          ? {
              ...job,
              status: result === "completed" ? "completed" : "in-progress",
              report,
            }
          : job,
      ),
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BottomNavigation />}>
          <Route path="/" element={<Workday jobs={jobs} />} />

          <Route path="/arkiv" element={<Archive jobs={jobs} />} />

          <Route
            path="/kalender"
            element={
              <main className="detail-page">
                <section className="detail-section">
                  <h1>Kalender</h1>
                  <p>Kalenderfunksjonen kommer snart.</p>
                </section>
              </main>
            }
          />

          <Route
            path="/profil"
            element={
              <main className="detail-page">
                <section className="detail-section">
                  <h1>Min profil</h1>
                  <p>Profilinnstillinger kommer snart.</p>
                </section>
              </main>
            }
          />
        </Route>

        <Route path="/oppdrag/:id" element={<JobDetails jobs={jobs} />} />

        <Route
          path="/oppdrag/:id/registrer"
          element={<RegisterWork jobs={jobs} onSave={handleSave} />}
        />

        <Route
          path="/oppdrag/:id/bekreftelse"
          element={<Confirmation jobs={jobs} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
