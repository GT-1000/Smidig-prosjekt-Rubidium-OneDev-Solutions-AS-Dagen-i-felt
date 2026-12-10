import Booking from "./pages/Booking";
import Profile from "./pages/Profile";
import { loadProfile, saveProfile, resetProfile } from "./utils/profile";
import type { ProfileSettings } from "./utils/profile";
import Calendar from "./pages/Calendar";
import BottomNavigation from "./components/BottomNavigation";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Workday from "./pages/Workday";
import JobDetails from "./pages/JobDetails";
import RegisterWork from "./pages/RegisterWork";
import Confirmation from "./pages/Confirmation";
import Archive from "./pages/Archive";
import {
  loadJobs,
  saveReport,
  resetTestData,
  saveBooking,
} from "./utils/storage";
import type { WorkResult, WorkReport, FollowUpBooking } from "./types/Job";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState(loadJobs);
  const [profile, setProfile] = useState(loadProfile);

  function handleProfileSave(settings: ProfileSettings) {
    saveProfile(settings);
    setProfile(settings);
  }

  function handleDeleteLocalData() {
    try {
      resetTestData();
      resetProfile();
    } finally {
      setJobs(loadJobs());
      setProfile(loadProfile());
    }
  }

  function handleBooking(booking: FollowUpBooking) {
    saveBooking(booking);

    setJobs((previousJobs) => [
      ...previousJobs,
      { ...booking, status: "upcoming" },
    ]);
  }

  function handleSave(
    jobId: string,
    result: WorkResult,
    notes: string,
    quickNotes: string[],
    photos: string[] = [],
  ) {
    const report: WorkReport = {
      result,
      notes,
      quickNotes,
      photos,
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
          <Route path="/" element={<Workday jobs={jobs} profile={profile} />} />

          <Route path="/arkiv" element={<Archive jobs={jobs} />} />

          <Route path="/kalender" element={<Calendar jobs={jobs} />} />

          <Route
            path="/profil"
            element={
              <Profile
                profile={profile}
                onSave={handleProfileSave}
                onDeleteLocalData={handleDeleteLocalData}
              />
            }
          />
        </Route>

        <Route path="/oppdrag/:id" element={<JobDetails jobs={jobs} />} />
        <Route
          path="/oppdrag/:id/booking"
          element={<Booking jobs={jobs} onBook={handleBooking} />}
        />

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
