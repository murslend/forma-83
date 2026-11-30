import {GUIDES, sourceLinks, plan, extra} from './guides.js?v=1';

const KEY='bodytur-companion-v1', FORMAT='bodytur-companion-v1';
const DOW=['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
const TITLES=['А','Б','В'];
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
const btn=(label,fn,cls)=>{const b=el('button',label,cls);b.type='button';b.addEventListener('click',fn);return b};
const defaults=()=>({format:FORMAT,days:[0,2,5],logs:{}});
function clean(x){
 if(!x||x.format!==FORMAT||!Array.isArray(x.days)||x.days.length!==3||new Set(x.days).size!==3||!x.days.every(v=>Number.isInteger(v)&&v>=0&&v<7)||!x.logs||typeof x.logs!=='object'||Array.isArray(x.logs))throw Error('Это не резервная копия этого профиля.');
 let out=defaults();
 out.days=x.days.slice();
 const rows=Object.entries(x.logs);
 if(rows.length>3000)throw Error('Слишком много записей.');
 for(const [key,rec] of rows){
  if(!/^\d{4}-\d{2}-\d{2}:[0-2]$/.test(key)||!rec||typeof rec!=='object')continue;
  const day=key.slice(0,10);if(dateKey(dateOf(day))!==day)continue;
  const current={};for(const [id,n,, ,weight] of plan[Number(key.at(-1))].ex){
   const r=rec[id];if(!r||typeof r!=='object')continue;
   const sets=Array.from({length:n},(_,i)=>r.sets?.[i]===true);
   const kg=weight&&typeof r.kg==='number'&&Number.isFinite(r.kg)&&r.kg>=0&&r.kg<=300?r.kg:null;
   if(sets.some(Boolean)||kg!==null)current[id]={sets,kg};
  }
  if(Object.keys(current).length)out.logs[key]=current;
 }
 return out;
}
let state=defaults();
try{const raw=localStorage.getItem(KEY);if(raw)state=clean(JSON.parse(raw));}catch{$('storage').hidden=false;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch{$('storage').hidden=false;return false;}}
function dateKey(local){return [local.getFullYear(),String(local.getMonth()+1).padStart(2,'0'),String(local.getDate()).padStart(2,'0')].join('-');}
function dateOf(key){const [y,m,d]=key.split('-').map(Number);return new Date(y,m-1,d,12);}
function plus(date,days){const out=new Date(date);out.setDate(out.getDate()+days);return out;}
const today=new Date();today.setHours(12,0,0,0);
const monday=plus(today,-((today.getDay()+6)%7));
const fmt=new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'short'});
const compact=new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'short',year:'numeric'});
let week=0, active=defaultSession();
function defaultSession(){
 const dow=(today.getDay()+6)%7;
 const options=state.days.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]);
 return (options.find(a=>a[0]>=dow)||options.at(-1))[1];
}
const dayFor=(session)=>plus(monday,week*7+state.days[session]);
const logKey=()=>dateKey(dayFor(active))+':'+active;
function writeRecord(key,id,count,fn){
 const current=(state.logs[key]||={});const item=(current[id]||={sets:Array(count).fill(false),kg:null});fn(item);
 if(!item.sets.some(Boolean)&&item.kg===null)delete current[id];
 if(!Object.keys(current).length)delete state.logs[key];
 save();
}
function tab(current){
 for(const id of ['training','cards','settings']){
  $(id).hidden=id!==current;
  if(id===current)$(id+'-tab').setAttribute('aria-current','page');else $(id+'-tab').removeAttribute('aria-current');
 }
 if(current==='settings'){renderHistory();renderSchedule();}
}
function render(){
 $('range').textContent=fmt.format(plus(monday,week*7))+' – '+compact.format(plus(monday,week*7+6));
 $('sessions').replaceChildren(...state.days.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]).map(([_,i])=>{
  const b=btn(TITLES[i]+' · '+DOW[state.days[i]].slice(0,2),()=>{active=i;render();$('sessions').children[[...state.days].sort((x,y)=>x-y).indexOf(state.days[i])]?.focus();});
  b.setAttribute('aria-pressed',String(i===active));b.append(el('small',fmt.format(dayFor(i))));return b;
 }));
 const w=plan[active],key=logKey();
 $('intro').textContent=w.title+'. '+w.hint;
 $('routine').replaceChildren(...w.ex.map(([id,n,target,unit,weight])=>{
  const g=GUIDES[id], record=state.logs[key]?.[id];
  const card=el('article',null,'exercise'), head=el('div',null,'exercise-head'), text=el('div');
  text.append(el('h3',g.title),el('p',n+' × '+target+' '+unit));
  const technique=btn('Смотреть технику',e=>showGuide(id,e.currentTarget));
  technique.setAttribute('aria-label','Смотреть технику: '+g.title);head.append(text,technique);
  const sets=el('div',null,'sets');
  for(let i=0;i<n;i++){
    const b=btn('Подход '+(i+1),()=>{
      let checked=false;writeRecord(key,id,n,r=>{checked=r.sets[i]=!r.sets[i];});
      b.setAttribute('aria-pressed',String(checked));
    });
    b.setAttribute('aria-pressed',String(record?.sets?.[i]===true));sets.append(b);
  }
  card.append(head,sets);
  if(weight){
   const label=el('label','Фактический вес, '+weight,'weight'), field=el('input');
   field.type='number';field.min=0;field.max=300;field.step='.25';field.inputMode='decimal';field.value=record?.kg??'';field.placeholder='—';
   field.addEventListener('change',()=>{const kg=field.value===''?null:field.valueAsNumber;if(kg!==null&&(!Number.isFinite(kg)||kg<0||kg>300)){field.value=state.logs[key]?.[id]?.kg??'';return}writeRecord(key,id,n,r=>{r.kg=kg});});
   label.append(field);card.append(label);
  }
  return card;
 }));
}
let focusBack=null;
function showGuide(id,from){
 const g=GUIDES[id], own=Object.hasOwn(extra,id);
 focusBack=from;$('guide-title').textContent=g.title;
 const body=$('guide-body');body.replaceChildren();
 const image=el('img',null,'guide-image');image.alt=g.title+' — схема выполнения';image.decoding='async';
 const fail=el('p','Иллюстрация недоступна. Ниже есть текстовая инструкция.','guide-meta');fail.hidden=true;
 image.addEventListener('error',()=>{image.hidden=true;fail.hidden=false;},{once:true});
 image.src=own?'./art/'+id+'.svg?v=1':'../cards/'+id+'.jpg?v=13';
 body.append(image,fail);
 if(g.equipment||g.muscles)body.append(el('p',[g.equipment,g.muscles].filter(Boolean).join(' · '),'guide-meta'));
 const copy=el('div',null,'guide-copy'), steps=el('ol');
 for(const step of g.steps)steps.append(el('li',step));
 copy.append(el('h3','Как выполнять'),steps);
 for(const [label,content] of [['Частые ошибки',g.avoid],['Как упростить',g.easy],['Дыхание',g.breath]])if(content)copy.append(el('h3',label),el('p',content));
 const src=g.source||sourceLinks[id];
 if(src){const a=el('a',src[0]+' ↗');a.href=src[1];a.target='_blank';a.rel='noopener noreferrer';copy.append(el('h3','Источник техники'),a);}
 copy.append(el('p','Иллюстрация сделана для Bodytur; это не изображение из источника.','guide-meta'));
 body.append(copy);
 const dialog=$('guide');dialog.showModal();dialog.scrollTop=0;$('close-guide').focus();
}
function renderHistory(){
 const rows=Object.entries(state.logs).map(([key,rec])=>{
  const [date,session]=key.split(':');let done=0,total=0,weights=[];
  for(const [id,n] of plan[Number(session)].ex){total+=n;done+=rec[id]?.sets?.filter(Boolean).length||0;if(rec[id]?.kg!=null)weights.push(GUIDES[id].title+': '+rec[id].kg+' кг');}
  return {date,key,session,done,total,weights};
 }).filter(r=>r.done||r.weights.length).sort((a,b)=>b.key.localeCompare(a.key));
 const h=$('history');
 if(!rows.length){h.replaceChildren(el('p','Пока нет записей. Отметь первый подход в плане.'));return;}
 h.replaceChildren(el('p','Полностью выполнено: '+rows.filter(r=>r.done===r.total).length+' из '+rows.length+' начатых тренировок.'));
 for(const r of rows.slice(0,12)){
  const item=el('div',null,'history-entry');item.append(el('strong',compact.format(dateOf(r.date))+' · '+plan[Number(r.session)].title),el('p',r.done+' / '+r.total+' подходов'+(r.weights.length?' · '+r.weights.join('; '):'')));h.append(item);
 }
}
function renderSchedule(){
 $('schedule-fields').replaceChildren(...TITLES.map((label,i)=>{
  const l=el('label','Тренировка '+label),s=el('select');s.name='day'+i;
  for(let j=0;j<7;j++){const o=el('option',DOW[j]);o.value=j;s.append(o);}
  s.value=state.days[i];l.append(s);return l;
 }));
}
$('schedule').addEventListener('submit',e=>{
 e.preventDefault();const form=new FormData(e.currentTarget),days=TITLES.map((_,i)=>Number(form.get('day'+i)));
 if(new Set(days).size!==3){$('schedule-status').textContent='Выбери три разных дня.';return;}
 state.days=days;const ok=save();$('schedule-status').textContent=ok?'Расписание сохранено. Старые записи остались на своих датах.':'Расписание изменено только до закрытия страницы.';render();
});
$('backup').addEventListener('click',()=>{
 const u=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
 const a=el('a');a.href=u;a.download='bodytur-plan-'+dateKey(today)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);
 $('backup-status').textContent='Файл подготовлен.';
});
$('restore').addEventListener('click',()=>$('file').click());
$('file').addEventListener('change',async e=>{
 try{const file=e.target.files?.[0];if(!file)return;if(file.size>1_000_000)throw Error('Файл слишком большой.');const backup=clean(JSON.parse(await file.text()));if(!confirm('Заменить записи этого профиля содержимым копии?'))return;state=backup;const ok=save();render();renderSchedule();renderHistory();$('backup-status').textContent=ok?'Записи восстановлены.':'Копия открыта, но браузер не сохраняет записи.';}catch(err){$('backup-status').textContent='Не удалось восстановить: '+err.message;}finally{e.target.value='';}
});
$('close-guide').addEventListener('click',()=>$('guide').close());
$('guide').addEventListener('close',()=>focusBack?.focus());
$('back').addEventListener('click',()=>{week--;render();});
$('forward').addEventListener('click',()=>{week++;render();});
for(const id of ['training','cards','settings'])$(id+'-tab').addEventListener('click',()=>tab(id));
const ids=[...new Set(plan.flatMap(w=>w.ex.map(ex=>ex[0])))];
$('library').replaceChildren(...ids.map(id=>btn(GUIDES[id].title+' ›',e=>showGuide(id,e.currentTarget),'library-button')));
render();
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register('../sw.js',{updateViaCache:'none'}).catch(()=>{});
