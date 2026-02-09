"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

export interface TestCase {
  id: string
  name: string
  steps: string
  expected: string
  priority: "High" | "Medium" | "Low"
  type: "Позитивный" | "Негативный" | "Граничный"
}

export const testCases: TestCase[] = [
  {
    id: "TC-001",
    name: "Создание задачи с валидными данными",
    steps: "1. Нажать 'Добавить задачу' 2. Заполнить название и описание 3. Нажать 'Создать'",
    expected: "Задача добавлена в список, счетчик обновлен",
    priority: "High",
    type: "Позитивный",
  },
  {
    id: "TC-002",
    name: "Создание задачи с пустым названием",
    steps: "1. Нажать 'Добавить задачу' 2. Оставить поле названия пустым 3. Нажать 'Создать'",
    expected: "Ошибка валидации: 'Название задачи не может быть пустым'",
    priority: "High",
    type: "Негативный",
  },
  {
    id: "TC-003",
    name: "Создание задачи с коротким названием (2 символа)",
    steps: "1. Нажать 'Добавить задачу' 2. Ввести 'Аб' 3. Нажать 'Создать'",
    expected: "Ошибка: 'Название должно содержать минимум 3 символа'",
    priority: "High",
    type: "Граничный",
  },
  {
    id: "TC-004",
    name: "Создание задачи с названием 3 символа",
    steps: "1. Нажать 'Добавить задачу' 2. Ввести 'Абв' 3. Нажать 'Создать'",
    expected: "Задача успешно создана",
    priority: "Medium",
    type: "Граничный",
  },
  {
    id: "TC-005",
    name: "Создание задачи с названием 100 символов",
    steps: "1. Ввести строку из 100 символов 2. Нажать 'Создать'",
    expected: "Задача успешно создана",
    priority: "Medium",
    type: "Граничный",
  },
  {
    id: "TC-006",
    name: "Создание задачи с названием 101 символ",
    steps: "1. Ввести строку из 101 символа 2. Нажать 'Создать'",
    expected: "Ошибка: 'Название не должно превышать 100 символов'",
    priority: "Medium",
    type: "Граничный",
  },
  {
    id: "TC-007",
    name: "Удаление задачи",
    steps: "1. Навести на задачу 2. Нажать кнопку удаления",
    expected: "Задача удалена из списка, счетчик обновлен",
    priority: "High",
    type: "Позитивный",
  },
  {
    id: "TC-008",
    name: "Редактирование названия задачи",
    steps: "1. Нажать кнопку редактирования 2. Изменить название 3. Нажать 'Сохранить'",
    expected: "Название задачи обновлено",
    priority: "High",
    type: "Позитивный",
  },
  {
    id: "TC-009",
    name: "Изменение статуса задачи",
    steps: "1. Открыть редактирование 2. Изменить статус на 'В работе' 3. Сохранить",
    expected: "Статус задачи обновлен, бейдж изменен",
    priority: "High",
    type: "Позитивный",
  },
  {
    id: "TC-010",
    name: "Изменение приоритета задачи",
    steps: "1. Открыть редактирование 2. Изменить приоритет 3. Сохранить",
    expected: "Приоритет обновлен, бейдж изменен",
    priority: "High",
    type: "Позитивный",
  },
  {
    id: "TC-011",
    name: "Фильтрация по статусу 'В работе'",
    steps: "1. Выбрать фильтр статуса 'В работе'",
    expected: "Отображаются только задачи со статусом 'В работе'",
    priority: "High",
    type: "Позитивный",
  },
  {
    id: "TC-012",
    name: "Фильтрация по приоритету 'Высокий'",
    steps: "1. Выбрать фильтр приоритета 'Высокий'",
    expected: "Отображаются только задачи с высоким приоритетом",
    priority: "Medium",
    type: "Позитивный",
  },
  {
    id: "TC-013",
    name: "Поиск задачи по названию",
    steps: "1. Ввести часть названия в поле поиска",
    expected: "Отображаются только задачи, содержащие введенный текст",
    priority: "High",
    type: "Позитивный",
  },
  {
    id: "TC-014",
    name: "Поиск несуществующей задачи",
    steps: "1. Ввести несуществующий текст 'xyz123zzz'",
    expected: "Отображается сообщение 'Задач не найдено'",
    priority: "Medium",
    type: "Негативный",
  },
  {
    id: "TC-015",
    name: "Сортировка по приоритету",
    steps: "1. Выбрать сортировку 'По приоритету'",
    expected: "Задачи отсортированы: Высокий -> Средний -> Низкий",
    priority: "Medium",
    type: "Позитивный",
  },
  {
    id: "TC-016",
    name: "Сортировка по дате",
    steps: "1. Выбрать сортировку 'По дате'",
    expected: "Задачи отсортированы по дате создания (новые сверху)",
    priority: "Medium",
    type: "Позитивный",
  },
  {
    id: "TC-017",
    name: "Сортировка по статусу",
    steps: "1. Выбрать сортировку 'По статусу'",
    expected: "Задачи отсортированы: К выполнению -> В работе -> Выполнено",
    priority: "Low",
    type: "Позитивный",
  },
  {
    id: "TC-018",
    name: "Статистика обновляется при добавлении",
    steps: "1. Запомнить значение 'Всего задач' 2. Добавить новую задачу",
    expected: "Счетчик 'Всего задач' увеличился на 1",
    priority: "Medium",
    type: "Позитивный",
  },
  {
    id: "TC-019",
    name: "Генерация уникальных ID",
    steps: "1. Создать 10 задач подряд",
    expected: "Все задачи имеют уникальные ID",
    priority: "High",
    type: "Позитивный",
  },
  {
    id: "TC-020",
    name: "Ввод спецсимволов в название",
    steps: "1. Ввести '<script>alert(1)</script>' как название",
    expected: "Текст отображается как обычный текст, скрипт не выполняется",
    priority: "High",
    type: "Негативный",
  },
  {
    id: "TC-021",
    name: "Фильтрация с пустым результатом",
    steps: "1. Установить фильтр, при котором нет задач",
    expected: "Сообщение 'Задач не найдено'",
    priority: "Low",
    type: "Негативный",
  },
  {
    id: "TC-022",
    name: "Комбинированная фильтрация",
    steps: "1. Установить фильтр статуса и приоритета одновременно",
    expected: "Отображаются задачи, соответствующие обоим фильтрам",
    priority: "Medium",
    type: "Позитивный",
  },
  {
    id: "TC-023",
    name: "Редактирование с пустым названием",
    steps: "1. Открыть редактирование 2. Очистить название 3. Сохранить",
    expected: "Ошибка валидации, изменения не сохранены",
    priority: "High",
    type: "Негативный",
  },
  {
    id: "TC-024",
    name: "Обновление даты при редактировании",
    steps: "1. Отредактировать задачу 2. Сохранить",
    expected: "Поле updatedAt обновлено на текущее время",
    priority: "Low",
    type: "Позитивный",
  },
  {
    id: "TC-025",
    name: "Поиск по описанию задачи",
    steps: "1. Ввести текст, который есть только в описании",
    expected: "Задача найдена по тексту описания",
    priority: "Medium",
    type: "Позитивный",
  },
]

