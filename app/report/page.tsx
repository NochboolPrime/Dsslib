"use client"

import { AppHeader } from "@/components/app-header"
import { MindMap } from "@/components/mind-map"
import { TestCasesTable } from "@/components/test-cases-table"
import { TestRunnerUI } from "@/components/test-runner-ui"
import { FormalReport } from "@/components/formal-report"
import { TaskProvider } from "@/lib/task-context"

export default function ReportPage() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-background">
        <AppHeader />
        <main className="mx-auto max-w-7xl px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Отчет и тестирование</h1>
            <p className="mt-1 text-muted-foreground">
              Планирование, тест-кейсы, автоматизированные тесты и итоговый отчет
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {/* Stage 1 - Mind Map */}
            <MindMap />

            {/* Stage 2 - Test Cases */}
            <TestCasesTable />

            {/* Stage 3 - Automated Tests */}
            <TestRunnerUI />

            {/* Report */}
            <FormalReport />
          </div>
        </main>
      </div>
    </TaskProvider>
  )
}
