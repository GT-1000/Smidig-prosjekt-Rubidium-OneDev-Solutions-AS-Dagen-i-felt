import type { Job } from '../types/Job';

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Montering av kjøkken',
    customer: 'Testkunde 1',
    contactPerson: 'Ola Eksempel',
    address: 'Eksempelveien 10',
    startTime: '08:00',
    endTime: '09:30',
    status: 'completed',
  },
  {
    id: '2',
    title: 'Reparasjon av vannlekkasje',
    customer: 'Testkunde 2',
    contactPerson: 'Kari Eksempel',
    address: 'Eksempelveien 24',
    startTime: '10:00',
    endTime: '11:30',
    status: 'in-progress',
  },
  {
    id: '3',
    title: 'Befaring av bad',
    customer: 'Testkunde 3',
    contactPerson: 'Per Eksempel',
    address: 'Eksempelveien 32',
    startTime: '13:00',
    endTime: '14:30',
    status: 'upcoming',
  },
];
