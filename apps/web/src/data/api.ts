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

export function getTasks(): Task[] {
  return tasks
}

export function getMemberTasks(memberId: string): Task[] {
  return tasks.filter((t) => t.assigneeId === memberId)
}

export function isOverdue(task: Task): boolean {
  const endOfDueDay = new Date(`${task.dueDate}T23:59`)
  return task.status !== 'done' && endOfDueDay < new Date()
}

export function getOverdueTasks(): Task[] {
  return tasks.filter(isOverdue)
}

export function getFiles(): ProjectFile[] {
  return files
}
