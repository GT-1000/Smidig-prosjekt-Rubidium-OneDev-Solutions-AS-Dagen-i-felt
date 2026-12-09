import { jobs } from "../data/jobs";
import type { Job, WorkReport } from "../types/Job";

const STORAGE_PREFIX = "rubidium-report-";

export function loadJobs(): Job[] {
  return jobs.map((job) => {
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
    .filter((key) => key.startsWith(STORAGE_PREFIX))
    .forEach((key) => localStorage.removeItem(key));
}
