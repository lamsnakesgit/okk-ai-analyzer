# Инструкция по настройке Supabase для n8n

Supabase — это бесплатная (до лимитов) альтернатива Firebase на базе PostgreSQL. Она идеально подходит для хранения результатов анализа ОКК.

## 1. Регистрация и создание проекта
1. Перейдите на [supabase.com](https://supabase.com) и создайте аккаунт (можно через GitHub).
2. Нажмите **New Project**.
3. Введите название (например, `OKK-Analytics`).
4. **ВАЖНО**: Сохраните `Database Password`. Он понадобится для прямого доступа к базе.

## 2. Получение ключей для n8n
1. Зайдите в проект -> **Project Settings** (шестеренка слева) -> **API**.
2. Вам понадобятся три параметра:
   - **Project URL** (Host): выглядит как `https://xyz.supabase.co`.
   - **anon key** (Public): для простых запросов (нам не очень нужен).
   - **service_role secret**: (Private) — **ЭТОТ КЛЮЧ НУЖЕН n8n**. Он дает полный доступ к базе, игнорируя правила защиты (RLS). Никогда не показывайте его посторонним.

## 3. Настройка в n8n
1. В n8n перейдите в **Credentials** -> **Add Credential** -> **Supabase**.
2. Вставьте:
   - **Host**: ваш Project URL.
   - **Service Role Secret**: ваш секретный ключ.
3. Нажмите **Save**. Если всё верно, появится зеленая надпись "Connection tested".

## 4. Как создать структуру базы данных (SQL Скрипт)
Чтобы не создавать колонки вручную, в Supabase есть **SQL Editor**. 
Скопируйте скрипт ниже, вставьте его в SQL Editor слева в меню Supabase и нажмите **Run**.

```sql
-- Таблица 1: Аналитика Звонков (Идеально для Looker Studio / BI)
CREATE TABLE call_analytics (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    bitrix_call_id TEXT UNIQUE,     -- ID звонка или записи
    manager_id TEXT,                -- Кто звонил
    client_id TEXT,                 -- Кому звонили (сделка/лид)
    call_date TIMESTAMPTZ,          -- Дата и время звонка
    
    -- Метрики (Баллы из n8n, храним как числа для удобства графиков)
    total_rating_pct INTEGER,
    greeting_pct INTEGER,
    programming_pct INTEGER,
    qualification_pct INTEGER,
    procedure_expl_pct INTEGER,
    pain_discovery_pct INTEGER,
    consequences_pct INTEGER,
    service_pres_pct INTEGER,
    price_naming_pct INTEGER,
    objections_pct INTEGER,
    closing_pct INTEGER,
    
    -- Текстовые данные
    status TEXT,                    -- '✅ ХОРОШО' или '⚠️ ТРЕБУЕТ ВНИМАНИЯ'
    text_report TEXT,               -- Полный анализ от ИИ
    full_transcription TEXT,        -- Транскрипция (текст звонка)
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Таблица 2: История Чатов (Для выгрузки из Bitrix24)
CREATE TABLE chat_messages (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    dialog_id TEXT,                 -- ID диалога в Битрикс
    message_id TEXT UNIQUE,         -- ID сообщения (чтобы не дублировать)
    manager_id TEXT,                -- ID менеджера (если писал он)
    client_id TEXT,                 -- ID клиента
    sender_type TEXT,               -- 'client', 'manager', 'bot'
    message_text TEXT,              -- Текст сообщения
    message_date TIMESTAMPTZ,       -- Время отправки
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Создаем индексы для быстроиска и фильтрации в дашбордах
CREATE INDEX idx_calls_manager ON call_analytics(manager_id);
CREATE INDEX idx_calls_date ON call_analytics(call_date);
CREATE INDEX idx_chats_dialog ON chat_messages(dialog_id);
```

---

## Что делать дальше?
1. Зарегистрируйтесь в Supabase (Free Tier абсолютно достаточно).
2. Запустите SQL скрипт (Шаг 4).
3. Возьмите **Project URL** и **Service Role Secret** (Шаг 2).
4. Создайте Credentials в n8n (Шаг 3).
5. После этого мы добавим ноду Supabase в наш воркфлоу, чтобы он кидал данные напрямую в базу, а не в Google Таблицу.

