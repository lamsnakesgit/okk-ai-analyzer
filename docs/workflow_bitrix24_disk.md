# Workflow: Bitrix24 Disk → Telegram (Записи звонков)

**ID:** `PUpNR5MeTImM681s`
**Назначение:** Выгрузка MP3 записей звонков из Bitrix24 Disk и отправка в Telegram

---

## Схема работы

```
TG Trigger → Parse Period → Calc Months → Get Files → Filter Files → Loop Files → Get Download URL → Download MP3 → Send to Telegram
```

---

## Описание каждой ноды

### 1. TG Trigger
- **Тип:** `telegramTrigger`
- **Что делает:** Слушает входящие сообщения от Telegram бота
- **Вход:** Сообщение пользователя (текст или голосовое)
- **Выход:** JSON с полями `message.text`, `message.chat.id`, `message.voice` и др.
- **Важно:** Для тестирования нажми «Test Workflow». Для постоянной работы нужен публичный URL (webhook)

### 2. Parse Period (Code)
- **Тип:** `code` (JavaScript)
- **Что делает:** Парсит текст сообщения и определяет период (dateFrom — dateTo)
- **Поддерживаемые форматы:**
  - `за 2 часа` → последние 2 часа
  - `за сегодня` → с начала дня до сейчас
  - `за вчера` → весь вчерашний день
  - `за 7 дней` → последние 7 дней
  - `за неделю` → последние 7 дней
  - `за месяц` / `за 3 месяца` → отсчёт назад
  - `за февраль 2026` → конкретный месяц
  - `с 2026-01-15 по 2026-02-24` → точный диапазон
- **Если голосовое / непонятный текст:** берёт «за 2 часа» по умолчанию
- **Выход:** `{ dateFrom, dateTo, chatId, periodLabel }`

### 3. Calc Months (Code)
- **Тип:** `code` (JavaScript)
- **Что делает:** Самая важная нода. Выполняет 3 задачи:
  1. Вычисляет какие папки YYYY-MM нужны (например `2026-02`)
  2. Запрашивает **ВСЕ** подпапки из «Телефония» (ID=49) с пагинацией (Bitrix API отдаёт max 50 за раз)
  3. Фильтрует только нужные месяцы
- **API вызов:** `disk.folder.getchildren?id=49&start=N`
- **Пагинация:** Автоматически запрашивает следующие страницы если `resp.next` есть
- **Выход:** Массив `[{ folderId, folderName, chatId }]` — по одному элементу на месяц

### 4. Get Files (HTTP Request)
- **Тип:** `httpRequest` (GET)
- **Что делает:** Получает список файлов внутри конкретной папки YYYY-MM
- **API вызов:** `disk.folder.getchildren?id={{ folderId }}`
- **Выход:** JSON с массивом `result[]` — файлы и подпапки

### 5. Filter Files (Code)
- **Тип:** `code` (JavaScript)
- **Что делает:** Фильтрует только MP3 файлы, созданные в рамках заданного периода
- **Фильтры:**
  - Тип = `file`
  - Имя заканчивается на `.mp3`
  - Дата создания (`CREATE_TIME`) попадает в `dateFrom — dateTo`
- **Выход:** Массив `[{ fileId, fileName, createTime, chatId }]`

### 6. Loop Files (Split In Batches)
- **Тип:** `splitInBatches`
- **Что делает:** Обрабатывает файлы по одному (batch size = 1)
- **Зачем:** Чтобы скачивать и отправлять файлы последовательно, не перегружая API

### 7. Get Download URL (HTTP Request)
- **Тип:** `httpRequest` (GET)
- **Что делает:** Получает прямую ссылку на скачивание файла
- **API вызов:** `disk.file.get?id={{ fileId }}`
- **Выход:** JSON с полем `result.DOWNLOAD_URL` — прямая ссылка с токеном

### 8. Download MP3 (HTTP Request)
- **Тип:** `httpRequest` (GET, responseFormat: file)
- **Что делает:** Скачивает MP3 файл по DOWNLOAD_URL
- **Важно:** `responseFormat: file` — сохраняет как binary data
- **Выход:** Binary data — содержимое MP3 файла