const priorityColors: Record<string, string> = {
  High: "bg-destructive/10 text-destructive border-destructive/20",
  Medium: "bg-[hsl(var(--warning)/0.1)] text-[hsl(var(--warning))] border-[hsl(var(--warning)/0.2)]",
  Low: "bg-muted text-muted-foreground border-border",
}

const typeColors: Record<string, string> = {
  "Позитивный": "bg-[hsl(var(--success)/0.1)] text-[hsl(var(--success))] border-[hsl(var(--success)/0.2)]",
  "Негативный": "bg-destructive/10 text-destructive border-destructive/20",
  "Граничный": "bg-accent text-accent-foreground border-primary/20",
}

export function TestCasesTable() {
  const [filterPriority, setFilterPriority] = useState("all")
  const [filterType, setFilterType] = useState("all")

  const filtered = testCases.filter((tc) => {
    if (filterPriority !== "all" && tc.priority !== filterPriority) return false
    if (filterType !== "all" && tc.type !== filterType) return false
    return true
  })

  return (
    <Card className="border-border">
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-card-foreground">
            Этап 2. Тест-кейсы ({filtered.length} из {testCases.length})
          </CardTitle>
          <div className="flex gap-2">
            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="w-[130px]">
                <SelectValue placeholder="Приоритет" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Тип" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все типы</SelectItem>
                <SelectItem value="Позитивный">Позитивный</SelectItem>
                <SelectItem value="Негативный">Негативный</SelectItem>
                <SelectItem value="Граничный">Граничный</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">ID</TableHead>
                <TableHead>Название</TableHead>
                <TableHead className="hidden lg:table-cell">Шаги</TableHead>
                <TableHead className="hidden md:table-cell">Ожидаемый результат</TableHead>
                <TableHead className="w-[100px]">Приоритет</TableHead>
                <TableHead className="w-[120px]">Тип</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((tc) => (
                <TableRow key={tc.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{tc.id}</TableCell>
                  <TableCell className="font-medium text-foreground">{tc.name}</TableCell>
                  <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">{tc.steps}</TableCell>
                  <TableCell className="hidden text-sm text-muted-foreground md:table-cell">{tc.expected}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("text-xs", priorityColors[tc.priority])}>
                      {tc.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("text-xs", typeColors[tc.type])}>
                      {tc.type}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
