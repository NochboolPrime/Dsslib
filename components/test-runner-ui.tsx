"use client"

import { useState, useCallback } from "react"
import { Play, CheckCircle2, XCircle, Clock, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { runAllTests, getAllTests, type TestResult, type TestLevel } from "@/lib/test-runner"
import { cn } from "@/lib/utils"

const levelLabels: Record<TestLevel, string> = {
  unit: "Unit",
  integration: "Integration",
  e2e: "E2E",
}

const levelColors: Record<TestLevel, string> = {
  unit: "bg-primary/10 text-primary border-primary/20",
  integration: "bg-[hsl(var(--warning)/0.1)] text-[hsl(var(--warning))] border-[hsl(var(--warning)/0.2)]",
  e2e: "bg-[hsl(var(--success)/0.1)] text-[hsl(var(--success))] border-[hsl(var(--success)/0.2)]",
}

export function TestRunnerUI() {
  const [results, setResults] = useState<TestResult[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [hasRun, setHasRun] = useState(false)

  const totalTests = getAllTests().length
  const passed = results.filter((r) => r.status === "passed").length
  const failed = results.filter((r) => r.status === "failed").length
  const completed = results.filter((r) => r.status === "passed" || r.status === "failed").length
  const progress = totalTests > 0 ? (completed / totalTests) * 100 : 0

  const handleRun = useCallback(async () => {
    setIsRunning(true)
    setResults([])
    setHasRun(true)

    await runAllTests((result) => {
      setResults((prev) => {
        const existing = prev.findIndex((r) => r.name === result.name)
        if (existing >= 0) {
          const next = [...prev]
          next[existing] = result
          return next
        }
        return [...prev, result]
      })
    })

    setIsRunning(false)
  }, [])

  return (
    <Card className="border-border">
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-card-foreground">
            Этап 3. Автоматизированные тесты
          </CardTitle>
          <Button onClick={handleRun} disabled={isRunning} className="gap-2">
            {isRunning ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            {isRunning ? "Выполняется..." : "Запустить все тесты"}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        {/* Progress bar */}
        {(isRunning || hasRun) && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Прогресс: {completed} / {totalTests}
              </span>
              <div className="flex gap-4">
                <span className="flex items-center gap-1 text-[hsl(var(--success))]">
                  <CheckCircle2 className="h-4 w-4" />
                  {passed} пройдено
                </span>
                <span className="flex items-center gap-1 text-destructive">
                  <XCircle className="h-4 w-4" />
                  {failed} провалено
                </span>
              </div>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {/* Summary cards */}
        {hasRun && !isRunning && (
          <div className="grid grid-cols-3 gap-4">
            {(["unit", "integration", "e2e"] as TestLevel[]).map((level) => {
              const levelResults = results.filter((r) => r.level === level)
              const levelPassed = levelResults.filter((r) => r.status === "passed").length
              const levelTotal = levelResults.length
              const totalDuration = levelResults.reduce((acc, r) => acc + r.duration, 0)
              return (
                <Card key={level} className="border-border">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className={levelColors[level]}>
                        {levelLabels[level]}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {totalDuration.toFixed(1)}ms
                      </span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-card-foreground">
                      {levelPassed}/{levelTotal}
                    </p>
                    <p className="text-xs text-muted-foreground">тестов пройдено</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Test results list */}
        {results.length > 0 && (
          <div className="flex flex-col gap-1.5">
            {results.map((result) => (
              <div
                key={result.name}
                className={cn(
                  "flex items-start gap-3 rounded-lg border border-border px-4 py-3 transition-colors",
                  result.status === "passed" && "bg-[hsl(var(--success)/0.03)]",
                  result.status === "failed" && "bg-destructive/5",
                  result.status === "running" && "bg-accent/50"
                )}
              >
                <div className="mt-0.5 shrink-0">
                  {result.status === "running" && (
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  )}
                  {result.status === "passed" && (
                    <CheckCircle2 className="h-4 w-4 text-[hsl(var(--success))]" />
                  )}
                  {result.status === "failed" && (
                    <XCircle className="h-4 w-4 text-destructive" />
                  )}
                  {result.status === "pending" && (
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {result.name}
                    </span>
                    <Badge variant="outline" className={cn("text-[10px]", levelColors[result.level])}>
                      {levelLabels[result.level]}
                    </Badge>
                    {result.testCaseId && (
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {result.testCaseId}
                      </span>
                    )}
                  </div>
                  {result.error && (
                    <p className="mt-1 font-mono text-xs text-destructive">{result.error}</p>
                  )}
                </div>
                {result.duration > 0 && (
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {result.duration}ms
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Instructions */}
        {!hasRun && (
          <div className="rounded-lg border border-dashed border-border p-8 text-center">
            <p className="text-lg font-medium text-muted-foreground">
              Нажмите кнопку для запуска тестов
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {totalTests} тестов: Unit, Integration, E2E
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
