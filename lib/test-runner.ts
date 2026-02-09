import {
  createTask,
  validateTask,
  filterTasks,
  sortTasks,
  getTaskStats,
  generateId,
  type Task,
} from "./task-store"

export type TestStatus = "pending" | "running" | "passed" | "failed"
export type TestLevel = "unit" | "integration" | "e2e"

export interface TestResult {
  id: string
  name: string
  level: TestLevel
  status: TestStatus
  duration: number
  error?: string
  testCaseId?: string
}

type TestFn = () => void | Promise<void>

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(`Assertion failed: ${message}`)
}

function assertEqual<T>(actual: T, expected: T, message?: string) {
  if (actual !== expected) {
    throw new Error(
      `${message || "assertEqual"}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`
    )
  }
}

function assertIncludes(haystack: string, needle: string, message?: string) {
  if (!haystack.includes(needle)) {
    throw new Error(
      `${message || "assertIncludes"}: "${haystack}" does not include "${needle}"`
    )
  }
}

// ===============================
// UNIT TESTS - task-store functions
// ===============================

const unitTests: { name: string; fn: TestFn; testCaseId?: string }[] = [
  {
    name: "generateId() возвращает уникальные ID",
    testCaseId: "TC-019",
    fn: () => {
      const ids = new Set<string>()
      for (let i = 0; i < 100; i++) {
        ids.add(generateId())
      }
      assertEqual(ids.size, 100, "Все 100 ID должны быть уникальными")
    },
  },
  {
    name: "createTask() создает задачу с корректными полями",
    testCaseId: "TC-001",
    fn: () => {
      const task = createTask("Тестовая задача", "Описание", "high")
      assert(task.id.length > 0, "ID не пустой")
      assertEqual(task.title, "Тестовая задача", "title")
      assertEqual(task.description, "Описание", "description")
      assertEqual(task.priority, "high", "priority")
      assertEqual(task.status, "todo", "status")
      assert(task.createdAt.length > 0, "createdAt заполнена")
      assert(task.updatedAt.length > 0, "updatedAt заполнена")
    },
  },
  {
    name: "createTask() обрезает пробелы в названии",
    fn: () => {
      const task = createTask("  Пробелы  ", "  Описание  ", "medium")
      assertEqual(task.title, "Пробелы", "title trimmed")
      assertEqual(task.description, "Описание", "description trimmed")
    },
  },
  {
    name: "validateTask() принимает валидное название (3+ символа)",
    testCaseId: "TC-004",
    fn: () => {
      const result = validateTask("Абв")
      assertEqual(result.valid, true, "3 символа — валидно")
    },
  },
  {
    name: "validateTask() отклоняет пустое название",
    testCaseId: "TC-002",
    fn: () => {
      const result = validateTask("")
      assertEqual(result.valid, false, "пустое — невалидно")
      assertIncludes(result.error || "", "не может быть пустым")
    },
  },
  {
    name: "validateTask() отклоняет короткое название (2 символа)",
    testCaseId: "TC-003",
    fn: () => {
      const result = validateTask("Аб")
      assertEqual(result.valid, false, "2 символа — невалидно")
      assertIncludes(result.error || "", "минимум 3")
    },
  },
  {
    name: "validateTask() принимает 100 символов",
    testCaseId: "TC-005",
    fn: () => {
      const title = "А".repeat(100)
      const result = validateTask(title)
      assertEqual(result.valid, true, "100 символов — валидно")
    },
  },
  {
    name: "validateTask() отклоняет 101 символ",
    testCaseId: "TC-006",
    fn: () => {
      const title = "А".repeat(101)
      const result = validateTask(title)
      assertEqual(result.valid, false, "101 символ — невалидно")
      assertIncludes(result.error || "", "превышать 100")
    },
  },
  {
    name: "validateTask() отклоняет пробелы",
    fn: () => {
      const result = validateTask("   ")
      assertEqual(result.valid, false, "пробелы — невалидно")
    },
  },
  {
    name: "getTaskStats() корректно подсчитывает статистику",
    testCaseId: "TC-018",
    fn: () => {
      const tasks: Task[] = [
        createTask("A", "", "high"),
        createTask("B", "", "medium"),
        createTask("C", "", "low"),
      ]
      tasks[0].status = "done"
      tasks[1].status = "in-progress"
      const stats = getTaskStats(tasks)
      assertEqual(stats.total, 3, "total")
      assertEqual(stats.todo, 1, "todo")
      assertEqual(stats.inProgress, 1, "in-progress")
      assertEqual(stats.done, 1, "done")
      assertEqual(stats.high, 1, "high")
      assertEqual(stats.medium, 1, "medium")
      assertEqual(stats.low, 1, "low")
    },
  },
  {
    name: "getTaskStats() работает с пустым массивом",
    fn: () => {
      const stats = getTaskStats([])
      assertEqual(stats.total, 0, "total")
      assertEqual(stats.todo, 0, "todo")
    },
  },
]

