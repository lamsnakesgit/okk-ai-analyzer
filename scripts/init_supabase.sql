-- Скрипт для SQL Editor в Supabase
-- Создает структуру таблиц для хранения аналитики ОКК

-- 1. Таблица менеджеров
CREATE TABLE IF NOT EXISTS managers (
    id TEXT PRIMARY KEY, -- ID из Битрикс24 (AUTHOR_ID)
    name TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Таблица клиентов
CREATE TABLE IF NOT EXISTS clients (
    id TEXT PRIMARY KEY, -- ID из Битрикс24
    name TEXT,
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Основная таблица коммуникаций (звонки и чаты)
CREATE TABLE IF NOT EXISTS communications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    external_id TEXT UNIQUE, -- ID звонка или сессии чата из Битрикс
    type TEXT CHECK (type IN ('call', 'chat')),
    client_id TEXT REFERENCES clients(id),
    manager_id TEXT REFERENCES managers(id),
    crm_entity_id TEXT, -- ID сделки или лида
    content TEXT, -- Текст транскрибации или лог чата
    meta_data JSONB, -- Доп. информация (длительность звонка, канал чата итд)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Результаты анализа ОКК
CREATE TABLE IF NOT EXISTS quality_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    communication_id UUID REFERENCES communications(id) ON DELETE CASCADE,
    score INTEGER CHECK (score >= 0 AND score <= 100),
    positive_feedback TEXT,
    growth_points TEXT,
    errors TEXT,
    full_ai_response TEXT,
    model_version TEXT DEFAULT 'gemini-1.5-pro',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
