"use client"

import { TaskProvider } from "@/lib/task-context"
import { AppHeader } from "@/components/app-header"
import { TaskStats } from "@/components/task-stats"
import { AddTaskDialog } from "@/components/add-task-dialog"
import { TaskList } from "@/components/task-list"

export default function Page() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-background">
        <AppHeader />
        <main className="mx-auto max-w-7xl px-4 py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Менеджер задач</h1>
              <p className="mt-1 text-muted-foreground">
                Управляйте своими задачами эффективно
              </p>
            </div>
            <AddTaskDialog />
          </div>
          <div className="mb-8">
            <TaskStats />
          </div>
          <TaskList />
        </main>
      </div>
    </TaskProvider>
  )
}
