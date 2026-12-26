'use strict';
// Lucide icons, see lucide-LICENSE.txt
const icons = {
 "House": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>",
 "ChartColumn": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>",
 "Settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
 "CalendarDays": "<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>",
 "ChevronLeft": "<path d=\"m15 18-6-6 6-6\"/>",
 "ChevronRight": "<path d=\"m9 18 6-6-6-6\"/>",
 "ListFilter": "<path d=\"M2 5h20\"/><path d=\"M6 12h12\"/><path d=\"M9 19h6\"/>",
 "ArrowDownUp": "<path d=\"m3 16 4 4 4-4\"/><path d=\"M7 20V4\"/><path d=\"m21 8-4-4-4 4\"/><path d=\"M17 4v16\"/>",
 "Plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>",
 "Minus": "<path d=\"M5 12h14\"/>",
 "Ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>",
 "Dumbbell": "<path d=\"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z\"/><path d=\"m2.5 21.5 1.4-1.4\"/><path d=\"m20.1 3.9 1.4-1.4\"/><path d=\"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z\"/><path d=\"m9.6 14.4 4.8-4.8\"/>",
 "Guitar": "<path d=\"m11.9 12.1 4.514-4.514\"/><path d=\"M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z\"/><path d=\"m6 16 2 2\"/><path d=\"M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5 3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z\"/>",
 "MessagesSquare": "<path d=\"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z\"/><path d=\"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1\"/>",
 "PawPrint": "<circle cx=\"11\" cy=\"4\" r=\"2\"/><circle cx=\"18\" cy=\"8\" r=\"2\"/><circle cx=\"20\" cy=\"16\" r=\"2\"/><path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z\"/>",
 "Brush": "<path d=\"m11 10 3 3\"/><path d=\"M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z\"/><path d=\"M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031\"/>",
 "Sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>",
 "BookOpen": "<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>",
 "Leaf": "<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\"/><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"/>",
 "Heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/>",
 "Star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>",
 "Check": "<path d=\"M20 6 9 17l-5-5\"/>",
 "CheckCheck": "<path d=\"M18 6 7 17l-5-5\"/><path d=\"m22 10-7.5 7.5L13 16\"/>",
 "Pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>",
 "Trash2": "<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>",
 "X": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
 "ChevronUp": "<path d=\"m18 15-6-6-6 6\"/>",
 "ChevronDown": "<path d=\"m6 9 6 6 6-6\"/>",
 "Download": "<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>",
 "Upload": "<path d=\"M12 3v12\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/>",
 "Tags": "<path d=\"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z\"/><path d=\"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193\"/><circle cx=\"10.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/>",
 "CalendarCheck": "<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"m9 16 2 2 4-4\"/>",
 "CircleCheck": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>",
 "Clock3": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6h4\"/>",
 "SlidersHorizontal": "<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>",
 "ListChecks": "<path d=\"M13 5h8\"/><path d=\"M13 12h8\"/><path d=\"M13 19h8\"/><path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/>",
 "GripVertical": "<circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"5\" r=\"1\"/><circle cx=\"9\" cy=\"19\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"5\" r=\"1\"/><circle cx=\"15\" cy=\"19\" r=\"1\"/>",
 "Cat": "<path d=\"M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z\"/><path d=\"M8 14v.5\"/><path d=\"M16 14v.5\"/><path d=\"M11.25 16.25h1.5L12 17l-.75-.75Z\"/>",
 "BrushCleaning": "<path d=\"m16 22-1-4\"/><path d=\"M19 14a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1\"/><path d=\"M19 14H5l-1.973 6.767A1 1 0 0 0 4 22h16a1 1 0 0 0 .973-1.233z\"/><path d=\"m8 22 1-4\"/>",
 "Footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>",
 "Coffee": "<path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/>",
 "Music": "<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>",
 "Palette": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"/><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>",
 "Folder": "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/>",
 "HeartPulse": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/><path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\"/>",
 "Flower2": "<path d=\"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1\"/><circle cx=\"12\" cy=\"8\" r=\"2\"/><path d=\"M12 10v12\"/><path d=\"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z\"/><path d=\"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z\"/>"
};

