import { useState, useEffect } from 'react';
import { Play, Search, Filter, PhoneCall, CheckCircle2, XCircle, AlertCircle, Loader2 } from 'lucide-react';
import Papa from 'papaparse';
import { GOOGLE_SHEETS_CSV_URL, COLUMNS, STAGES } from './config';

// -------------------------------------------------------------
// Интерфейсы и Типы
// -------------------------------------------------------------
interface CallData {
  id: string;
  manager_name: string;
  call_date: string;
  total_rating: number;
  status: 'good' | 'warning' | 'bad';
  transcript: string;
  ai_feedback: string;
  deal_id: string;
  deal_url: string;
  call_length: string;
  scores: Record<string, number>; // ключ: название этапа, значение: 1 или 0
}

// -------------------------------------------------------------
// Моковые данные (пока нет ссылки на Google Sheets)
// -------------------------------------------------------------
const MOCK_CALLS: CallData[] = [
  {
    id: 'DEMO-1',
    manager_name: 'Анна Иванова',
    call_date: '2026-03-18 10:45',
    total_rating: 92,
    status: 'good',
    deal_id: '10452',
    deal_url: '#',
    call_length: '12 мин. 5 сек.',
    transcript: "М: Здравствуйте, это юридическая компания. Меня зовут Анна.\nК: Да, здравствуйте. У меня проблемы с кредитами.\nМ: Поняла вас. Давайте разберем вашу ситуацию.",
    ai_feedback: "Отличный звонок. Менеджер выявила боли клиента, но слишком быстро перешла к решению проблемы, забыв детально описать последствия бездействия.",
    scores: {
      'Приветствие % (greeting_pct)': 1,
      'Программирование % (programming_pct)': 1,
      'Квалификация % (qualification_pct)': 1,
      'Боли % (pain_discovery_pct)': 1,
      'Последствия % (consequences_pct)': 0,
      'Цена % (price_naming_pct)': 1,
      'Закрытие (closing_pct)': 1,
    }
  },
  {
    id: 'DEMO-2',
    manager_name: 'Иван Смирнов',
    call_date: '2026-03-18 12:15',
    total_rating: 45,
    status: 'bad',
    deal_id: '10455',
    deal_url: '#',
    call_length: '2 мин. 10 сек.',
    transcript: "М: Алло, Иван на связи. Звоню по заявке.\nК: Ой, мне сейчас неудобно...\nМ: Ну ладно, перезвоню позже.",
    ai_feedback: "Критическая ошибка. Менеджер не проработал отговорку 'неудобно говорить', не назначил точное время перезвона.",
    scores: {
      'Приветствие % (greeting_pct)': 0,
      'Программирование % (programming_pct)': 0,
      'Квалификация % (qualification_pct)': 0,
    }
  }
];

