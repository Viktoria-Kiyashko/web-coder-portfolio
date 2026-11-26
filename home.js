function homeFetch(path) { return fetch(path, {cache:'no-cache'}).then(r=>{if(!r.ok) throw Error(r.status); return r.json();}); }
function homeNode(tag,text,parent) { const el=document.createElement(tag); el.textContent=text; parent.appendChild(el); return el; }
homeFetch('home.json').then(data=>{
  for(const key of ['greeting','title','description']) if(typeof data[key]==='string') document.getElementById('home-'+key).textContent=data[key];
  if(data.photo) { const url=new URL(data.photo.replace(/^\/web-coder-portfolio\//,'./'),location.href); if(['http:','https:'].includes(url.protocol)) document.getElementById('home-photo').src=url.href; }
  const tags=document.getElementById('home-tags');
  (Array.isArray(data.technologies)?data.technologies:[]).forEach(t=>homeNode('span',t,tags));
  if(!tags.children.length) homeNode('span','Список скоро появится',tags);
}).catch(()=>{document.getElementById('home-tags').textContent='Список пока недоступен';});
const activity=document.getElementById('home-activity');
homeFetch('learning.json').then(data=>{
  activity.replaceChildren();
  const entries=(Array.isArray(data.entries)?data.entries:[]).sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,3);
  if(!entries.length) homeNode('p','Здесь появятся мои новые учебные работы.',activity);
  entries.forEach(e=>{const a=homeNode('a','',activity); a.className='activity-row'; a.href='learning.html'; homeNode('small',e.date||'',a); const info=homeNode('div','',a); homeNode('div',e.title||'',info); homeNode('small',e.source==='uni'?'Университет':'Самостоятельно',info); homeNode('span','↗',a);});
}).catch(()=>{activity.textContent='Не удалось загрузить записи.';});
