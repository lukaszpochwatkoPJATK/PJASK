import type { Member, Project, ProjectFile, Task } from '../types'
import { files, members, project, tasks } from './project'

export function getProject(): Project {
  return project
}

export function getMembers(): Member[] {
  return members
}

export function getMember(id: string): Member | undefined {
  return members.find((m) => m.id === id)
}

export function getMe(): Member | undefined {
  return members.find((m) => m.isMe)
}

// Wariant ścieżki z Figmy P6-P10: wszystkie zadania zamknięte, projekt można oddać.
// Włącza się adresem z ?zamkniete, np. http://localhost:5173/?zamkniete
const allTasksClosed =
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('zamkniete')

export function getTasks(): Task[] {
  if (allTasksClosed) {
    return tasks.map((t) => ({ ...t, status: 'done' }))
  }
  return tasks
}

export function getMemberTasks(memberId: string): Task[] {
  return getTasks().filter((t) => t.assigneeId === memberId)
}

export function isOverdue(task: Task): boolean {
  const endOfDueDay = new Date(`${task.dueDate}T23:59`)
  return task.status !== 'done' && endOfDueDay < new Date()
}

export function getOverdueTasks(): Task[] {
  return getTasks().filter(isOverdue)
}

export function getFiles(): ProjectFile[] {
  return files
}