export default function App() {
  const [calls, setCalls] = useState<CallData[]>([]);
  const [selectedCall, setSelectedCall] = useState<CallData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [managerFilter, setManagerFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [lengthFilter, setLengthFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // -------------------------------------------------------------
  // Загрузка данных из Google Sheets
  // -------------------------------------------------------------
  useEffect(() => {
    async function fetchData() {
      // Если ссылка пустая, показываем демо-данные
      if (!GOOGLE_SHEETS_CSV_URL) {
        setCalls(MOCK_CALLS);
        setSelectedCall(MOCK_CALLS[0]);
        setIsLoading(false);
        return;
      }

      try {
        // Automatically convert standard /edit?gid= URLs to /export?format=csv URLs
        let finalUrl = GOOGLE_SHEETS_CSV_URL;
        
        if (finalUrl.includes('/pubhtml')) {
          // Replace /pubhtml with /pub?output=csv (keep gid if present)
          finalUrl = finalUrl.replace(/\/pubhtml\/?(.*)/, '/pub?output=csv&$1');
          finalUrl = finalUrl.replace('?output=csv&?', '?output=csv&');
        } else if (finalUrl.includes('/edit')) {
          const match = finalUrl.match(/gid=([0-9]+)/);
          const gid = match ? match[1] : '0';
          // Replace /edit and everything after it with the export URL
          finalUrl = finalUrl.replace(/\/edit.*/, `/export?format=csv&gid=${gid}`);
        }

        Papa.parse(finalUrl, {
          download: true,
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            const parsedData: CallData[] = results.data.map((row: any, index) => {
              
              // Пытаемся безопасно достать поля, используя словарь COLUMNS
              const manager = row[COLUMNS.manager] || 'Неизвестный Менеджер';
              const ratingRaw = row[COLUMNS.total_rating];
              const rating = parseInt(ratingRaw?.replace('%', '') || '0', 10);
              
              // Собираем оценки по всем этапам, прописанным в STAGES
              const scoreMap: Record<string, number> = {};
              STAGES.forEach(stage => {
                const cellValue = row[stage.key];
                // Если значение "1" или содержит "Выполнено", ставим 1. Иначе 0.
                if (cellValue === '1' || cellValue === 1 || cellValue === '100%' || (typeof cellValue === 'string' && cellValue.toLowerCase().includes('выполн'))) {
                  scoreMap[stage.key] = 1;
                } else {
                  scoreMap[stage.key] = 0;
                }
              });

              return {
                id: (index + 1).toString(),
                manager_name: manager,
                call_date: row[COLUMNS.call_date] || '-',
                total_rating: isNaN(rating) ? 0 : rating,
                status: rating > 80 ? 'good' : rating > 50 ? 'warning' : 'bad',
                deal_id: row[COLUMNS.deal_id] || '-',
                deal_url: row[COLUMNS.deal_url] || '',
                call_length: row[COLUMNS.call_length] || '-',
                transcript: row[COLUMNS.transcript] || 'Транскрипт отсутствует',
                ai_feedback: row[COLUMNS.ai_feedback] || 'Нет фидбека',
                scores: scoreMap
              };
            });

            // Оставляем только те строки, где есть хотя бы рейтинг, дата или фидбек (избегаем полностью пустых строк Google Sheets в самом низу)
            const validData = parsedData.filter(c => c.total_rating > 0 || c.transcript !== 'Транскрипт отсутствует' || c.ai_feedback !== 'Нет фидбека');
            
            setCalls(validData);
            if (validData.length > 0) setSelectedCall(validData[0]);
            setIsLoading(false);
          },
          error: (err) => {
            console.error("Ошибка загрузки CSV:", err);
            setCalls(MOCK_CALLS);
            setSelectedCall(MOCK_CALLS[0]);
            setIsLoading(false);
          }
        });
      } catch (e) {
        console.error("Критическая ошибка:", e);
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  // -------------------------------------------------------------
  // Фильтрация Данных
  // -------------------------------------------------------------
  const uniqueManagers = Array.from(new Set(calls.map(c => c.manager_name))).filter(name => name !== 'Неизвестный Менеджер');
  const uniqueDates = Array.from(new Set(calls.map(c => c.call_date.split(' ')[0]))).filter(d => d !== '-');

  const filteredCalls = calls.filter(call => {
    // Текстовый поиск (по менеджеру, сделке, дате)
    const matchesSearch = 
      call.manager_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      call.deal_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      call.call_date.toLowerCase().includes(searchQuery.toLowerCase());
      
    // Фильтр по менеджеру
    const matchesManager = managerFilter === 'all' || call.manager_name === managerFilter;
    
    // Фильтр по статусу оценки
    const matchesStatus = statusFilter === 'all' || call.status === statusFilter;
    
    // Фильтр по дате (вхождение строки даты)
    const matchesDate = dateFilter === 'all' || call.call_date.includes(dateFilter);

    // Фильтр по длине звонка
    let matchesLength = true;
    if (lengthFilter !== 'all') {
      // call_length is like "00:01:45" or "01:20" or just string. Try to parse total seconds
      const parts = call.call_length.split(':').map(Number);
      let totalSeconds = 0;
      if (parts.length === 3) {
        totalSeconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
      } else if (parts.length === 2) {
        totalSeconds = parts[0] * 60 + parts[1];
      }
      
      if (lengthFilter === 'short') matchesLength = totalSeconds <= 60; // <= 1 min
      if (lengthFilter === 'medium') matchesLength = totalSeconds > 60 && totalSeconds <= 180; // 1-3 min
      if (lengthFilter === 'long') matchesLength = totalSeconds > 180; // > 3 min
    }
    
    return matchesSearch && matchesManager && matchesStatus && matchesDate && matchesLength;
  });

  // -------------------------------------------------------------
  // Интерфейс Loading
  // -------------------------------------------------------------
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-cyan-400">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 animate-spin" />
          <p className="font-mono text-sm tracking-widest uppercase">Загрузка данных ОКК из Google Sheets...</p>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Основной UI
  // -------------------------------------------------------------
  return (
    <div className="flex h-screen overflow-hidden text-slate-200">
      
      {/* Левая панель: Спиок звонков */}
      <aside className="w-[400px] glass-panel border-r flex flex-col z-10 m-4 rounded-2xl overflow-hidden shrink-0">
        
        {/* Шапка списка */}
        <div className="p-5 border-b border-slate-700/50 bg-slate-900/40">
          <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent flex justify-between items-center">
            Aura Call AI
            <span className="text-xs font-normal text-slate-400 bg-slate-800 px-2 py-1 rounded-md border border-slate-700">
              {GOOGLE_SHEETS_CSV_URL ? "LIVE DATA" : "DEMO DATA"}
            </span>
          </h1>
          
          <div className="mt-4 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Поиск (имя, дата, ID сделки)..." 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition"
              />
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`border p-2 rounded-lg transition ${showFilters ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400' : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-700'}`} 
              title="Фильтры"
            >
              <Filter className="h-4 w-4" />
            </button>
          </div>

        {/* Панель фильтров */}
          {showFilters && (
            <div className="mt-3 p-3 bg-slate-800/50 border border-slate-700 rounded-lg flex flex-col gap-3 text-sm animate-in slide-in-from-top-2">
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-xs text-slate-400 mb-1 block">Менеджер</label>
                  <select value={managerFilter} onChange={e => setManagerFilter(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 outline-none text-slate-300">
                    <option value="all">Все</option>
                    {uniqueManagers.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div className="flex-1">
                  <label className="text-xs text-slate-400 mb-1 block">Дата</label>
                  <select value={dateFilter} onChange={e => setDateFilter(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 outline-none text-slate-300">
                    <option value="all">Любая</option>
                    {uniqueDates.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-xs text-slate-400 mb-1 block">Оценка</label>
                  <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 outline-none text-slate-300">
                    <option value="all">Любая</option>
                    <option value="good">Отлично (80-100%)</option>
                    <option value="warning">Средне (50-79%)</option>
                    <option value="bad">Плохо (0-49%)</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="text-xs text-slate-400 mb-1 block">Длина звонка</label>
                  <select value={lengthFilter} onChange={e => setLengthFilter(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 outline-none text-slate-300">
                    <option value="all">Любая</option>
                    <option value="short">До 1 мин</option>
                    <option value="medium">1 - 3 мин</option>
                    <option value="long">Более 3 мин</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Список звонков */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filteredCalls.length === 0 ? (
            <div className="text-center text-slate-500 py-10 text-sm">Ничего не найдено по фильтрам</div>
          ) : (
            filteredCalls.map(call => (
              <div 
                key={call.id}
                onClick={() => setSelectedCall(call)}
                className={`p-4 rounded-xl cursor-pointer transition-all duration-200 border relative overflow-hidden group 
                  ${selectedCall?.id === call.id 
                    ? 'bg-slate-800/80 border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)]' 
                    : 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/60'
                  }`}
              >
                {selectedCall?.id === call.id && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500 shadow-[0_0_10px_#06b6d4]"></div>
                )}
                
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
                      {call.manager_name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-medium text-sm text-slate-100">{call.manager_name}</h3>
                      <p className="text-xs text-slate-500">{call.call_date}</p>
                    </div>
                  </div>
                  
                  <div className={`px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1
                    ${call.total_rating >= 80 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                      call.total_rating >= 50 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                      'bg-rose-500/10 text-rose-400 border border-rose-500/20'}
                  `}>
                    {call.total_rating}%
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Правая панель: Детали звонка */}
      <main className="flex-1 flex flex-col p-4 pl-0 relative z-10 w-full min-w-[700px]">
        {selectedCall ? (
          <div className="glass-panel w-full h-full rounded-2xl flex flex-col overflow-hidden">
            
            {/* Шапка деталей */}
            <div className="px-8 py-6 border-b border-slate-700/50 bg-slate-900/40 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-semibold mb-1 flex items-center gap-3">
                  <PhoneCall className="h-5 w-5 text-cyan-400" /> 
                  Аудит звонка: {selectedCall.manager_name}
                </h2>
                <div className="flex gap-4 text-sm text-slate-400 font-mono">
                  <span>Сделка: {selectedCall.deal_id}</span>
                  <span>Длительность: {selectedCall.call_length}</span>
                </div>
              </div>
              <div className="flex gap-3">
                 {selectedCall.deal_url && (
                    <a 
                      href={selectedCall.deal_url.startsWith('http') ? selectedCall.deal_url : `https://${selectedCall.deal_url}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="h-10 px-4 mr-4 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Открыть сделку</span>
                      <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                 )}
                 <div className="text-center">
                   <div className="text-3xl font-bold text-slate-100 flex items-baseline gap-1">
                     {selectedCall.total_rating}
                     <span className="text-lg text-slate-500 font-normal">/100</span>
                   </div>
                   <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Итоговый рейтинг</div>
                 </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8">
              
              {/* Левая колонка контента */}
              <div className="w-full lg:w-2/3 flex flex-col gap-6">
                
                {/* Аудиоплеер (имитация) */}
                <div className="bg-slate-950/50 rounded-xl p-5 border border-slate-800">
                   <div className="flex items-center justify-between mb-4">
                     <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Запись разговора</h3>
                     <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">Аудио пока грузится из CRM...</span>
                   </div>
                   <div className="flex items-center gap-4">
                     <button className="w-12 h-12 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white flex items-center justify-center transition shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                       <Play className="h-5 w-5 ml-1" />
                     </button>
                     <div className="flex-1 h-8 bg-slate-800/80 rounded border border-slate-700 overflow-hidden relative">
                        <div className="absolute left-0 top-0 bottom-0 bg-cyan-500/20 w-[15%]"></div>
                        <div className="absolute left-[15%] top-0 bottom-0 w-0.5 bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></div>
                     </div>
                   </div>
                </div>

                {/* Главный блок текста (ИИ Анализ или Транскрипт) */}
                <div className="flex-1 bg-slate-950/50 rounded-xl border border-slate-800 overflow-hidden flex flex-col min-h-[300px]">
                  <h3 className="px-5 py-3 border-b border-slate-800 bg-slate-900/50 text-sm font-semibold text-slate-300 uppercase tracking-wider">
                    Детальный отчет ИИ
                  </h3>
                  <div className="p-5 overflow-y-auto text-sm leading-relaxed text-slate-300 whitespace-pre-wrap">
                    {selectedCall.transcript}
                  </div>
                </div>

              </div>
              
              {/* Правая колонка контента (Чек-лист ИИ) */}
              <div className="w-full lg:w-1/3 flex flex-col gap-6">
                
                {/* Вердикт (Краткая выжимка) */}
                <div className={`p-5 rounded-xl border ${selectedCall.total_rating >= 80 ? 'bg-emerald-950/30 border-emerald-800/50' : selectedCall.total_rating >= 50 ? 'bg-amber-950/30 border-amber-800/50' : 'bg-rose-950/30 border-rose-800/50'}`}>
                   <h3 className={`text-sm font-semibold uppercase tracking-wider mb-2 flex items-center gap-2 ${selectedCall.total_rating >= 80 ? 'text-emerald-400' : selectedCall.total_rating >= 50 ? 'text-amber-400' : 'text-rose-400'}`}>
                     {selectedCall.total_rating >= 80 ? <CheckCircle2 className="w-4 h-4"/> : <AlertCircle className="w-4 h-4"/>}
                     Вердикт ОКК
                   </h3>
                   <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap max-h-[150px] overflow-y-auto custom-scrollbar">
                     {/* Если в отчете есть блок СИЛЬНЫЕ СТОРОНЫ или ЗОНЫ РОСТА, вырезаем его для компактности */}
                     {selectedCall.ai_feedback.includes('СИЛЬНЫЕ СТОРОНЫ') 
                       ? selectedCall.ai_feedback.substring(selectedCall.ai_feedback.indexOf('СИЛЬНЫЕ СТОРОНЫ')) 
                       : selectedCall.ai_feedback}
                   </div>
                </div>

                {/* Воронка Этапов (Чек-лист) */}
                <div className="bg-slate-950/50 rounded-xl border border-slate-800 p-5 flex flex-col flex-1 min-h-[400px]">
                  <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-5">Этапы разговора (Из таблицы)</h3>
                  
                  <div className="space-y-3 overflow-y-auto flex-1 pr-2">
                    {STAGES.map((stage) => {
                      const score = selectedCall.scores[stage.key];
                      const isGood = score === 1;

                      return (
                        <div key={stage.key} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/50 border border-slate-800/50 hover:border-slate-700 transition">
                          <span className={`text-sm font-medium ${isGood ? 'text-slate-200' : 'text-slate-500'}`}>
                            {stage.label}
                          </span>
                          {isGood ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-500" />
                          )}
                        </div>
                      )
                    })}
                  </div>

                </div>

              </div>
            </div>
          </div>
        ) : (
          <div className="glass-panel w-full h-full rounded-2xl flex items-center justify-center">
            <p className="text-slate-500 flex items-center justify-center">Нет звонков для отображения. Проверьте ссылку в config.ts.</p>
          </div>
        )}
      </main>
    </div>
  );
}
