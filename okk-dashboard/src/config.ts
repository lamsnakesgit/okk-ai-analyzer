/**
 * =========================================================================
 * ГЛАВНЫЙ ФАЙЛ НАСТРОЕК (Меняй названия тут, если поменял их в Google Google Sheets)
 * =========================================================================
 * 
 * 1. КАК ПОДКЛЮЧИТЬ СВОЮ ТАБЛИЦУ:
 *    - Зайди в свою Google Таблицу.
 *    - Вверху нажми 'Файл' -> 'Поделиться' -> 'Опубликовать в интернете'.
 *    - Выбери 'Весь документ' или нужный лист, а рядом выбери формат 'CSV'.
 *    - Нажми 'Опубликовать'.
 *    - Скопируй полученную ссылку (она должна заканчиваться на output=csv) и вставь её ниже:
 */
export const GOOGLE_SHEETS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTWXcu7v0-nldJIJZwG9cGLuAOb-WEZutEG3-TXMsqEYztQgKe59zCrWms1ABhCA5TRk5KIie8RXdvL/pub?gid=1382434053&single=true&output=csv";
//"https://docs.google.com/spreadsheets/d/e/2PACX-1vTWXcu7v0-nldJIJZwG9cGLuAOb-WEZutEG3-TXMsqEYztQgKe59zCrWms1ABhCA5TRk5KIie8RXdvL/pubhtml";//html
//"http://docs.google.com/spreadsheets/d/1Hg5XfXveO8czrjCM-PDGhkdSuHLF7IXDylwEW5FXhPg/edit?gid=1382434053#gid=1382434053"; 
// Пример: "https://docs.google.com/spreadsheets/d/e/2PACX-1vT.../pub?gid=0&single=true&output=csv"

/**
 * 2. НАЗВАНИЯ КОЛОНОК В ТАБЛИЦЕ:
 * Если ты переименовал колонки в Excel, просто поменяй их названия здесь в кавычках.
 */
export const COLUMNS = {
  manager: "Менеджер (manager_id)",         // Имя или ID менеджера
  call_date: "Дата звонка (call_date)",     // Дата звонка
  total_rating: "Итоговый рейтинг (total_rating)", // Общий балл в процентах
  transcript: "Детальный отчет (text_report)",       // Весь текст анализа от ИИ
  ai_feedback: "Детальный отчет (text_report)",      // Тот же отчет (из него достанем вердикт)

  // Доп фильтры
  deal_id: "ID сделки",
  deal_url: "Ссылка на сделку (deal_url)",
  call_length: "Длина диалога",
};

/**
 * 3. ЭТАПЫ (ЧЕК-ЛИСТ ВОРОНКИ):
 * Ниже перечислены колонки, которые ИИ возвращает с баллами (%, 0, 1 и т.д.)
 * Если добавишь новый этап "Кросс-сейл" в таблицу, просто допиши его сюда по аналогии.
 */
export const STAGES = [
  { key: 'Приветствие % (greeting_pct)', label: '1. Приветствие' },
  { key: 'Программирование % (programming_pct)', label: '2. Программирование' },
  { key: 'Квалификация % (qualification_pct)', label: '3. Квалификация' },
  { key: 'Объяснение % (procedure_expl_pct)', label: '4. Объяснение процедуры' },
  { key: 'Боли % (pain_discovery_pct)', label: '5. Выявление боли' },
  { key: 'Последствия % (consequences_pct)', label: '6. Последствия' },
  { key: 'Презентация % (service_pres_pct)', label: '7. Презентация услуги' },
  { key: 'Цена % (price_naming_pct)', label: '8. Цена и рассрочка' },
  { key: 'Возражения % (objections_pct)', label: '9. Отработка возражений' },
  { key: 'Закрытие % (closing_pct)', label: '10. Закрытие сделки' },
];
