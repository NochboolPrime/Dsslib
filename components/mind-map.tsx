"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface MindMapNode {
  id: string
  label: string
  children?: MindMapNode[]
  color?: string
}

const mindMapData: MindMapNode = {
  id: "root",
  label: "Тестирование DSS",
  children: [
    {
      id: "functional",
      label: "Функциональное",
      color: "bg-primary text-primary-foreground",
      children: [
        { id: "f1", label: "CRUD задач" },
        { id: "f2", label: "Валидация ввода" },
        { id: "f3", label: "Фильтрация и поиск" },
        { id: "f4", label: "Сортировка" },
        { id: "f5", label: "Изменение статуса" },
      ],
    },
    {
      id: "ux",
      label: "UX / Юзабилити",
      color: "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]",
      children: [
        { id: "u1", label: "Навигация" },
        { id: "u2", label: "Адаптивность" },
        { id: "u3", label: "Обратная связь" },
        { id: "u4", label: "Доступность" },
      ],
    },
    {
      id: "data",
      label: "Данные",
      color: "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))]",
      children: [
        { id: "d1", label: "Граничные значения" },
        { id: "d2", label: "Пустые поля" },
        { id: "d3", label: "Спецсимволы" },
        { id: "d4", label: "Длинные строки" },
      ],
    },
    {
      id: "security",
      label: "Безопасность",
      color: "bg-destructive text-destructive-foreground",
      children: [
        { id: "s1", label: "XSS-инъекции" },
        { id: "s2", label: "Валидация входных данных" },
        { id: "s3", label: "Санитизация" },
      ],
    },
    {
      id: "exploratory",
      label: "Исследовательское",
      color: "bg-secondary text-secondary-foreground",
      children: [
        { id: "e1", label: "Быстрые действия" },
        { id: "e2", label: "Нетипичные сценарии" },
        { id: "e3", label: "Стресс-тестирование" },
      ],
    },
  ],
}

function MindMapBranch({
  node,
  activeId,
  onSelect,
}: {
  node: MindMapNode
  activeId: string | null
  onSelect: (id: string) => void
}) {
  const isActive = activeId === node.id
  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={() => onSelect(node.id)}
        className={cn(
          "rounded-lg border border-border px-4 py-2 text-sm font-medium shadow-sm transition-all hover:shadow-md",
          node.color || "bg-card text-card-foreground",
          isActive && "ring-2 ring-ring ring-offset-2"
        )}
      >
        {node.label}
      </button>
      {node.children && node.children.length > 0 && (
        <div className="flex flex-col items-center gap-1">
          <div className="h-4 w-px bg-border" />
          <div className="flex flex-wrap justify-center gap-2">
            {node.children.map((child) => (
              <button
                type="button"
                key={child.id}
                onClick={() => onSelect(child.id)}
                className={cn(
                  "rounded-md border border-border bg-card px-3 py-1.5 text-xs text-card-foreground transition-all hover:bg-muted",
                  activeId === child.id && "ring-2 ring-ring"
                )}
              >
                {child.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export function MindMap() {
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">
          Этап 1. Mind Map - Планирование тестирования
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-6">
          {/* Root */}
          <div className="rounded-xl border-2 border-primary bg-primary/10 px-6 py-3 text-lg font-bold text-foreground">
            {mindMapData.label}
          </div>
          {/* Connecting lines */}
          <div className="flex items-start gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-6 w-px bg-border" />
            ))}
          </div>
          {/* Branches */}
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {mindMapData.children?.map((branch) => (
              <MindMapBranch
                key={branch.id}
                node={branch}
                activeId={activeId}
                onSelect={setActiveId}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-border bg-muted/50 p-4">
          <h4 className="mb-2 font-semibold text-foreground">Описание стратегии</h4>
          <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
            <li>
              <strong className="text-foreground">Функциональное:</strong> Проверка CRUD-операций, валидации, фильтрации и сортировки задач
            </li>
            <li>
              <strong className="text-foreground">UX:</strong> Тестирование навигации, адаптивности, обратной связи и доступности интерфейса
            </li>
            <li>
              <strong className="text-foreground">Данные:</strong> Граничные значения, пустые поля, спецсимволы и длинные строки
            </li>
            <li>
              <strong className="text-foreground">Безопасность:</strong> Защита от XSS-инъекций и валидация входных данных
            </li>
            <li>
              <strong className="text-foreground">Исследовательское:</strong> Нетипичные сценарии, быстрые повторные действия, стресс-тесты
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
