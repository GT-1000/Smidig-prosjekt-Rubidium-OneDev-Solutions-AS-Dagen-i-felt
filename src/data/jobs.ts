import type { Job } from "../types/Job";
import { getLocalDate } from "../utils/date";

function getDemoDate(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return getLocalDate(date);
}

export const jobs: Job[] = [
  {
    id: "1",
    title: "Montering av kjøkken",
    description: "Montere kjøkkenskap, benkeplate og tilhørende utstyr.",
    customer: "Testkunde 1",
    contactPerson: "Ola Eksempel",
    address: "Eksempelveien 10",
    date: getDemoDate(0),
    startTime: "08:00",
    endTime: "09:30",
    status: "completed",
  },
  {
    id: "2",
    title: "Reparasjon av vannlekkasje",
    description:
      "Lokalisere vannlekkasjen, reparere skaden og kontrollere rørene.",
    customer: "Testkunde 2",
    contactPerson: "Kari Eksempel",
    address: "Eksempelveien 24",
    date: getDemoDate(0),
    startTime: "10:00",
    endTime: "11:30",
    status: "in-progress",
  },
  {
    id: "3",
    title: "Befaring av bad",
    description:
      "Undersøke badets tilstand og kartlegge behov for utbedringer.",
    customer: "Testkunde 3",
    contactPerson: "Per Eksempel",
    address: "Eksempelveien 32",
    date: getDemoDate(0),
    startTime: "13:00",
    endTime: "14:30",
    status: "upcoming",
  },
  {
    id: "4",
    title: "Montering av baderomsinnredning",
    description: "Montere baderomsskap, servant og tilhørende innredning.",
    customer: "Testkunde 4",
    contactPerson: "Anne Eksempel",
    address: "Eksempelveien 45",
    date: getDemoDate(1),
    startTime: "09:00",
    endTime: "11:30",
    status: "upcoming",
  },
  {
    id: "5",
    title: "Kontroll av rørinstallasjon",
    description: "Kontrollere rørinstallasjoner for lekkasjer og synlige feil.",
    customer: "Testkunde 5",
    contactPerson: "Erik Eksempel",
    address: "Eksempelveien 52",
    date: getDemoDate(3),
    startTime: "10:00",
    endTime: "12:00",
    status: "upcoming",
  },
  {
    id: "6",
    title: "Vedlikehold av kjøkken",
    description:
      "Kontrollere kjøkkeninnredning og utføre nødvendig vedlikehold.",
    customer: "Testkunde 6",
    contactPerson: "Maria Eksempel",
    address: "Eksempelveien 68",
    date: getDemoDate(10),
    startTime: "08:00",
    endTime: "10:00",
    status: "upcoming",
  },
];
