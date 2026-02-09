"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import { type Task, type Priority, type Status, createTask } from "./task-store"

interface TaskContextType {
  tasks: Task[]
  addTask: (title: string, description: string, priority: Priority) => Task
  updateTask: (id: string, updates: Partial<Pick<Task, "title" | "description" | "priority" | "status">>) => void
  deleteTask: (id: string) => void
  getTask: (id: string) => Task | undefined
}

const TaskContext = createContext<TaskContextType | null>(null)

const INITIAL_TASKS: Task[] = [
  {
    id: "demo-1",
    title: "Настроить авторизацию пользователей",
    description: "Реализовать систему регистрации и входа с JWT-токенами",
    priority: "high",
    status: "done",
    createdAt: "2026-01-15T10:00:00Z",
    updatedAt: "2026-01-20T14:30:00Z",
  },
  {
    id: "demo-2",
    title: "Создать REST API для задач",
    description: "Разработать CRUD-эндпоинты для управления задачами",
    priority: "high",
    status: "in-progress",
    createdAt: "2026-01-18T09:00:00Z",
    updatedAt: "2026-01-25T11:00:00Z",
  },
  {
    id: "demo-3",
    title: "Добавить фильтрацию задач",
    description: "Фильтрация по статусу, приоритету и поиск по тексту",
    priority: "medium",
    status: "in-progress",
    createdAt: "2026-01-20T08:00:00Z",
    updatedAt: "2026-01-22T16:00:00Z",
  },
  {
    id: "demo-4",
    title: "Написать документацию API",
    description: "Описать все эндпоинты в формате OpenAPI/Swagger",
    priority: "low",
    status: "todo",
    createdAt: "2026-01-22T12:00:00Z",
    updatedAt: "2026-01-22T12:00:00Z",
  },
  {
    id: "demo-5",
    title: "Оптимизировать производительность",
    description: "Провести профилирование и оптимизировать медленные запросы к БД",
    priority: "medium",
    status: "todo",
    createdAt: "2026-01-25T07:00:00Z",
    updatedAt: "2026-01-25T07:00:00Z",
  },
]

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS)

  const addTask = useCallback((title: string, description: string, priority: Priority) => {
    const task = createTask(title, description, priority)
    setTasks((prev) => [task, ...prev])
    return task
  }, [])

  const updateTask = useCallback(
    (id: string, updates: Partial<Pick<Task, "title" | "description" | "priority" | "status">>) => {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
        )
      )
    },
    []
  )

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const getTask = useCallback(
    (id: string) => {
      return tasks.find((t) => t.id === id)
    },
    [tasks]
  )

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, getTask }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error("useTasks must be used within TaskProvider")
  return ctx
}
