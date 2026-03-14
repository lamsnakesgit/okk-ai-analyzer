# Выгрузка и анализ чатов из Bitrix24 для ОКК

Этот план описывает добавление функционала анализа переписок (Открытых линий) в существующий пайплайн оценки качества (ОКК).

## Архитектура решения

Мы будем использовать гибридный подход: система будет запрашивать данные за определенный период и обрабатывать как звонки, так и чаты.

```mermaid
graph TD
    Trigger[Trigger: Timer/TG] --> DateCalc[Расчет дат]
    DateCalc --> Branch{Тип анализа}
    
    Branch -->|Звонки| BitrixCalls[crm.activity.list TYPE_ID: 2]
    BitrixCalls --> Download[Скачивание MP3]
    Download --> STT[Gemini STT]
    STT --> Analyze
    
    Branch -->|Чаты| BitrixChats[imopenlines.session.list CLOSED: Y]
    BitrixChats --> GetHistory[imopenlines.session.history.get]
    GetHistory --> Format[Форматирование текста]
    Format --> Analyze
    
    Analyze[Gemini: Оценка ОКК] --> Notify[Telegram: Результат]
```

## Предложенные изменения

### n8n Workflow
- Добавление новой ветки для поиска сессий Открытых Линий.
- Добавление узла `HTTP Request` для метода `imopenlines.session.list`.
- Добавление узла `HTTP Request` для метода `imopenlines.session.history.get`.
- Добавление узла `Code` для форматирования диалога в текст.
- Объединение результатов чата с результатами транскрибации звонков перед узлом анализа.

### API Методы Bitrix24
1.  **imopenlines.session.list**: Для поиска закрытых диалогов.
    - Фильтр: `CLOSED: Y`, `DATE_CREATE >= {DateFrom}`.
2.  **imopenlines.session.history.get**: Для получения текста сообщений.
    - Параметр: `SESSION_ID`.

## Стратегия хранения данных

Для эффективного анализа качества (ОКК) и отслеживания истории клиента, рекомендуется использовать реляционную структуру (например, **Supabase/PostgreSQL**).

### Архитектура базы данных (Рекомендуемая)

Для связки "Клиент - Менеджер - Все коммуникации" лучше всего подходит следующая схема:

1.  **Table `clients`**: (данные из CRM)
    - `id` (CRM ID)
    - `name`, `phone`
2.  **Table `managers`**:
    - `id` (Bitrix AUTHOR_ID)
    - `name`
3.  **Table `communications`** (Все звонки и чаты в одной таблице):
    - `id` (PK)
    - `crm_entity_id` (ID Сделки/Лида)
    - `client_id` (FK -> clients)
    - `manager_id` (FK -> managers)
    - `type` (ENUM: 'call', 'chat')
    - `content` (Текст транскрибации или лог чата)
    - `audio_url` (ссылка на запись, если звонок)
    - `created_at`
4.  **Table `quality_reviews`** (Результаты анализа ИИ):
    - `communication_id` (FK -> communications)
    - `score` (0-100)
    - `positive_feedback` (TEXT)
    - `growth_points` (TEXT)
    - `errors` (JSON/TEXT)
    - `model_version` (Gemini 1.5 Pro)

### Как это поможет в бизнесе?

- **По клиенту**: Вы в один клик видите всю историю (позвонили — не договорились — написали в WhatsApp — менеджер нагрубил — ИИ поставил 20 баллов).
- **По менеджеру**: Вы видите динамику его роста. Стал ли он лучше закрывать возражения в чатах спустя месяц обучения?
- **По выручке**: Можно сопоставить высокий балл ОКК с закрытыми сделками и понять, какие именно скрипты приносят деньги.

> [!TIP]
> В n8n после анализа `Gemini (Анализ ОКК)` мы добавим узел `Supabase`, который будет сохранять результат в эти таблицы. Это превратит разрозненные уведомления в Telegram в полноценную систему аналитики.
