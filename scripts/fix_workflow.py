import json
import os

input_path = '/Users/higherpower/.gemini/antigravity/brain/1185c139-6ad6-47a2-8a73-58fd1f47b819/.system_generated/steps/816/output.txt'
output_path = '/Users/higherpower/Desktop/1_Active_Projects/2 Ai_agents/2 OKK sale call chat analyze agent/n8n-workflows/bitrix24_disk_to_telegram_v2_3.json'

with open(input_path, 'r') as f:
    wf_data = json.load(f)

if 'data' in wf_data:
    wf = wf_data['data']
else:
    wf = wf_data

# 1. Update Parse_Period node
for node in wf['nodes']:
    if node['id'] == 'node_parse_period_v3':
        node['parameters']['jsCode'] = r'''const message = $input.first().json.message;
const chatId = $input.first().json.chatId || (message ? message.chat.id : null);
const text = (message && message.text) ? message.text.trim() : '';

// Если это просто число (Chat ID), не парсим как период
if (text.match(/^\d+$/)) {
  return [];
}

const now = new Date();
let dateFrom = new Date(now - 2 * 3600000);
let dateTo = now;
let label = 'за 2 часа (дефолт)';

const lowerText = text.toLowerCase();
if (lowerText.includes('февраль')) {
  dateFrom = new Date(2026, 1, 1);
  dateTo = new Date(2026, 1, 28, 23, 59, 59);
  label = 'за февраль 2026';
} else if (lowerText.includes('вчера')) {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  d.setHours(0,0,0,0);
  dateFrom = new Date(d);
  d.setHours(23,59,59,999);
  dateTo = new Date(d);
  label = 'за вчера';
} else if (lowerText.includes('сутки') || lowerText.includes('день')) {
  dateFrom = new Date(now - 24 * 3600000);
  label = 'за сутки';
}

return [{
  json: {
    dateFrom: dateFrom.toISOString(),
    dateTo: dateTo.toISOString(),
    chatId: chatId || 888005446,
    periodLabel: label
  }
}];'''

    # 2. Update Telegram Audio node - mask phone number in caption
    if node['id'] == 'node_send_to_tg_v3_2':
        node['parameters']['additionalFields']['caption'] = '={{ $node["🔗 Ссылка на файл (Bitrix)"].json.result.NAME.replace(/\\s\\+\\d+/, "") }}'

# 3. Remove node_unbatch_files from nodes array
wf['nodes'] = [n for n in wf['nodes'] if n['id'] != 'node_unbatch_files']

# 4. Fix Connections
conns = wf['connections']

# Filter_Files -> Loop Files AND Stats
if 'Filter_Files' in conns:
    conns['Filter_Files']['main'][0] = [
        {'node': '🔄 Цикл по файлам', 'type': 'main', 'index': 0},
        {'node': '📊 Считать файлы', 'type': 'main', 'index': 0}
    ]

# Stats -> ONLY TG
if '📊 Считать файлы' in conns:
    conns['📊 Считать файлы']['main'][0] = [
        {'node': '📱 TG: Найдено X файлов', 'type': 'main', 'index': 0}
    ]

# Remove unbatch connections
if '📂 Развернуть список' in conns:
    del conns['📂 Развернуть список']
if 'node_unbatch_files' in conns:
    del conns['node_unbatch_files']

# Ensure the output directory exists
os.makedirs(os.path.dirname(output_path), exist_ok=True)

with open(output_path, 'w') as f:
    json.dump(wf, f, indent=2, ensure_ascii=False)
print(f"Workflow fixed and saved to {output_path}")
