"use client"

import { ListTodo, Clock, CheckCircle2, AlertTriangle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useTasks } from "@/lib/task-context"
import { getTaskStats } from "@/lib/task-store"

export function TaskStats() {
  const { tasks } = useTasks()
  const stats = getTaskStats(tasks)

  const cards = [
    {
      label: "Всего задач",
      value: stats.total,
      icon: ListTodo,
      color: "text-primary bg-accent",
    },
    {
      label: "К выполнению",
      value: stats.todo,
      icon: Clock,
      color: "text-[hsl(var(--warning))] bg-[hsl(var(--warning)/0.1)]",
    },
    {
      label: "В работе",
      value: stats.inProgress,
      icon: AlertTriangle,
      color: "text-primary bg-accent",
    },
    {
      label: "Выполнено",
      value: stats.done,
      icon: CheckCircle2,
      color: "text-[hsl(var(--success))] bg-[hsl(var(--success)/0.1)]",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label} className="border-border">
          <CardContent className="flex items-center gap-4 p-4">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${card.color}`}>
              <card.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{card.label}</p>
              <p className="text-2xl font-bold text-card-foreground">{card.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