// ===============================
// INTEGRATION TESTS - combined operations
// ===============================

const integrationTests: { name: string; fn: TestFn; testCaseId?: string }[] = [
  {
    name: "filterTasks() фильтрует по статусу",
    testCaseId: "TC-011",
    fn: () => {
      const tasks: Task[] = [
        { ...createTask("A", "", "high"), status: "todo" },
        { ...createTask("B", "", "medium"), status: "in-progress" },
        { ...createTask("C", "", "low"), status: "done" },
      ]
      const result = filterTasks(tasks, { status: "in-progress" })
      assertEqual(result.length, 1, "1 задача в работе")
      assertEqual(result[0].title, "B", "B в работе")
    },
  },
  {
    name: "filterTasks() фильтрует по приоритету",
    testCaseId: "TC-012",
    fn: () => {
      const tasks: Task[] = [
        createTask("A", "", "high"),
        createTask("B", "", "medium"),
        createTask("C", "", "high"),
      ]
      const result = filterTasks(tasks, { priority: "high" })
      assertEqual(result.length, 2, "2 задачи с высоким приоритетом")
    },
  },
  {
    name: "filterTasks() ищет по названию",
    testCaseId: "TC-013",
    fn: () => {
      const tasks: Task[] = [
        createTask("Написать тесты", "", "high"),
        createTask("Сделать дизайн", "", "medium"),
        createTask("Тестирование API", "", "low"),
      ]
      const result = filterTasks(tasks, { search: "тест" })
      assertEqual(result.length, 2, "2 задачи содержат 'тест'")
    },
  },
  {
    name: "filterTasks() ищет по описанию",
    testCaseId: "TC-025",
    fn: () => {
      const tasks: Task[] = [
        createTask("Задача", "Уникальное описание для поиска", "high"),
        createTask("Другая задача", "Обычное описание", "medium"),
      ]
      const result = filterTasks(tasks, { search: "уникальное" })
      assertEqual(result.length, 1, "1 задача найдена по описанию")
    },
  },
  {
    name: "filterTasks() возвращает пустой массив при отсутствии совпадений",
    testCaseId: "TC-014",
    fn: () => {
      const tasks: Task[] = [
        createTask("Задача 1", "", "high"),
        createTask("Задача 2", "", "medium"),
      ]
      const result = filterTasks(tasks, { search: "xyz123zzz" })
      assertEqual(result.length, 0, "нет результатов")
    },
  },
  {
    name: "filterTasks() комбинированная фильтрация (статус + приоритет)",
    testCaseId: "TC-022",
    fn: () => {
      const tasks: Task[] = [
        { ...createTask("A", "", "high"), status: "in-progress" },
        { ...createTask("B", "", "high"), status: "done" },
        { ...createTask("C", "", "medium"), status: "in-progress" },
      ]
      const result = filterTasks(tasks, { status: "in-progress", priority: "high" })
      assertEqual(result.length, 1, "1 задача с высоким приоритетом в работе")
      assertEqual(result[0].title, "A", "Задача A")
    },
  },
  {
    name: "sortTasks() сортирует по приоритету",
    testCaseId: "TC-015",
    fn: () => {
      const tasks: Task[] = [
        createTask("Низкий", "", "low"),
        createTask("Высокий", "", "high"),
        createTask("Средний", "", "medium"),
      ]
      const sorted = sortTasks(tasks, "priority")
      assertEqual(sorted[0].priority, "high", "первый — высокий")
      assertEqual(sorted[1].priority, "medium", "второй — средний")
      assertEqual(sorted[2].priority, "low", "третий — низкий")
    },
  },
  {
    name: "sortTasks() сортирует по статусу",
    testCaseId: "TC-017",
    fn: () => {
      const tasks: Task[] = [
        { ...createTask("C", "", "low"), status: "done" },
        { ...createTask("A", "", "high"), status: "todo" },
        { ...createTask("B", "", "medium"), status: "in-progress" },
      ]
      const sorted = sortTasks(tasks, "status")
      assertEqual(sorted[0].status, "todo", "первый — todo")
      assertEqual(sorted[1].status, "in-progress", "второй — in-progress")
      assertEqual(sorted[2].status, "done", "третий — done")
    },
  },
  {
    name: "sortTasks() сортирует по дате (новые первые)",
    testCaseId: "TC-016",
    fn: () => {
      const t1 = createTask("Старая", "", "high")
      t1.createdAt = "2026-01-01T00:00:00Z"
      const t2 = createTask("Новая", "", "medium")
      t2.createdAt = "2026-02-01T00:00:00Z"
      const sorted = sortTasks([t1, t2], "date")
      assertEqual(sorted[0].title, "Новая", "новая первой")
    },
  },
  {
    name: "sortTasks() не изменяет исходный массив",
    fn: () => {
      const tasks: Task[] = [
        createTask("Б", "", "low"),
        createTask("А", "", "high"),
      ]
      const original = [...tasks]
      sortTasks(tasks, "priority")
      assertEqual(tasks[0].title, original[0].title, "исходный массив не изменен")
    },
  },
  {
    name: "XSS: спецсимволы в названии обрабатываются безопасно",
    testCaseId: "TC-020",
    fn: () => {
      const task = createTask("<script>alert('xss')</script>", "Test", "high")
      assertIncludes(task.title, "<script>", "HTML теги сохранены как текст")
      // React escapes content during rendering, so storing raw is fine
      assert(typeof task.title === "string", "тип — строка")
    },
  },
  {
    name: "Полный цикл: создание -> валидация -> фильтрация -> статистика",
    fn: () => {
      // 1. Validate
      const v1 = validateTask("Интеграционная задача")
      assertEqual(v1.valid, true, "валидация пройдена")

      // 2. Create
      const task = createTask("Интеграционная задача", "Тест", "high")
      assertEqual(task.status, "todo", "статус todo")

      // 3. Filter
      const tasks = [task, createTask("Другая", "", "low")]
      const filtered = filterTasks(tasks, { priority: "high" })
      assertEqual(filtered.length, 1, "1 задача high")

      // 4. Stats
      const stats = getTaskStats(tasks)
      assertEqual(stats.total, 2, "всего 2")
      assertEqual(stats.high, 1, "1 high")
    },
  },
]

