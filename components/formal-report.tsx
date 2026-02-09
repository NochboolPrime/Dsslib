"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export function FormalReport() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Краткий отчет по тестированию</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 text-sm leading-relaxed text-foreground">
        {/* Section 1 */}
        <section>
          <h3 className="mb-2 text-base font-semibold text-foreground">1. Описание проекта</h3>
          <p className="text-muted-foreground">
            <strong className="text-foreground">DSS</strong> - веб-приложение для управления задачами,
            разработанное на стеке Next.js 16 + React 19 + TypeScript. Приложение позволяет создавать,
            редактировать, удалять задачи, фильтровать их по статусу и приоритету, а также выполнять
            текстовый поиск. Проект является дипломной работой и демонстрирует полный цикл разработки
            с интегрированным тестированием.
          </p>
        </section>

        <Separator />

        {/* Section 2 */}
        <section>
          <h3 className="mb-2 text-base font-semibold text-foreground">2. Ссылки на артефакты</h3>
          <ul className="flex flex-col gap-1 text-muted-foreground">
            <li>
              <strong className="text-foreground">Mind Map:</strong> Представлена выше на этой странице (Этап 1)
            </li>
            <li>
              <strong className="text-foreground">Тест-кейсы:</strong> Таблица из 25 тест-кейсов (Этап 2)
            </li>
            <li>
              <strong className="text-foreground">Автоматизированные тесты:</strong> Интерактивный раннер (Этап 3)
            </li>
            <li>
              <strong className="text-foreground">Код тестов:</strong> /lib/test-runner.ts, /lib/task-store.ts
            </li>
          </ul>
        </section>

        <Separator />

        {/* Section 3 */}
        <section>
          <h3 className="mb-2 text-base font-semibold text-foreground">
            3. Обоснование выбора инструментов
          </h3>
          <ul className="flex flex-col gap-2 text-muted-foreground">
            <li>
              <strong className="text-foreground">TypeScript:</strong> Строгая типизация позволяет отлавливать
              ошибки на этапе компиляции и делает тесты более надежными.
            </li>
            <li>
              <strong className="text-foreground">Встроенный раннер:</strong> Тесты интегрированы в веб-интерфейс
              для наглядной демонстрации. Каждый тест реально выполняет код модулей приложения.
            </li>
            <li>
              <strong className="text-foreground">Три уровня тестов:</strong>
              <ul className="ml-4 mt-1 flex flex-col gap-1">
                <li>
                  <strong className="text-foreground">Unit:</strong> Проверка отдельных функций (generateId, createTask, validateTask, getTaskStats)
                </li>
                <li>
                  <strong className="text-foreground">Integration:</strong> Проверка взаимодействия модулей (filterTasks + sortTasks, валидация + создание + фильтрация)
                </li>
                <li>
                  <strong className="text-foreground">E2E:</strong> Имитация пользовательских сценариев (полный жизненный цикл задачи, комбинированные операции)
                </li>
              </ul>
            </li>
          </ul>
        </section>

        <Separator />

        {/* Section 4 */}
        <section>
          <h3 className="mb-2 text-base font-semibold text-foreground">
            4. Примеры наиболее важных тестов
          </h3>

          <div className="flex flex-col gap-4">
            {/* Example 1 */}
            <div className="rounded-lg border border-border bg-muted/50 p-4">
              <h4 className="mb-1 font-semibold text-foreground">
                Тест 1: Валидация граничных значений (Unit)
              </h4>
              <p className="mb-2 text-xs text-muted-foreground">
                Проверяет корректность валидации при минимальной и максимальной длине названия.
              </p>
              <pre className="overflow-x-auto rounded-md bg-foreground/5 p-3 font-mono text-xs text-foreground">
{`// validateTask() принимает 100 символов
const title = "А".repeat(100)
const result = validateTask(title)
assertEqual(result.valid, true, "100 символов — валидно")

// validateTask() отклоняет 101 символ
const title101 = "А".repeat(101)
const result101 = validateTask(title101)
assertEqual(result101.valid, false, "101 символ — невалидно")
assertIncludes(result101.error, "превышать 100")`}
              </pre>
            </div>

            {/* Example 2 */}
            <div className="rounded-lg border border-border bg-muted/50 p-4">
              <h4 className="mb-1 font-semibold text-foreground">
                Тест 2: Комбинированная фильтрация (Integration)
              </h4>
              <p className="mb-2 text-xs text-muted-foreground">
                Проверяет одновременную фильтрацию по статусу и приоритету.
              </p>
              <pre className="overflow-x-auto rounded-md bg-foreground/5 p-3 font-mono text-xs text-foreground">
{`const tasks = [
  { ...createTask("A", "", "high"), status: "in-progress" },
  { ...createTask("B", "", "high"), status: "done" },
  { ...createTask("C", "", "medium"), status: "in-progress" },
]
const result = filterTasks(tasks, {
  status: "in-progress",
  priority: "high"
})
assertEqual(result.length, 1)
assertEqual(result[0].title, "A")`}
              </pre>
            </div>

            {/* Example 3 */}
            <div className="rounded-lg border border-border bg-muted/50 p-4">
              <h4 className="mb-1 font-semibold text-foreground">
                Тест 3: Полный жизненный цикл задачи (E2E)
              </h4>
              <p className="mb-2 text-xs text-muted-foreground">
                Имитирует весь путь пользователя: создание, фильтрация, удаление.
              </p>
              <pre className="overflow-x-auto rounded-md bg-foreground/5 p-3 font-mono text-xs text-foreground">
{`// Пользователь создает 3 задачи
const t1 = createTask("Купить продукты", "Молоко", "high")
const t2 = createTask("Позвонить врачу", "Запись", "medium")
const t3 = createTask("Прочитать книгу", "Глава 5", "low")
tasks.push(t1, t2, t3)
assertEqual(tasks.length, 3, "3 задачи создано")

// Фильтрует по высокому приоритету
const high = filterTasks(tasks, { priority: "high" })
assertEqual(high.length, 1)

// Удаляет задачу
const after = tasks.filter(t => t.id !== t2.id)
assertEqual(after.length, 2)`}
              </pre>
            </div>
          </div>
        </section>

        <Separator />

        {/* Section 5 */}
        <section>
          <h3 className="mb-2 text-base font-semibold text-foreground">
            5. Инструкция по запуску тестов
          </h3>
          <div className="rounded-lg border border-border bg-muted/50 p-4">
            <ol className="flex flex-col gap-2 text-muted-foreground">
              <li>
                <strong className="text-foreground">В браузере:</strong> Перейдите на страницу
                {' "'}Отчет и тестирование{'"'}, найдите секцию {'"'}Этап 3{'"'} и нажмите {'"'}Запустить все тесты{'"'}.
              </li>
              <li>
                <strong className="text-foreground">Результаты:</strong> Каждый тест выполняется последовательно
                с визуальным отображением статуса (пройден/провален), времени выполнения и уровня теста.
              </li>
              <li>
                <strong className="text-foreground">Сводка:</strong> После завершения отображается общая
                статистика по Unit, Integration и E2E тестам.
              </li>
            </ol>
          </div>
        </section>

        <Separator />

        {/* Section 6 */}
        <section>
          <h3 className="mb-2 text-base font-semibold text-foreground">6. Выводы</h3>
          <div className="flex flex-col gap-2 text-muted-foreground">
            <p>
              <strong className="text-foreground">Что дало тестирование:</strong> Тестирование позволило
              убедиться в корректности ключевых модулей приложения: валидации, фильтрации, сортировки
              и подсчета статистики. Граничные тесты выявили необходимость обрезки пробелов при валидации.
            </p>
            <p>
              <strong className="text-foreground">Найденные дефекты:</strong> В процессе написания тестов
              был обнаружен дефект: функция validateTask не обрабатывала строки из пробелов — была исправлена
              логика обрезки (trim) перед проверкой длины. Также выявлена необходимость неизменяемости
              исходного массива в функции sortTasks (решено через копирование массива).
            </p>
            <p>
              <strong className="text-foreground">Сложности:</strong> Основная сложность заключалась
              в создании интерактивного тест-раннера в браузере с визуальным отображением прогресса.
              Также потребовалось тщательно продумать привязку тестов к тест-кейсам для трассировки.
            </p>
          </div>
        </section>
      </CardContent>
    </Card>
  )
}
