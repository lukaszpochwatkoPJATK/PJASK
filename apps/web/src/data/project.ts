import type { Member, Project, ProjectFile, Task } from '../types'

export const project: Project = {
  id: 'p1',
  name: 'RTE – aplikacja webowa',
  course: 'RTE – Projektowanie aplikacji webowych',
  teacher: 'dr Marek Zawadzki',
  deadline: '2026-12-18T23:59',
}

export const members: Member[] = [
  { id: 'm1', name: 'Kamil Nowak', initials: 'KN', role: 'Lider', isMe: true },
  { id: 'm2', name: 'Kacper Wójcik', initials: 'KW', role: 'Projektant UI' },
  { id: 'm3', name: 'Ola Wiśniewska', initials: 'OW', role: 'Badaczka UX' },
  { id: 'm4', name: 'Marek Zieliński', initials: 'MZ', role: 'Dokumentacja' },
  {
    id: 'm5',
    name: 'Małgorzata Żądło-Grzegorzewska-Szczęsna',
    initials: 'MŻ',
    role: '',
  },
]

export const tasks: Task[] = [
  { id: 't1', title: 'Persony', assigneeId: 'm1', dueDate: '2026-10-20', status: 'done' },
  { id: 't2', title: 'User flow', assigneeId: 'm3', dueDate: '2026-10-22', status: 'done' },
  { id: 't3', title: 'Moodboard', assigneeId: 'm2', dueDate: '2026-10-30', status: 'done' },
  {
    id: 't4',
    title: 'Mapa user story',
    assigneeId: 'm2',
    dueDate: '2026-10-27',
    status: 'in-progress',
  },
  {
    id: 't5',
    title: 'Research konkurencji',
    assigneeId: 'm3',
    dueDate: '2026-10-24',
    status: 'todo',
  },
  {
    id: 't6',
    title: 'Makiety ekranów',
    assigneeId: 'm4',
    dueDate: '2026-11-11',
    status: 'in-progress',
  },
  {
    id: 't7',
    title:
      'Raport końcowy z testów użyteczności z wnioskami, poprawkami i porównaniem wersji przed i po testach',
    assigneeId: 'm1',
    dueDate: '2026-12-18',
    status: 'in-progress',
  },
  { id: 't8', title: 'Prezentacja', assigneeId: 'm3', dueDate: '2026-12-18', status: 'todo' },
  { id: 't9', title: 'Dokumentacja', assigneeId: 'm4', dueDate: '2026-12-15', status: 'done' },
  {
    id: 't10',
    title: 'Zaproszenia do projektu',
    assigneeId: 'm1',
    dueDate: '2026-10-15',
    status: 'done',
  },
]

export const files: ProjectFile[] = [
  {
    id: 'f1',
    name: 'RTE_raport_koncowy_v3.pdf',
    addedById: 'm3',
    addedAt: '2026-12-14',
    sizeMb: 2.4,
  },
  {
    id: 'f2',
    name: 'RTE_raport_koncowy_v2.pdf',
    addedById: 'm3',
    addedAt: '2026-12-10',
    sizeMb: 2.1,
  },
  { id: 'f3', name: 'RTE_prototyp_link.pdf', addedById: 'm2', addedAt: '2026-12-12', sizeMb: 0 },
]