// Dates always refer to the calendar on the user's device.
const $ = selector => document.querySelector(selector);
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad = n => String(n).padStart(2,'0');
const iso = d => [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
const date = key => new Date(key+'T12:00:00');
function offset(key,n) {
  const d = date(key);
  d.setDate(d.getDate()+n);
  return iso(d);
}
const dayIndex = () => (new Date().getDay()+6)%7;
const monday = () => offset(iso(new Date()),-dayIndex());
const dow = [...'月火水木金土日'];
function range(key,year=false) {
  const a=date(key), b=date(offset(key,6));
  const fmt=d => (year ? d.getFullYear()+'年' : '')+(d.getMonth()+1)+'月'+d.getDate()+'日';
  return fmt(a)+' 〜 '+(year && a.getFullYear()!==b.getFullYear()?b.getFullYear()+'年':'')+(a.getMonth()!==b.getMonth()?b.getMonth()+1+'月':'')+b.getDate()+'日';
}
const themes = {
  natural:['ナチュラル','#f8f8f2','#e5eedb','#3e6748','#293f30','#91af7f',0],
  peach:['ピーチ','#fff6f2','#fbe1d8','#9c503e','#653c34','#df9780',-80],
  lavender:['ラベンダー','#f7f5fc','#eae4f7','#735996','#493c63','#b19bd3',165],
  sky:['スカイ','#f2f8fc','#daecf8','#396a8d','#2d4d65','#80afcf',103],
  butter:['バター','#fffaea','#faeec2','#805e20','#5a4924','#d4ae56',-35],
  mono:['モノクロ','#f6f6f6','#e8e8e8','#3b3b3b','#262626','#969696',0]
};
const types = {count:'回数',time:'時間',days:'日数',weekday:'曜日指定',check:'チェック'};
const glyphs = ['Dumbbell','Guitar','MessagesSquare','PawPrint','BrushCleaning','House','BookOpen','Heart','Coffee','Footprints','Music','Cat','Sparkles','Flower2','HeartPulse','Leaf','Star','Clock3','ListChecks','Palette'];
const uid = () => 't'+Date.now().toString(36)+Math.random().toString(36).slice(2,9);
const key='my-week.v1';
const numeric = t => ['count','time'].includes(t.type);
const unit = t => ({count:'回',time:'分',days:'日'})[t.type] || '回';
const amount = t => t.type==='days' ? t.value.length : t.value;
const done = t => amount(t)>=t.goal;
const stats = list => {
  const n=list.filter(done).length;
  return {n,p:list.length ? Math.round(100*n/list.length):0};
};
const make = (name,cat,icon,type,goal=1,step=1,day=0) =>
  ({id:uid(),name,cat,icon,type,goal,step,day,value:type==='days'?[]:0});
function initial() {
  return {version:1, theme:'natural', categories:['運動','趣味','勉強','猫','家事','美容'],weeks:{
    [monday()]:[
      make('スクワット','運動','Dumbbell','count',150,10)
    ]
  }};
}
const maxValue=9999999;
function validate(data) {
  const validString=(s,n)=>typeof s==='string' && s.trim() && s.length<=n;
  const int=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
  const validTask=t=>t && /^t[a-z0-9]+$/.test(t.id) && typeof t.id==='string' &&
    validString(t.name,60) && (t.cat==='' || validString(t.cat,16)) && glyphs.includes(t.icon) &&
    Object.keys(types).includes(t.type) && int(t.day,0,6) && int(t.step,1,99999) &&
    int(t.goal,1,numeric(t)?99999:t.type==='days'?7:1) &&
    (t.type==='days'?Array.isArray(t.value)&&t.value.every(i=>int(i,0,6))&&new Set(t.value).size===t.value.length:int(t.value,0,numeric(t)?maxValue:1));
  if((data?.art!==undefined&&!validArt(data.art)) || (data?.hideArt!==undefined&&typeof data.hideArt!=='boolean') || data?.version!==1 || !Object.keys(themes).includes(data.theme) ||
     !Array.isArray(data.categories) || !data.categories.every(c=>validString(c,16)) ||
     new Set(data.categories).size!==data.categories.length || !data.weeks || typeof data.weeks!=='object' ||
     !Object.keys(data.weeks).length || !Object.entries(data.weeks).every(([k,list])=>
       /^\d{4}-\d{2}-\d{2}$/.test(k)&&k>='2000-01-01'&&iso(date(k))===k&&date(k).getDay()===1&&Array.isArray(list)&&list.every(validTask)&&new Set(list.map(t=>t.id)).size===list.length)) throw Error('invalid backup');
  return data;
}
let db, saved, protectedData=false, week=monday(), shown=week, page='home', category='*', statusFilter='all', sorting=false;
const tasks=()=>db.weeks[week];
function save() {
  if(protectedData) return;
  try {
    const json=JSON.stringify(db);
    if(json!==saved){
      localStorage.setItem(key,json);
      if(typeof window!=='undefined')window.dispatchEvent(new Event('week-saved'));
    }
    saved=json;
    $('#alert').hidden=true;
    return true;
  } catch {
    $('#alert').hidden=false;
    $('#alert').textContent='このブラウザに保存できません。閉じる前に設定からバックアップを保存してください。';
  }
}
function rollover() {
  if(db.weeks[week]) return;
  let last=Object.keys(db.weeks).filter(k=>k<week).sort().pop();
  if(!last) {db.weeks[week]=[];return;}
  // Retain complete weekly snapshots, including the original goals.
  while(last<week) {
    const next=offset(last,7);
    db.weeks[next]=db.weeks[last].map(t=>({...t,value:t.type==='days'?[]:0}));
    last=next;
  }
}
function loadData() {
  let raw;
  try { raw=localStorage.getItem(key); } catch {}
  try { db=raw?validate(JSON.parse(raw)):initial(); }
  catch {
    protectedData=true; db=initial();
    $('#alert').hidden=false;
    $('#alert').textContent='保存データを読み込めません。元のデータを保護するため、自動保存を停止しました。設定から復元してください。';
  }
  rollover(); save();
}
function syncDate() {
  if(week===monday()) return false;
  shown=week=monday();rollover();save();reset();closeModal();render();toast('新しい週になりました');return true;
}

// UI helpers
const svg = (name,size=20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const btn=(act,label,body,cls='',attrs='')=>`<button type="button" class="${cls}" data-act="${act}" aria-label="${esc(label)}" ${attrs}>${body}</button>`;
const ico=(act,label,icon,attrs='')=>btn(act,label,svg(icon),'icon',attrs);
const bar=(percent)=>`<div class="rail"><i style="width:${Math.min(100,percent)}%"></i></div>`;
const tag=t=>`<span class="symbol c${glyphs.indexOf(t.icon)%6}">${svg(t.icon,25)}</span>`;
const badge=()=>`<span class="success">${svg('CircleCheck',16)}達成</span>`;
const hint=t=> t.type==='weekday'?'毎週'+dow[t.day]+'曜日':t.type==='check'?'週に1回':'週'+t.goal+unit(t);
const meta=t=>[esc(t.cat),hint(t)].filter(Boolean).join('<span class="dot">·</span>');
const countText=t=>`<b>${amount(t)}</b> / ${t.goal} ${unit(t)}`;
const dialog=$('dialog');
let notification;
function toast(msg) {
  clearTimeout(notification);
  $('#notice').textContent=msg;
  notification=setTimeout(()=>$('#notice').textContent='',2200);
}
function reset() {
  category='*';statusFilter='all';sorting=false;
}
function applyTheme() {
  const [,bg,soft,main,ink,accent,hue]=themes[db.theme];
  const root=document.documentElement;
  root.dataset.theme=db.theme;
  for(const [name,color] of Object.entries({bg,soft,main,ink,accent,hue:hue+'deg'})) root.style.setProperty('--'+name,color);
  $('meta[name="theme-color"]').content=bg;
}
function banner(list) {
  const {n,p}=stats(list);
  const current=shown===week;
  return `<section class="hero">
    <div class="art"></div>
    <div class="summary">
      <div class="period">
        ${ico('prev','前の週','ChevronLeft',shown<=Object.keys(db.weeks).sort()[0]?'disabled':'')}
        <strong class="long-date">${range(shown)}</strong>
        <strong class="short-date">${date(shown).getMonth()+1}/${date(shown).getDate()} 〜 ${date(offset(shown,6)).getMonth()+1}/${date(offset(shown,6)).getDate()}</strong>
        ${ico('next','次の週','ChevronRight',current?'disabled':'')}
      </div>
      <div class="rate"><span>${current?'今週':'この週'}の達成率</span><strong>${p}<small>%</small></strong></div>
      ${bar(p)}
      <div class="caption">${svg('CircleCheck',17)}<b>${n} / ${list.length}</b> タスク達成</div>
    </div>
  </section>`;
}
function controls(t) {
  if(numeric(t)) return `<div class="counter">
    ${btn('minus',t.name+'を'+t.step+unit(t)+'減らす',svg('Minus',18),'sub',t.value?'':'disabled')}
    ${btn('plus',t.name+'を'+t.step+unit(t)+'追加',svg('Plus',17)+t.step+unit(t),'add')}
    </div>`;
  if(t.type==='days')return `<div class="days">${dow.map((d,i)=>btn('day',t.name+' '+d+'曜日',d,i===dayIndex()?'today':'',`data-day="${i}" aria-pressed="${t.value.includes(i)}" ${i>dayIndex()?'disabled':''}`)).join('')}</div>`;
  return btn('toggle',t.name+'の完了を切り替え',`<span class="box">${t.value?svg('Check',15):''}</span>${t.value?'完了済み':'完了'}`,'toggle',`aria-pressed="${!!t.value}"`);
}
function row(t,i) {
  const check=!numeric(t)&&t.type!=='days';
  const isToday=t.type==='weekday'&&t.day===dayIndex();
  const info=check?(done(t)?badge():isToday?`<span class="due">${svg('CalendarCheck',16)}今日の予定</span>`:''):
    `<div class="progress-line"><span>${countText(t)}</span>${done(t)?badge():`<small>あと${t.goal-amount(t)}${unit(t)}</small>`}</div>${bar(100*amount(t)/t.goal)}`;
  const content=`<div class="about">${tag(t)}<div><h3>${esc(t.name)}</h3><div class="meta">${meta(t)}</div></div></div>`;
  if(sorting)return `<article data-id="${t.id}" class="task order">${content}<div class="counter">${ico('up','上へ移動','ChevronUp',i===0?'disabled':'')}${ico('down','下へ移動','ChevronDown',i===tasks().length-1?'disabled':'')}</div></article>`;
  return `<article data-id="${t.id}" class="task ${t.type==="days"?"frequency":t.type} ${check?'binary':''}">
    ${content}
    ${numeric(t)?btn('total',t.name+'の合計を入力',info,'progress', 'title="合計を直接入力"'):`<div class="progress">${info}</div>`}
    ${controls(t)}
    ${ico('edit',t.name+'を編集','Ellipsis')}
  </article>`;
}
function home() {
  const list=db.weeks[shown];
  const current=week===shown;
  const filtered=category!=='*'||statusFilter!=='all';
  const display=list.filter(t=>(category==='*'||t.cat===category)&&(statusFilter==='all'||done(t)===(statusFilter==='done')));
  return banner(list)+`<section><div class="toolbar">
    <h1>${current?'今週のタスク':'過去のタスク'}</h1>
    ${!current?btn('home','今週に戻る','今週に戻る','primary'):sorting?btn('sort','並べ替え完了',svg('Check',17)+'完了','primary'):
      `<div class="actions">
        ${btn('filter','絞り込み',svg('ListFilter',18)+'<span>絞り込み</span>',filtered?'active':'')}
        ${btn('sort','並べ替え',svg('ArrowDownUp',17)+'<span>並べ替え</span>')}
        ${btn('new','タスクを追加',svg('Plus',19)+'<span>タスクを</span>追加','primary')}
      </div>`}
    </div>
    ${filtered?btn('clear','絞り込みを解除',[category==='*'?'':esc(category||'未分類'),{all:'',open:'未達成',done:'達成済み'}[statusFilter]].filter(Boolean).join(' ・ ')+svg('X',16),'chip'):''}
    <div class="stack">${current?(display.map(row).join('')||`<div class="panel empty">${filtered?'条件に合うタスクはありません。':'「タスクを追加」から、今週の目標を登録しましょう。'}</div>`):details(list)}</div></section>`;
}

function details(list) {
  return list.length?list.map(t=>`<div class="record">
    ${tag(t)}<div><h3>${esc(t.name)}</h3><div class="meta">${meta(t)}</div></div>
    <div class="total">${numeric(t)||t.type==='days'?countText(t):done(t)?'完了':'未完了'}
    ${t.type==='days'?'<div class="meta">'+dow.filter((_,i)=>t.value.includes(i)).join('・')+'</div>':''}</div>
    ${done(t)?svg('CircleCheck'):''}</div>`).join(''):'<div class="empty">この週のタスクはありません。</div>';
}
function historyPage() {
  return `<h1 class="title">週間記録</h1><div class="stack">${Object.keys(db.weeks).filter(k=>k<=week).sort().reverse().map(k=>{
    const list=db.weeks[k],{n,p}=stats(list);
    return `<details class="panel" ${k===week?'open':''}><summary>
      <strong>${range(k,true)}</strong>${bar(p)}
      <span>${n} / ${list.length} 件達成</span><b>${p}%</b>${svg('ChevronDown')}
      </summary>${details(list)}</details>`;
  }).join('')}</div>`;
}
// A cropped preview uses the same image box and mask as the home screen.
// The stored image stays uncropped so it can be repositioned on another screen.
function validArt(a) {
  return a && typeof a.src==='string' && a.src.length<=850000 &&
    /^data:image\/(?:webp|jpeg|png);base64,[A-Za-z0-9+/]+={0,2}$/.test(a.src) &&
    [a.x,a.y,a.zoom].every(Number.isInteger) && a.x>=0 && a.x<=100 &&
    a.y>=0 && a.y<=100 && a.zoom>=100 && a.zoom<=300;
}
function setCrop(el,a) {
  el.style.setProperty('--x',a.x+'%');
  el.style.setProperty('--y',a.y+'%');
  el.style.setProperty('--zoom',a.zoom/100);
}
function paintPhoto(root,a) {
  if(!a)return;
  const box=root.querySelector('.art');
  if(!box)return;
  const photo=new Image();
  photo.alt='';
  photo.onload=()=>{
    box.classList.add('custom');
    box.replaceChildren(photo);
  };
  setCrop(box,a);
  photo.src=a.src;
}
function artPanel() {
  return `<section class="panel art-panel">
    <div class="heading"><h2>${svg('House')}ホームの挿絵</h2>
      <label class="visible-option"><input type="checkbox" id="illustration" ${db.hideArt?'':'checked'}>表示する</label>
    </div>
    <div class="art-settings">
      <div class="art" aria-hidden="true"></div>
      <div>
        <div class="art-actions">
          ${btn('choose-art','画像を選ぶ',svg('Upload',17)+'画像を選ぶ','primary')}
          ${db.art?btn('adjust-art','位置を調整',svg('SlidersHorizontal',17)+'位置を調整','outline')+
            btn('remove-art','元の猫に戻す','元の猫に戻す','reset-art'):''}
        </div>
        <p>写真やイラストを選んで、表示する範囲を調整できます。画像はこのブラウザに保存され、バックアップにも含まれます。</p>
      </div>
    </div>
    <div id="art-status" role="status"></div>
  </section>`;
}
async function preparePhoto(file) {
  if(file.size>32*1024*1024)throw Error('32 MB以下の画像を選んでください。');
  if(!file.size || file.type==='image/svg+xml' || /\.svgz?$/i.test(file.name))
    throw Error('JPEG、PNG、WebPなどの写真やイラストを選んでください。');
  const url=URL.createObjectURL(file);
  const img=new Image();
  try {
    img.src=url;
    try {await img.decode()} catch {throw Error('この画像を開けません。JPEG、PNG、WebP形式でお試しください。')}
    const canvas=document.createElement('canvas');
    const ctx=canvas.getContext('2d');
    const scale=Math.min(1,1800/Math.max(img.naturalWidth,img.naturalHeight));
    for(const factor of [1,.8,.6,.45,.3]){
      canvas.width=Math.max(1,Math.round(img.naturalWidth*scale*factor));
      canvas.height=Math.max(1,Math.round(img.naturalHeight*scale*factor));
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      let src=canvas.toDataURL('image/webp',.88);
      if(src.startsWith('data:image/png') && src.length>850000){
        ctx.globalCompositeOperation='destination-over';
        ctx.fillStyle='white';
        ctx.fillRect(0,0,canvas.width,canvas.height);
        src=canvas.toDataURL('image/jpeg',.87);
      }
      if(src.startsWith('data:image/')&&src.length<=850000)
        return {src,x:50,y:50,zoom:100};
    }
    throw Error('画像が大きすぎます。小さな画像でお試しください。');
  } finally { URL.revokeObjectURL(url); }
}
function editArt(art) {
  const draft={...art};
  const sliders=[['zoom','拡大',100,300],['x','左右',0,100],['y','上下',0,100]];
  modal('挿絵を調整',`
    <div class="art-preview" inert>${banner(tasks())}</div>
    <div class="crop-controls">
      ${sliders.map(([id,label,min,max])=>`<label>${label}<input type="range" name="${id}" min="${min}" max="${max}" value="${draft[id]}"><output>${draft[id]}%</output></label>`).join('')}
      <p>写真を拡大すると、左右・上下に動かせる範囲が広がります。</p>
    </div>`,'保存',()=>{
      const before=db;
      db={...before,art:draft,hideArt:false};
      if(!save()){
        db=before;
        return '画像を保存できません。ブラウザの空き容量と保存設定を確認してください。';
      }
      toast('ホームの挿絵を変更しました');
    },false,btn('center-art','調整をリセット','リセット','reset-art'));
  paintPhoto(dialog,draft);
  const controls=dialog.querySelectorAll('input[type=range]');
  function update() {
    for(const control of controls){
      draft[control.name]=Number(control.value);
      control.nextElementSibling.textContent=control.value+'%';
    }
    setCrop(dialog.querySelector('.art'),draft);
  }
  for(const control of controls) control.oninput=update;
  dialog.querySelector('[data-act=center-art]').onclick=()=>{
    for(const c of controls)c.value=c.name==='zoom'?100:50;
    update();
  };
}
$('#art-file').onchange=async e=>{
  const file=e.target.files[0];
  e.target.value='';
  const status=$('#art-status');
  if(!file||!status)return;
  const button=$('[data-act=choose-art]');
  button.disabled=true;
  status.textContent='画像を読み込んでいます…';
  try {
    const art=await preparePhoto(file);
    if(!status.isConnected||dialog.open)return;
    status.textContent='';
    editArt(art);
  } catch(err) {status.textContent=err.message}
  finally {button.disabled=false}
};


function settings() {
  return `<h1 class="title">設定</h1>
    <section class="panel"><h2>${svg('Palette')}テーマ</h2>
    <div class="themes">${Object.entries(themes).map(([id,[name,bg,soft,main,ink,accent]])=>
      btn('theme',name,`<span class="swatch" style="background:${bg}"><i style="background:${soft}"></i><i style="background:${accent}"></i><i style="background:${main}"></i></span>${name}${db.theme===id?svg('CircleCheck',16):''}`,'choice',`data-theme="${id}" aria-pressed="${db.theme===id}"`)).join('')}</div>
    </section>
    ${artPanel()}
    <section class="panel" id="sync-panel"></section>
    <section class="panel"><h2>${svg('Tags')}カテゴリー</h2>
      <div class="categories">${db.categories.map((c,i)=>btn('cat',c+'を編集',esc(c)+svg('Pencil',14),'chip',`data-index="${i}"`)).join('')}${btn('cat','カテゴリーを追加',svg('Plus',16)+'追加','chip')}</div>
    </section>
    <section class="panel"><h2>${svg('Download')}データ管理</h2>
      <p>記録はこの端末のブラウザに自動保存されます。機種変更やブラウザのデータ消去の前に、バックアップを保存してください。</p>
      <div class="dataButtons">${btn('export','バックアップを保存',svg('Download',17)+'バックアップを保存','primary')}${btn('import','ファイルから復元',svg('Upload',17)+'ファイルから復元','outline')}</div>
    </section>
    <section class="panel help"><h2>${svg('BookOpen')}使い方</h2>
      <p>毎週月曜日に同じ目標で新しい週が始まります。過去の目標と実績は「記録」で確認できます。</p>
      <p>回数と時間は＋／−で調整できます。進捗バーを押すと今週の合計を直接入力できます。</p>
      <p>日数は実施した曜日を選びます。曜日指定のタスクは当日に「今日の予定」と表示され、別の日にも完了できます。通知はありません。</p>
      <p>達成率は、目標を達成したタスク数をその週の全タスク数で割った割合です。</p>
    </section>`;
}
function render() {
  applyTheme();
  $('#view').classList.toggle('plain',page==='home'&&!!db.hideArt);
  $('nav').innerHTML=[['home','CalendarDays','今週'],['history','ChartColumn','記録'],['settings','Settings','設定']].map(([id,icon,name])=>btn(id,name,svg(icon)+name,'',page===id?'aria-current="page"':'')).join('');
  $('#view').innerHTML=page==='settings'?settings():page==='history'?historyPage():home();
  paintPhoto($('#view'),db.art);
  window.drawWeekSync?.();
}

// Forms use a native modal, including keyboard dismissal and focus management.
let pending=null;
function closeModal() {
  dialog.close();pending=null;
}
function modal(title,body,action,callback,danger=false,extra='') {
  dialog.innerHTML=`<form><div class="heading"><h2 id="dialog-title">${esc(title)}</h2>${ico('close','閉じる','X')}</div>
    ${body}<div id="error" role="alert"></div>
    <div class="footer">${extra}${btn('close','キャンセル','キャンセル','outline')}<button type="submit" class="primary ${danger?'red':''}">${action}</button></div>
    </form>`;
  pending=callback;
  if(!dialog.open)dialog.showModal();
  else dialog.querySelector('[data-act=close]').focus();
  dialog.scrollTop=0;
}
const opts=(items,v)=>items.map(([id,name])=>`<option value="${esc(id)}" ${id===v?'selected':''}>${esc(name)}</option>`).join('');
const cats=()=>[['','未分類'],...db.categories.map(c=>[c,c])];
function numberInput(name,title,value,max,min=1) {
  return `<label>${title}<input name="${name}" type="number" required inputmode="numeric" min="${min}" max="${max}" value="${value}"></label>`;
}
function taskFields(t) {
  if(numeric(t))return `<div class="fields">${numberInput('goal','週間目標（'+unit(t)+'）',t.goal,99999)}${numberInput('step','1タップ（'+unit(t)+'）',t.step,99999)}</div>`;
  if(t.type==='days')return numberInput('goal','週に何日？',t.goal,7);
  if(t.type==='weekday')return `<label>予定の曜日<select name="day">${opts(dow.map((d,i)=>[i,d+'曜日']),t.day)}</select></label>`;
  return '<p>週に1回、終わったらチェックします。</p>';
}
function taskEditor(old) {
  const t=old||make('','','Leaf','count',10,1);
  modal(old?'タスクを編集':'タスクを追加',`
    <label>タスク名<input name="name" required maxlength="60" placeholder="例　スクワット" value="${esc(t.name)}"></label>
    <div class="fields"><label>カテゴリー<select name="cat">${opts(cats(),t.cat)}</select></label>
    <label>記録方法<select name="type" id="tasktype">${opts(Object.entries(types),t.type)}</select></label></div>
    <div id="fields">${taskFields(t)}</div>
    <fieldset><legend>アイコン</legend><div class="glyphs">${glyphs.map((g,i)=>`<label><input type="radio" name="icon" aria-label="${g}" value="${g}" ${g===t.icon?'checked':''}><span class="symbol c${i%6}">${svg(g,21)}</span></label>`).join('')}</div></fieldset>
    <p id="typewarn" hidden>記録方法を変えると、このタスクの今週の実績がリセットされます。</p>
    <p class="note">今週以降のタスクに反映されます。</p>`,old?'保存':'追加',f=>{
      if(!f.name.trim())return 'タスク名を入力してください。';
      const updated={...t,name:f.name.trim(),cat:f.cat,icon:f.icon,type:f.type,goal:Number(f.goal||1),step:Number(f.step||1),day:Number(f.day||0)};
      if(t.type!==f.type) updated.value=f.type==='days'?[]:0;
      if(old)Object.assign(old,updated);
      else tasks().push(updated);
      reset();toast(old?'変更を保存しました':'タスクを追加しました');
    },false,old?btn('delete','タスクを削除',svg('Trash2',19)+'削除','danger',`data-id="${t.id}"`):'');
  $('#tasktype').onchange=e=>{
    const type=e.target.value;
    $('#fields').innerHTML=taskFields(t.type===type?t:make('','','Leaf',type,type==='days'?3:type==='time'?60:10,type==='time'?15:1,dayIndex()));
    $('#typewarn').hidden=!(old&&t.type!==type&&amount(t)>0);
  };
}
function categoryEditor(i) {
  const c=db.categories[i];
  modal(c?'カテゴリーを編集':'カテゴリーを追加',`<label>カテゴリー名<input required maxlength="16" name="cat" value="${esc(c||'')}"></label>`,c?'保存':'追加',f=>{
    const name=f.cat.trim();
    if(!name || ['*','未分類'].includes(name)||db.categories.some((n,j)=>n===name&&j!==i))return '別の名前を入力してください。';
    if(c) {
      db.categories[i]=name;
      tasks().filter(t=>t.cat===c).forEach(t=>t.cat=name);
    }else db.categories.push(name);
  },false,c?btn('delcat','カテゴリーを削除',svg('Trash2',18)+'削除','danger',`data-index="${i}"`):'');
}
function chooseFilter() {
  modal('絞り込み',`<label>カテゴリー<select name="cat">${opts([['*','すべて'],...cats()],category)}</select></label>
    <label>達成状況<select name="status">${opts([['all','すべて'],['open','未達成'],['done','達成済み']],statusFilter)}</select></label>`,'適用',f=>{category=f.cat;statusFilter=f.status});
}
dialog.addEventListener('submit',e=>{
  e.preventDefault();
  if(syncDate()||!pending)return;
  const msg=pending(Object.fromEntries(new FormData(e.target)));
  if(msg) {$('#error').textContent=msg;return}
  closeModal();save();render();
});
function exportData() {
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));
  a.download='my-week-'+iso(new Date())+'.json';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
$('#file').onchange=async e=>{
  const file=e.target.files[0];
  if(!file)return;
  e.target.value='';
  try {
    const data=validate(JSON.parse(await file.text()));
    const dates=Object.keys(data.weeks).sort();
    if(dates.at(-1)>monday()||dates[0]<'2000-01-01')throw Error();
    modal('バックアップを復元',`<p>${esc(file.name)} の ${dates.length} 週分のデータで、現在のすべての記録と設定を置き換えます。元には戻せません。</p>`,'復元する',()=>{
      protectedData=false; db=data;rollover();reset();shown=week;toast('復元しました');
    },true);
  }catch {toast('有効な My Week. のバックアップを選択してください')}
};
document.addEventListener('change',e=>{
  if(e.target.id==='illustration'){db.hideArt=!e.target.checked;save();render();}
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-act]');
  if(!b||syncDate())return;
  const {act,day,theme,index}=b.dataset;
  const id=b.closest('[data-id]')?.dataset.id;
  const pos=tasks().findIndex(t=>t.id===id);
  const t=tasks()[pos];
  const reached=t&&done(t);
  const i=Number(index);
  switch(act){
    case 'choose-art':return $('#art-file').click();
    case 'adjust-art':return editArt(db.art);
    case 'remove-art':return modal('元の猫に戻す','<p>このブラウザに保存した挿絵を削除して、元の猫のイラストに戻します。端末の写真は残ります。</p>','元に戻す',()=>{
      const before=db;
      db={...db,hideArt:false};
      delete db.art;
      if(!save()){db=before;return '設定を保存できません。ブラウザの保存設定を確認してください。'}
      toast('元の猫のイラストに戻しました');
    });
    case 'home':case 'settings':case 'history':
      page=act;shown=week;reset();window.scrollTo(0,0);break;
    case 'prev':case 'next':{
      const next=offset(shown,act==='prev'?-7:7);
      if(db.weeks[next]&&next<=week)shown=next;
      reset();break;
    }
    case 'filter':return chooseFilter();
    case 'clear':reset();break;
    case 'sort':{const s=!sorting;reset();sorting=s;break;}
    case 'up':case 'down':{
      const j=pos+(act==='up'?-1:1);
      if(tasks()[j]) [tasks()[pos],tasks()[j]]=[tasks()[j],tasks()[pos]];
      break;
    }
    case 'new':return taskEditor();
    case 'edit':return taskEditor(t);
    case 'delete':return modal('タスクを削除',`<p>「${esc(t.name)}」と今週の実績を削除します。過去の週の記録は残ります。</p>`,'削除する',()=>{tasks().splice(pos,1);toast('削除しました')},true);
    case 'plus':t.value=Math.min(maxValue,t.value+t.step);break;
    case 'minus':t.value=Math.max(0,t.value-t.step);break;
    case 'toggle':t.value=1-t.value;break;
    case 'day':{
      const d=Number(day);
      if(d<=dayIndex())t.value=t.value.includes(d)?t.value.filter(x=>x!==d):[...t.value,d];break;
    }
    case 'total':return modal(t.name,numberInput('value','今週の合計（'+unit(t)+'）',t.value,maxValue,0),'保存',f=>{
      t.value=Number(f.value);
      if(!reached&&done(t))toast('目標達成！');
    });
    case 'cat':return categoryEditor(i);
    case 'delcat':return modal('カテゴリーを削除','<p>このカテゴリーのタスクは「未分類」に移動します。過去の週の記録は残ります。</p>','削除する',()=>{
      tasks().filter(t=>t.cat===db.categories[i]).forEach(t=>t.cat='');db.categories.splice(i,1);
    },true);
    case 'theme':db.theme=theme;break;
    case 'close':return closeModal();
    case 'export':return exportData();
    case 'import':return $('#file').click();
    default:return;
  }
  if(t&&!reached&&done(t))toast(tasks().every(done)?'今週のタスクをすべて達成しました！':'目標達成！');
  save();render();
  if(id){
    const el=$( `[data-id="${id}"] [data-act="${act}"]`+(day!==undefined?`[data-day="${day}"]`:''));
    el?.focus({preventScroll:!sorting});
  }
});
loadData();render();
let today=iso(new Date());
function tick(){
  if(syncDate())return;
  if(today!==iso(new Date())){today=iso(new Date());render();}
}
window.addEventListener('focus',tick);
document.addEventListener('visibilitychange',tick);
setInterval(tick,30000);
window.addEventListener('storage',e=>{
  if(e.key===key&&e.newValue&&e.newValue!==saved){
    closeModal();reset();shown=week=monday();loadData();render();toast('別のタブの変更を反映しました');
  }
});
