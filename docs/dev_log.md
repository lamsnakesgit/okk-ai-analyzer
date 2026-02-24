# 📋 Дневник Разработчика — OKK Система Контроля Качества Продаж

> **Дата начала**: 2026-02-16  
> **Статус**: Фаза планирования  
> **Цель**: Создать систему контроля качества отдела продаж, аналог clario-ai.com

---

## 📅 2026-02-16 — День 1: Исследование и Планирование

### ✅ Что сделано
- Исследован сайт [clario-ai.com](https://clario-ai.com) — казахстанская платформа QC для продаж
- Собрано **100+ конкурентных решений** (международные + СНГ)
- Изучены API: Whisper (рус/каз), Bitrix24 REST API для записей
- Определена архитектура MVP на Google Sheets + n8n
- Рассчитаны сроки, стоимость, стек технологий

### ❌ Проблемы / Риски
- Kazakh языковая модель Whisper имеет WER ~14.5% (нужен fine-tuning)
- Bitrix24 API не имеет прямого метода скачивания существующих записей (только загрузка)
- Записи хранятся в «Диск > Компания > Телефония» — нужен workaround через disk.file.get

### 🔄 Дубликат на русском
- Изучен clario-ai.com — платформа контроля качества звонков из Казахстана
- Собрано более 100 конкурентов и аналогов
- Исследованы API для распознавания речи и интеграции с CRM
- Выявлены риски по казахскому языку и API Bitrix24

---

## 🏆 100+ Конкурентных Решений (Каталог)

### 🌍 Международные решения (Tier-1)

| # | Название | Фокус | Ключевые фичи |
|---|----------|-------|----------------|
| 1 | **Gong.io** | Revenue Intelligence | Анализ звонков, прогноз сделок, Deal Board |
| 2 | **Chorus (ZoomInfo)** | Conversation Intelligence | Анализ звонков/встреч, coaching insights |
| 3 | **Observe.AI** | Contact Center AI | Real-time + post-call AI, AutoQA, compliance |
| 4 | **CallMiner Eureka** | Speech Analytics | Omnichannel analytics, sentiment, compliance |
| 5 | **Level AI** | AutoQA Platform | 100% coverage, intent detection, AutoQA |
| 6 | **Balto AI** | Real-time Agent Assist | Live coaching prompts, real-time QA |
| 7 | **Convin.ai** | Conversation QA | Automated QA, coaching, compliance |
| 8 | **Cresta** | Enterprise AI | Real-time agent assist, insights |
| 9 | **Enthu.ai** | SMB Call QA | AI scoring, transcription, sentiment |
| 10 | **MaestroQA** | Quality Management | Customizable scorecards, calibration |
| 11 | **Playvox** | Workforce Engagement | QA, performance tracking, coaching |
| 12 | **Talkdesk QM** | Contact Center | QA + workforce management в CCaaS |
| 13 | **AmplifAI** | Performance Intelligence | Auto QA, AI scoring, coaching workflows |
| 14 | **Calabrio ONE** | WFO Suite | QA + WFM + speech analytics |
| 15 | **Scorebuddy** | QA Platform | In-depth feedback, continuous improvement |
| 16 | **NICE CXone** | Enterprise CCaaS | Omnichannel analytics, WFO, automation |
| 17 | **Qualtrics CustomerXM** | CX Analytics | Voice of Customer, survey + call data |
| 18 | **Verint** | WFO + Analytics | Speech analytics, workforce optimization |
| 19 | **Genesys Cloud CX** | Cloud Contact Center | AI, omnichannel, analytics dashboard |
| 20 | **Sprinklr Service** | CX Platform | 100% call coverage, real-time reporting |

### 🌍 Международные решения (Tier-2)

| # | Название | Фокус | Ключевые фичи |
|---|----------|-------|----------------|
| 21 | **Salesloft** | Sales Engagement | Call insights в engagement sequences |
| 22 | **Dialpad AI** | Business Communications | Real-time transcription, AI scoring |
| 23 | **Clari** | Revenue Intelligence | Forecasting + conversation intelligence |
| 24 | **Mindtickle** | Sales Readiness | Coaching, role-play, conversation AI |
| 25 | **Claap** | Collaborative AI | Fast onboarding, flexible data |
| 26 | **Tethr** | Customer Effort | TEI index, CSAT prediction |
| 27 | **Invoca** | Call Analytics | Revenue optimization, call scoring |
| 28 | **Uniphore** | Conversational AI | Real-time emotion/intent detection |
| 29 | **Harmonic AI** | CRM Enhancement | Multichannel + AI analytics |
| 30 | **CallChex** | Call Quality Monitoring | Real-time monitoring, dashboards |
| 31 | **SquadStack** | Outbound QA | AI quality monitoring, real-time |
| 32 | **Alpharun** | Sales Coaching | Custom-trained AI, compliant coaching |
| 33 | **Warmly** | Lead Engagement | AI-driven real-time engagement |
| 34 | **Synthflow AI** | AI Voice Agents | Lead qualification, automation |
| 35 | **CallRail** | Call Tracking | AI coaching, call analytics |
| 36 | **HubSpot CI** | CRM + CI | Keyword/tone analysis в CRM |
| 37 | **Salesforce Einstein** | CRM AI | Advanced AI analytics для продаж |
| 38 | **Copper** | Google Workspace CRM | Call analytics + Google integration |
| 39 | **NetSuite CRM** | Enterprise | Call tracking, KPI management |
| 40 | **SugarCRM** | Predictive | Predictive sales coaching |

### 🌍 Международные решения (Tier-3)

| # | Название | Фокус | Ключевые фичи |
|---|----------|-------|----------------|
| 41 | **Zoho CRM** | Omnichannel CRM | Multichannel sales analytics |
| 42 | **Pipedrive** | Sales CRM | Goal-focused call tracking |
| 43 | **Freshworks** | Customer Suite | VoIP monitoring, real-time metrics |
| 44 | **CloudTalk** | Call Center | Automation, behavior prediction |
| 45 | **JustCall** | Business Comms | AI coaching, 100+ integrations |
| 46 | **Aircall** | Phone System | Call QA, coaching tools |
| 47 | **Five9** | CCaaS | Intelligent cloud contact center |
| 48 | **Zendesk** | Support Platform | Call recording, AI insights |
| 49 | **LiveAgent** | Help Desk + QA | Cost-efficient QA для SMB |
| 50 | **Zoho Desk** | Help Desk | Basic QA + multichannel |
| 51 | **Ringover Empower** | Sales Enablement | AI transcription, sentiment |
| 52 | **Salesken** | Sales Intelligence | Pitch scoring, call recording |
| 53 | **Jiminny** | Revenue Intelligence | Conversation analytics |
| 54 | **Avoma** | Meeting Assistant | Auto-notes, conversation analysis |
| 55 | **Demodesk** | Virtual Sales Room | AI coaching, call analysis |
| 56 | **FireFlies AI** | Meeting Transcription | Auto-transcribe, search, analytics |
| 57 | **Otter AI** | Meeting Notes | Real-time transcription |
| 58 | **Fathom** | Meeting Recording | Free meeting recorder + AI |
| 59 | **Oliv AI** | Sales Intelligence | Post-call insights |
| 60 | **SalesHood** | Sales Enablement | AI coaching platform |
| 61 | **SecondNature** | AI Role-play | AI sales training simulator |
| 62 | **MeetRecord** | Conversation Intelligence | Call recording + coaching |
| 63 | **Highspot** | Sales Enablement | Content + coaching analytics |
| 64 | **Allego** | Revenue Enablement | Conversation intelligence |
| 65 | **SafetyCulture** | QA Checklists | Digital QA checklists |
| 66 | **CYF** | Call QA | Quality assurance platform |
| 67 | **QEvalPro** | QA Evaluation | Customizable QA evaluations |
| 68 | **C2Perform** | Performance Management | Contact center QA + coaching |
| 69 | **Creovai** | Contact Center AI | Real-time agent assist |
| 70 | **MiaRec** | Compliance | Compliance monitoring |
| 71 | **CallFinder** | Speech Analytics | Automated quality monitoring |
| 72 | **VoiceBase** | Speech Analytics | Call flow analysis, trends |
| 73 | **VoiceVision** | Real-time Analytics | Transcription + sentiment |
| 74 | **NiCE Nexidia** | Speech Analytics | Text/speech analytics, discovery |
| 75 | **Bright Pattern OmniQM** | Omnichannel QA | AI scorecards across channels |
| 76 | **Exotel** | Cloud Communications | CQA, real-time dashboards |
| 77 | **Insight7** | Research Analytics | Voice data analysis |
| 78 | **SentiSum** | Customer Analytics | NLP insights across channels |
| 79 | **Wizr AI** | Contact Center AI | Emotional cues, compliance |
| 80 | **Outdoo AI** | Conversation Analytics | Custom analytics |

### 🇷🇺🇰🇿 СНГ / Русскоязычные решения

| # | Название | Фокус | Ключевые фичи |
|---|----------|-------|----------------|
| 81 | **Clario AI** | QC для продаж (KZ) | Анализ переписок + CRM, amoCRM/Bitrix |
| 82 | **Яндекс SpeechSense** | Диалоговая аналитика | YandexGPT, тональность, эмпатия |
| 83 | **Сбер SaluteSpeech** | Речевые технологии | STT/TTS для русского |
| 84 | **Rechka.AI** | Аналитика звонков | 98.7% точность, упущенные сделки |
| 85 | **МТС Exolve** | Речевая аналитика | STT, ID спикера, настроение |
| 86 | **Телфин** | ВАТС + аналитика | Транскрибация, контроль скриптов |
| 87 | **Roistat** | Бизнес-аналитика | Речевая аналитика в маркетинге |
| 88 | **Timelist Voice AI** | QC платформа | Расшифровка, анализ, рус. серверы |
| 89 | **Aiston** | Речевая аналитика | ИИ расшифровка, оценка по критериям |
| 90 | **UIS** | Телефония + ИИ | Речевая аналитика, отчёты |
| 91 | **Mango Office** | Речевая аналитика | ИИ смысловой анализ, эмоции |
| 92 | **Imot.io** | Звонки + чаты | Ключевые слова, эмоции, словари |
| 93 | **SalesAI** | Нейросетевой QC | Скрипты, возражения, квалификация |
| 94 | **Renairo** | ИИ-аналитика | amoCRM/Bitrix, скрипты, KPI |
| 95 | **Ростелеком** | Речевая аналитика | Контроль колл-центров |
| 96 | **Stream Telecom** | Аналитика звонков | Тон, перебивания, ключевые слова |
| 97 | **Voice AI** | amoCRM интеграция | Ошибки общения, рекомендации |
| 98 | **Grade-me.ru** | Транскрибация + оценка | Аудио, видео, текст |
| 99 | **AI Звонки24** | Битрикс24 ИИ | Анализ разговоров, задачи в Б24 |
| 100 | **Calabrio QM** | Enterprise QA | ИИ оценка, экспорт в CRM через API |
| 101 | **Allobrain** | Речевая аналитика | 100% анализ звонков |
| 102 | **MonsterAds (модуль)** | Маркетинг + QC | Транскрибация в маркетинге |
| 103 | **dServer (модуль)** | Бизнес телефония | ИИ транскрибация + анализ |
| 104 | **IT-Solution (модуль)** | CRM интеграция | amoCRM автозаполнение |
| 105 | **AMSales** | Продажи + аналитика | ИИ контроль менеджеров |

---

## 📐 Бизнес-Требования (BRD)

### 1. Общее описание продукта

**Название**: OKK (Отдел Контроля Качества)  
**Тип**: SaaS платформа контроля качества продаж  
**Целевой рынок**: B2B, отделы продаж, РОПы, владельцы бизнеса (СНГ, KZ, RU)

### 2. Пользовательские роли

| Роль | Описание |
|------|----------|
| **Менеджер** | Видит свои оценки, рекомендации, тренинг |
| **РОП** | Dashboard по команде, уведомления, конверсии |
| **Владелец/Директор** | Общая аналитика, ROI, KPI всех отделов |
| **Администратор** | Настройка критериев, скриптов, промптов |

### 3. Функциональные требования

#### MVP (Фаза 1) — Google Sheets + n8n + TG Bot
- [ ] **FR-1**: Приём аудиозаписей через Telegram бот (любой формат)
- [ ] **FR-2**: Транскрибация (русский + казахский + смешанная речь)
- [ ] **FR-3**: Оценка качества диалога по настраиваемым пунктам
- [ ] **FR-4**: Рейтинг соответствия 0–100
- [ ] **FR-5**: Анализ применённых техник из скрипта
- [ ] **FR-6**: Рекомендации: что хорошо / что плохо / как сказать лучше
- [ ] **FR-7**: Запись результатов в Google Sheets
- [ ] **FR-8**: Выгрузка записей из Bitrix24 CRM (по таймеру: ежедневно/еженедельно)
- [ ] **FR-9**: Настройка скрипта/критериев оценки через интерфейс

#### Dashboard (Фаза 2)
- [ ] **FR-10**: Вкладка «Качество» — пункты, рейтинг %, цветовая индикация
- [ ] **FR-11**: Вкладка «Активность» — кол-во звонков, дозвоны, время на линии
- [ ] **FR-12**: Этапы воронки: ТК0→ТК1→ТК2→ТК3→ТК4
- [ ] **FR-13**: Конверсия между этапами
- [ ] **FR-14**: Назначенные встречи/презентации/созвоны
- [ ] **FR-15**: Show rate (появился ли клиент на встрече)

#### SaaS (Фаза 3)
- [ ] **FR-16**: Мультитенантность — команды и компании
- [ ] **FR-17**: Подключение к CRM клиента
- [ ] **FR-18**: Настройка промптов/критериев/регламентов под клиента
- [ ] **FR-19**: Веб-интерфейс полноценный

#### Real-time (Фаза 4 — «Как в Clario»)
- [ ] **FR-20**: Мониторинг в реальном времени
- [ ] **FR-21**: Уведомление РОП/менеджеру если что-то пошло не так
- [ ] **FR-22**: Подсказки в моменте (real-time agent assist)
- [ ] **FR-23**: Анализ чатов + звонков вместе

#### Дисциплина (Фаза 5)
- [ ] **FR-24**: Пунктуальность ответов менеджера
- [ ] **FR-25**: Задержка связи, постановка задач
- [ ] **FR-26**: Контроль воронки действий после звонка

### 4. Нефункциональные требования

- **NFR-1**: Поддержка языков: русский, казахский, смешанная речь
- **NFR-2**: Форматы аудио: mp3, wav, ogg, m4a, webm, flac
- **NFR-3**: Время обработки: < 3 минут на запись до 30 минут
- **NFR-4**: Масштабируемость: от 1 до 100+ менеджеров
- **NFR-5**: Хранение данных: минимум 12 месяцев
- **NFR-6**: Безопасность: шифрование, изоляция данных клиентов

### 5. Критерии оценки качества звонка (Шаблон)

| # | Критерий | Вес | Описание |
|---|----------|-----|----------|
| 1 | **Приветствие** | 5% | Представился, назвал компанию, уточнил имя |
| 2 | **Выявление потребностей** | 15% | Задал открытые вопросы, выяснил боли |
| 3 | **Презентация решения** | 15% | Связал решение с потребностями клиента |
| 4 | **Работа с возражениями** | 15% | Техники: присоединение, изоляция, закрытие |
| 5 | **Закрытие/Следующий шаг** | 15% | Предложил конкретное действие, зафиксировал |
| 6 | **Активное слушание** | 10% | Не перебивал, уточнял, резюмировал |
| 7 | **Тон и энергия** | 5% | Уверенный, позитивный, без агрессии |
| 8 | **Соблюдение скрипта** | 10% | Следовал этапам, не пропускал блоки |
| 9 | **Грамотность речи** | 5% | Отсутствие слов-паразитов, чёткая дикция |
| 10 | **Фиксация в CRM** | 5% | Заполнил карточку, создал задачу |
| | **ИТОГО** | **100%** | |

### 6. Точки Контроля (Воронка)

```
ТК0: Исходящие действия (звонки, сообщения)
 ↓ конверсия
ТК1: Дозвоны (состоявшиеся разговоры)
 ↓ конверсия
ТК2: Назначенные встречи/презентации
 ↓ конверсия
ТК3: Проведённые встречи (show rate)
 ↓ конверсия
ТК4: Закрытие сделки / Следующий этап
```

---

## 🏗 Архитектура MVP

### Стек технологий

```mermaid
graph TB
    subgraph "Входы"
        TG[TG Bot / Аудио]
        B24[Bitrix24 CRM]
        MANUAL[Ручная загрузка]
    end

    subgraph "Обработка (n8n)"
        TRIGGER[Триггер / Webhook]
        DOWNLOAD[Скачивание записей]
        STT[Speech-to-Text]
        AI[AI Анализ / LLM]
        SCORE[Скоринг качества]
    end

    subgraph "Хранение"
        GS[Google Sheets]
        GDRIVE[Google Drive]
    end

    subgraph "Выход"
        DASH[Dashboard / Таблица]
        TGOUT[TG уведомления]
        REPORT[Отчёты]
    end

    TG --> TRIGGER
    B24 --> DOWNLOAD
    MANUAL --> TRIGGER
    TRIGGER --> STT
    DOWNLOAD --> STT
    STT --> AI
    AI --> SCORE
    SCORE --> GS
    SCORE --> TGOUT
    GS --> DASH
    GS --> REPORT
```

### Компоненты

| Компонент | Технология | Стоимость/мес |
|-----------|-----------|---------------|
| **Оркестратор** | n8n (self-hosted) | $0 (VPS) |
| **Speech-to-Text** | OpenAI Whisper API | ~$0.006/мин = ~$36/1000 мин |
| **LLM Анализ** | GPT-4o / Claude | ~$0.01–0.03 за анализ |
| **Хранение** | Google Sheets + Drive | $0 (бесплатно) |
| **Telegram Bot** | n8n Telegram node | $0 |
| **CRM интеграция** | Bitrix24 REST API | $0 (API бесплатно) |
| **VPS** | Уже есть | $0–20/мес |

### API, которые понадобятся

| API | Назначение | Цена |
|-----|-----------|------|
| **OpenAI Whisper** | Транскрибация (рус/каз) | $0.006/мин |
| **OpenAI GPT-4o** | Анализ, скоринг, рекомендации | ~$2.50/1M input tokens |
| **GPT-4o mini** | Лёгкие задачи, классификация | ~$0.15/1M tokens |
| **Bitrix24 REST** | Получение записей, данных CRM | Бесплатно |
| **Google Sheets API** | Запись результатов | Бесплатно |
| **Telegram Bot API** | Вход аудио + уведомления | Бесплатно |

### Пайплайн обработки звонка

```
1. Получение аудио (TG / Bitrix / Ручная загрузка)
   ↓
2. Конвертация формата (ffmpeg → mp3/wav)
   ↓
3. Транскрибация (Whisper API)
   - Автоопределение языка (рус/каз/микс)
   - Диаризация спикеров (менеджер/клиент)
   ↓
4. AI Анализ (GPT-4o)
   - Оценка по 10 критериям
   - Определение техник из скрипта
   - Что хорошо / Что плохо / Как лучше
   - Общий рейтинг 0–100
   ↓
5. Сохранение в Google Sheets
   - Дата, менеджер, клиент
   - Посекундные оценки
   - Общий балл, рекомендации
   ↓
6. Уведомление в Telegram
   - РОПу: сводка дня
   - Менеджеру: персональный фидбек
```

---

## ⏱ Оценка Сроков (Человеко-часы)

### Фаза 1: MVP (Google Sheets + n8n + TG)

| Задача | Часы | Сложность |
|--------|------|-----------|
| Настройка n8n workflow: TG бот → приём аудио | 4 | Низкая |
| Конвертация аудио (ffmpeg integration) | 2 | Низкая |
| Интеграция Whisper API (транскрибация) | 4 | Средняя |
| Промпт для AI анализа (скоринг, рекомендации) | 8 | Средняя |
| Шаблон Google Sheets (таблица результатов) | 3 | Низкая |
| Запись результатов в GSheets | 3 | Низкая |
| Интеграция Bitrix24 (выгрузка записей) | 8 | Высокая |
| Уведомления в Telegram | 3 | Низкая |
| Настройка критериев оценки (промпт) | 4 | Средняя |
| Тестирование и отладка | 6 | Средняя |
| **ИТОГО Фаза 1** | **45 ч** | **~1.5 недели** |

### Фаза 2: Dashboard

| Задача | Часы | Сложность |
|--------|------|-----------|
| Dashboard качества (Google Sheets / web) | 12 | Средняя |
| Dashboard активности (звонки, дозвоны) | 8 | Средняя |
| Воронка ТК0–ТК4 с конверсиями | 8 | Средняя |
| Цветовая индикация | 4 | Низкая |
| **ИТОГО Фаза 2** | **32 ч** | **~1 неделя** |

### Фаза 3: SaaS Platform

| Задача | Часы | Сложность |
|--------|------|-----------|
| Веб-приложение (Next.js / Vite) | 40 | Высокая |
| Авторизация, мультитенантность | 24 | Высокая |
| Подключение CRM клиентов | 16 | Высокая |
| Настройка промптов через UI | 12 | Средняя |
| Биллинг и подписки | 16 | Высокая |
| **ИТОГО Фаза 3** | **108 ч** | **~3 недели** |

### Фаза 4: Real-time Agent Assist

| Задача | Часы | Сложность |
|--------|------|-----------|
| Real-time streaming + анализ | 40 | Очень высокая |
| WebSocket интеграция с CRM | 24 | Высокая |
| Уведомления в моменте | 16 | Высокая |
| Анализ чатов | 20 | Средняя |
| **ИТОГО Фаза 4** | **100 ч** | **~3 недели** |

### Фаза 5: Дисциплина + AI-тренер

| Задача | Часы | Сложность |
|--------|------|-----------|
| Мониторинг пунктуальности | 16 | Средняя |
| AI-тренер (персональные рекомендации) | 24 | Высокая |
| Автоматизация follow-up контроля | 12 | Средняя |
| **ИТОГО Фаза 5** | **52 ч** | **~1.5 недели** |

### 📊 Общая сводка

| Фаза | Часы | Срок | Купюрность |
|------|------|------|-----------|
| **MVP** | 45 | 1.5 нед | Минимальная |
| **Dashboard** | 32 | 1 нед | Низкая |
| **SaaS** | 108 | 3 нед | Средняя |
| **Real-time** | 100 | 3 нед | Высокая |
| **Дисциплина** | 52 | 1.5 нед | Средняя |
| **ВСЕГО** | **337 ч** | **~10 недель** | — |

### 💰 Ежемесячные затраты (MVP)

| Статья | Сумма | Примечание |
|--------|-------|-----------|
| **VPS** | $0–20 | Если уже есть |
| **Whisper API** | ~$36 | 1000 минут звонков/мес |
| **GPT-4o** | ~$20–50 | ~500–1000 анализов/мес |
| **Google Sheets** | $0 | Бесплатно |
| **Telegram** | $0 | Бесплатно |
| **ИТОГО** | **~$56–106/мес** | Для среднего отдела продаж |

---

## 🤖 AI-Агент «Управляющий менеджерами»

### Концепция
ИИ-РОП, который:
1. **Слушает** все звонки и читает все чаты
2. **Оценивает** каждое взаимодействие по скрипту
3. **Даёт ОС** менеджеру в реальном времени или после звонка
4. **Уведомляет** РОПа о критических ситуациях
5. **Тренирует** — персональные рекомендации, упражнения
6. **Контролирует** дисциплину (время ответа, задачи, follow-up)

### Архитектура AI-Агента

```
Real-time Stream → STT → LLM Analysis → Decision Engine
                                              ↓
                                    ┌─────────┼─────────┐
                                    ↓         ↓         ↓
                              Alert РОП   Coach Менеджер   Log в CRM
```

### Стек для Real-time

| Технология | Назначение |
|-----------|-----------|
| **Whisper Streaming** | Real-time STT |
| **GPT-4o Realtime API** | Быстрый анализ в потоке |
| **WebSockets** | Передача данных в реальном времени |
| **Redis** | Кэш и очереди |
| **PostgreSQL** | Хранение истории |
| **Next.js + WebSocket** | Dashboard в реальном времени |

---

## 🎯 Roadmap

```
Месяц 1-2:  Фаза 1 (MVP) + Фаза 2 (Dashboard)
             → Работающий TG бот + n8n + Google Sheets
             → Базовый dashboard с оценками

Месяц 3:    Фаза 3 начало (SaaS)
             → Веб-интерфейс, авторизация
             → Первые внешние клиенты (пилот)

Месяц 4-5:  Фаза 3 завершение + Фаза 4 начало
             → Полноценный SaaS с биллингом
             → Начало real-time мониторинга

Месяц 6+:   Фаза 4-5
             → Real-time agent assist
             → AI-тренер, дисциплина
             → Масштабирование
```

---

## 📅 2026-02-24 — Bitrix24 Disk → Telegram Workflow

### ✅ Что сделано
- Протестирован Bitrix24 Disk REST API — **работает!**
- Найдена папка «Телефония - записи звонков» — ID=49, Storage ID=11
- Создан тестовый workflow `WWNw4pLG7MoV7feO` для проверки API
- Создан основной workflow `EIfGext17b8ct4WK` — **11 нод**:
  - TG Trigger → Code парсер → Bitrix24 Disk API → MP3 скачивание → TG отправка
- Парсинг свободной формы периода: "за 2 часа", "за февраль 2026", "с 2026-01-01 по 2026-02-24"

### ❌ Проблемы
- Voximplant API (`voximplant.statistic.get`) отдаёт только данные за 2018 год
- Обходной путь: прямой доступ через Disk API (`disk.folder.getchildren`)

### 🔄 Дубликат на русском
- Создан n8n воркфлоу для выгрузки записей звонков из Битрикс24 Диска
- API Voximplant не работает, нашли обходной путь через Disk API
- Папка «Телефония» найдена через REST API (ID=49)
- Пользователь пишет в Telegram период — воркфлоу парсит и отправляет MP3

---

## 📝 Заметки для следующих шагов

1. **Начать с MVP**: TG бот → Whisper → GPT-4o → Google Sheets
2. **Промпт для оценки** — ключевой элемент, нужно итерировать
3. **Bitrix24 Disk API**: ✅ Работает! Папка ID=49, Storage ID=11
4. **Казахский язык**: рассмотреть fine-tuned Whisper модель для KZ
5. **Критерии оценки**: адаптировать под конкретный скрипт клиента