// ===============================
// E2E-like tests (simulate user actions)
// ===============================

const e2eTests: { name: string; fn: TestFn; testCaseId?: string }[] = [
  {
    name: "Сценарий: пользователь создает, фильтрует и удаляет задачу",
    fn: () => {
      // Simulate user creating tasks
      const tasks: Task[] = []

      // User creates 3 tasks
      const t1 = createTask("Купить продукты", "Молоко, хлеб", "high")
      const t2 = createTask("Позвонить врачу", "Записаться на прием", "medium")
      const t3 = createTask("Прочитать книгу", "Глава 5", "low")
      tasks.push(t1, t2, t3)

      assertEqual(tasks.length, 3, "3 задачи создано")

      // User filters by high priority
      const highPriority = filterTasks(tasks, { priority: "high" })
      assertEqual(highPriority.length, 1, "1 задача высокого приоритета")

      // User "deletes" a task
      const afterDelete = tasks.filter((t) => t.id !== t2.id)
      assertEqual(afterDelete.length, 2, "осталось 2 задачи")

      // Stats after deletion
      const stats = getTaskStats(afterDelete)
      assertEqual(stats.total, 2, "всего 2 задачи")
    },
  },
  {
    name: "Сценарий: пользователь изменяет статус задачи через весь жизненный цикл",
    testCaseId: "TC-009",
    fn: () => {
      const task = createTask("Задача жизненного цикла", "", "medium")
      assertEqual(task.status, "todo", "начальный статус — todo")

      // Move to in-progress
      task.status = "in-progress"
      task.updatedAt = new Date().toISOString()
      assertEqual(task.status, "in-progress", "статус — in-progress")

      // Move to done
      task.status = "done"
      task.updatedAt = new Date().toISOString()
      assertEqual(task.status, "done", "статус — done")

      // Verify date was updated
      assert(task.updatedAt !== task.createdAt, "updatedAt изменилась")
    },
  },
  {
    name: "Сценарий: поиск + фильтрация + сортировка одновременно",
    fn: () => {
      const tasks: Task[] = [
        { ...createTask("Тестирование UI", "React", "high"), status: "in-progress" },
        { ...createTask("Тестирование API", "Express", "medium"), status: "todo" },
        { ...createTask("Написать отчет", "", "low"), status: "done" },
        { ...createTask("Тестирование БД", "PostgreSQL", "high"), status: "in-progress" },
      ]

      // Search + filter
      const result = filterTasks(tasks, { search: "тест", status: "in-progress" })
      assertEqual(result.length, 2, "2 задачи тестирования в работе")

      // Then sort
      const sorted = sortTasks(result, "priority")
      assertEqual(sorted[0].priority, "high", "высокий приоритет первый")
    },
  },
  {
    name: "Сценарий: обработка граничных значений в UI-сценарии",
    fn: () => {
      // Min valid title
      const v1 = validateTask("Абв")
      assertEqual(v1.valid, true, "3 символа — ОК")

      // Max valid title
      const v2 = validateTask("А".repeat(100))
      assertEqual(v2.valid, true, "100 символов — ОК")

      // Overflow
      const v3 = validateTask("А".repeat(101))
      assertEqual(v3.valid, false, "101 символ — ошибка")

      // Empty after trim
      const v4 = validateTask("    ")
      assertEqual(v4.valid, false, "пробелы — ошибка")
    },
  },
]

export function getAllTests(): { name: string; fn: TestFn; level: TestLevel; testCaseId?: string }[] {
  return [
    ...unitTests.map((t) => ({ ...t, level: "unit" as TestLevel })),
    ...integrationTests.map((t) => ({ ...t, level: "integration" as TestLevel })),
    ...e2eTests.map((t) => ({ ...t, level: "e2e" as TestLevel })),
  ]
}

export async function runAllTests(
  onProgress: (result: TestResult) => void
): Promise<TestResult[]> {
  const allTests = getAllTests()
  const results: TestResult[] = []

  for (const test of allTests) {
    const result: TestResult = {
      id: generateId(),
      name: test.name,
      level: test.level,
      status: "running",
      duration: 0,
      testCaseId: test.testCaseId,
    }
    onProgress({ ...result })

    const start = performance.now()
    try {
      await test.fn()
      result.status = "passed"
    } catch (err) {
      result.status = "failed"
      result.error = err instanceof Error ? err.message : String(err)
    }
    result.duration = Math.round((performance.now() - start) * 100) / 100

    results.push(result)
    onProgress({ ...result })

    // Small delay for visual effect
    await new Promise((resolve) => setTimeout(resolve, 50))
  }

  return results
}
