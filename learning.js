const list = document.getElementById('learning-list');
let entries = [];
let filter = 'all';
function element(tag, text, parent) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.appendChild(node);
  return node;
}
function safeUrl(value) {
  if (!value) return null;
  try { const url = new URL(value.replace(/^\/web-coder-portfolio\//, './'), location.href); return ['http:', 'https:'].includes(url.protocol) ? url.href : null; } catch { return null; }
}
function render() {
  list.replaceChildren();
  const groups = new Map();
  entries.filter(e => filter === 'all' || e.source === filter).forEach(e => {
    const key = e.subject || 'Другие работы';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(e);
  });
  if (!groups.size) { element('p', 'Здесь пока нет записей.', list); return; }
  groups.forEach((items, subject) => {
    const group = element('details', '', list); group.className = 'learning-group';
    const summary = element('summary', `${subject} · ${items.filter(e => e.status === 'done').length}/${items.length}`, group);
    const progress = element('progress', '', summary); progress.max = items.length; progress.value = items.filter(e => e.status === 'done').length; progress.setAttribute('aria-label', 'Выполнено работ');
    items.forEach(e => {
      const row = element('div', '', group); row.className = 'learning-entry';
      element('small', `${e.date || ''} · ${e.source === 'uni' ? 'Университет' : 'Самостоятельно'} · ${e.status === 'done' ? 'Выполнено' : 'Изучаю'}`, row);
      element('h3', e.title, row); element('p', e.description || '', row);
      [['Методичка', e.method], ['Результат', e.result], ['Ссылка на проект', e.link]].forEach(([label, value]) => {
        const url = safeUrl(value); if (!url) return;
        const a = element('a', label + ' ↗', row); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      });
      const url = safeUrl(e.cover); if (url) { const a = element('a', '', row); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; const img = element('img', '', a); img.src = url; img.alt = e.title; }
    });
  });
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  render();
}));
fetch('learning.json', {cache: 'no-cache'}).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(data => { entries = Array.isArray(data.entries) ? data.entries : []; entries.sort((a,b) => String(b.date).localeCompare(String(a.date))); render(); }).catch(() => { list.textContent = 'Не удалось загрузить записи. Открой сайт через локальный сервер.'; });
