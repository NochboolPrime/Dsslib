export type Priority = "high" | "medium" | "low"
export type Status = "todo" | "in-progress" | "done"

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  status: Status
  createdAt: string
  updatedAt: string
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9)
}

export function createTask(title: string, description: string, priority: Priority): Task {
  const now = new Date().toISOString()
  return {
    id: generateId(),
    title: title.trim(),
    description: description.trim(),
    priority,
    status: "todo",
    createdAt: now,
    updatedAt: now,
  }
}

export function validateTask(title: string): { valid: boolean; error?: string } {
  if (!title || title.trim().length === 0) {
    return { valid: false, error: "Название задачи не может быть пустым" }
  }
  if (title.trim().length < 3) {
    return { valid: false, error: "Название должно содержать минимум 3 символа" }
  }
  if (title.trim().length > 100) {
    return { valid: false, error: "Название не должно превышать 100 символов" }
  }
  return { valid: true }
}

export function filterTasks(
  tasks: Task[],
  filters: { status?: Status; priority?: Priority; search?: string }
): Task[] {
  let result = [...tasks]

  if (filters.status) {
    result = result.filter((t) => t.status === filters.status)
  }
  if (filters.priority) {
    result = result.filter((t) => t.priority === filters.priority)
  }
  if (filters.search && filters.search.trim()) {
    const query = filters.search.toLowerCase().trim()
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
    )
  }

  return result
}

export function sortTasks(tasks: Task[], by: "priority" | "date" | "status"): Task[] {
  const copy = [...tasks]
  const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 }
  const statusOrder: Record<Status, number> = { todo: 0, "in-progress": 1, done: 2 }

  switch (by) {
    case "priority":
      return copy.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
    case "status":
      return copy.sort((a, b) => statusOrder[a.status] - statusOrder[b.status])
    case "date":
      return copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    default:
      return copy
  }
}

export function getTaskStats(tasks: Task[]) {
  return {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    done: tasks.filter((t) => t.status === "done").length,
    high: tasks.filter((t) => t.priority === "high").length,
    medium: tasks.filter((t) => t.priority === "medium").length,
    low: tasks.filter((t) => t.priority === "low").length,
  }
}
