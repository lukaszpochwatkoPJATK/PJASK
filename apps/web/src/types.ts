export type Member = {
  id: string
  name: string
  initials: string
  role: string
  isMe?: boolean
}

export type TaskStatus = 'todo' | 'in-progress' | 'done'

export type Task = {
  id: string
  title: string
  assigneeId: string
  dueDate: string
  status: TaskStatus
}

export type ProjectFile = {
  id: string
  name: string
  addedById: string
  addedAt: string
  sizeMb: number
}

export type Project = {
  id: string
  name: string
  course: string
  teacher: string
  deadline: string
}

export type Screen = 'overview' | 'members' | 'warning' | 'submit' | 'gallery'

export type ScreenProps = {
  selectedId: string | null
  onNavigate: (screen: Screen, id?: string) => void
  remindedIds: string[]
  notice: string | null
  onRemindSent: (memberId: string) => void
  onCloseNotice: () => void
}