### 9. Send to Telegram
- **Тип:** `telegram` (sendAudio)
- **Что делает:** Отправляет скачанный MP3 как аудио в Telegram чат
- **Параметры:**
  - `chatId` — из Parse Period (ID чата пользователя)
  - `binaryData: true` — отправляет скачанный файл
  - `caption` — имя файла из результата Get Download URL
- **Лимит:** Telegram Bot API поддерживает аудио до 50 МБ

---

## Ключевые данные Bitrix24

| Параметр | Значение |
|---|---|
| Webhook URL | `https://henrybonnar.bitrix24.kz/rest/179788/vomecmiid2tw8dbh/` |
| Storage ID (Общий диск) | `11` |
| Папка «Телефония» ID | `49` |
| Формат подпапок | `YYYY-MM` (2018-01, 2026-02 и т.д.) |
| Файлы | `*.mp3` (записи звонков) |

---

## Как настроить таймер вместо Telegram

Для автоматической выгрузки по расписанию:

### Вариант 1: Schedule Trigger (рекомендуется)

Заменить ноду `TG Trigger` на `Schedule Trigger`:

1. **Удали** ноду `TG Trigger`
2. **Добавь** ноду `Schedule Trigger` с нужным расписанием:
   - Каждый день в 22:00 → `Cron: 0 22 * * *`
   - Каждый час → `Cron: 0 * * * *`
   - Каждый понедельник → `Cron: 0 9 * * 1`
3. **Измени** ноду `Parse Period` — убери чтение из `message.text`, вставь фиксированный период:

```javascript
// Фиксированный период — за последние 24 часа
const now = new Date();
const dateFrom = new Date(now - 24 * 3600000); // 24 часа назад
const dateTo = now;
const chatId = 888005446; // <-- ТВОЙ Chat ID

return [{
  json: {
    dateFrom: dateFrom.toISOString(),
    dateTo: dateTo.toISOString(),
    chatId,
    periodLabel: `${dateFrom.toLocaleDateString('ru-RU')} — ${dateTo.toLocaleDateString('ru-RU')}`
  }
}];
```

### Вариант 2: Schedule + Telegram (гибридный)

Оставить Telegram триггер как есть, но добавить **второй триггер** — Schedule:

1. Добавь ноду `Schedule Trigger` рядом с `TG Trigger`
2. Подключи оба триггера к `Parse Period`
3. В `Parse Period` добавь проверку:

```javascript
// Если запуск по таймеру (нет message) — за последние X часов
const message = $input.first().json.message;
if (!message) {
  const now = new Date();
  const hoursBack = 24; // <-- За сколько часов выгружать
  return [{
    json: {
      dateFrom: new Date(now - hoursBack * 3600000).toISOString(),
      dateTo: now.toISOString(),
      chatId: 888005446, // <-- ТВОЙ Chat ID
      periodLabel: `За последние ${hoursBack} ч.`
    }
  }];
}
// Иначе — парсим из Telegram сообщения (текущая логика)
// ...
```

### Как задать период от пользователя при таймере

Если нужен **настраиваемый период**, можно:

1. **Через переменные n8n:** В настройках workflow → Variables → добавь `HOURS_BACK = 24`
2. **Через Google Sheets / Supabase:** Хранить период в таблице, читать при запуске
3. **Через Telegram команду:** Пользователь пишет `/set 48` → сохраняется в таблице → таймер читает при запуске

---

## Типичные ошибки

| Ошибка | Причина | Решение |
|---|---|---|
| `toLowerCase is not a function` | Голосовое сообщение (нет текста) | Уже исправлено — берёт дефолт |
| `No output data` | Нет папок/файлов за период | Нормально — расширь период |
| `Failed to resolve host` | DNS ошибка при активации | Не активируй, используй Test Workflow |
| `there is no audio` | Binary File не включён | `binaryData: true` в Send to Telegram |
| `ERROR_NOT_FOUND` на Get Files | Пустой folderId | Проверь что Calc Months нашёл папку |
