import { jobs } from "../data/jobs";
import type { Job, WorkReport, FollowUpBooking } from "../types/Job";

const STORAGE_PREFIX = "rubidium-report-";
const BOOKING_PREFIX = "rubidium-booking-";

export function saveBooking(booking: FollowUpBooking): void {
  localStorage.setItem(BOOKING_PREFIX + booking.id, JSON.stringify(booking));
}

export function loadBookings(): Job[] {
  const bookings: Job[] = [];

  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(BOOKING_PREFIX)) continue;

      try {
        const stored = localStorage.getItem(key);

        if (!stored) continue;

        const booking = JSON.parse(stored);

        if (
          !booking ||
          typeof booking.id !== "string" ||
          typeof booking.parentJobId !== "string" ||
          typeof booking.title !== "string" ||
          typeof booking.customer !== "string" ||
          typeof booking.contactPerson !== "string" ||
          typeof booking.address !== "string" ||
          typeof booking.date !== "string" ||
          typeof booking.startTime !== "string" ||
          typeof booking.endTime !== "string"
        ) {
          continue;
        }

        bookings.push({
          id: booking.id,
          parentJobId: booking.parentJobId,
          title: booking.title,
          customer: booking.customer,
          contactPerson: booking.contactPerson,
          address: booking.address,
          date: booking.date,
          startTime: booking.startTime,
          endTime: booking.endTime,
          status: "upcoming",
        });
      } catch {
        continue;
      }
    }
  } catch {
    return bookings;
  }

  return bookings;
}

export function loadJobs(): Job[] {
  return [...jobs, ...loadBookings()].map((job) => {
    try {
      const stored = localStorage.getItem(STORAGE_PREFIX + job.id);

      if (!stored) return job;

      const report: unknown = JSON.parse(stored);

      if (
        typeof report !== "object" ||
        report === null ||
        !("result" in report) ||
        !("notes" in report) ||
        !("savedAt" in report) ||
        (report.result !== "completed" && report.result !== "partial") ||
        typeof report.notes !== "string" ||
        typeof report.savedAt !== "string"
      ) {
        return job;
      }

      const quickNotes =
        "quickNotes" in report && Array.isArray(report.quickNotes)
          ? report.quickNotes.filter(
              (note): note is string => typeof note === "string",
            )
          : [];

      const photos =
        "photos" in report && Array.isArray(report.photos)
          ? report.photos.filter(
              (photo): photo is string =>
                typeof photo === "string" &&
                photo.startsWith("data:image/jpeg;base64,"),
            )
          : [];

      const validReport: WorkReport = {
        result: report.result,
        notes: report.notes,
        quickNotes,
        photos,
        savedAt: report.savedAt,
      };

      return {
        ...job,
        status:
          validReport.result === "completed" ? "completed" : "in-progress",
        report: validReport,
      };
    } catch {
      return job;
    }
  });
}

export function saveReport(jobId: string, report: WorkReport): void {
  localStorage.setItem(STORAGE_PREFIX + jobId, JSON.stringify(report));
}

export function resetTestData(): void {
  Object.keys(localStorage)
    .filter(
      (key) => key.startsWith(STORAGE_PREFIX) || key.startsWith(BOOKING_PREFIX),
    )
    .forEach((key) => localStorage.removeItem(key));
}
