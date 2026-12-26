'use strict';
// Cloud is opt-in. Keep the original local data format and JSON backup.
(() => {
  const {url,publishableKey}=window.myWeekProject || {};
  const ready=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) &&
              /^sb_publishable_[\w-]+$/.test(publishableKey);
  const pref='my-week.connect.'+url;
  let api, user, timer, remote, busy=false, again=false, mode='local', message='';
  let applying=false, waiting=false;
  const label={local:'端末に保存',check:'確認中',off:'ログインしてください',error:'同期できませんでした',
    choice:'同期を開始する前に',conflict:'両方の記録が変わっています',pending:'同期待ち',ok:'同期済み'};
  const meta=()=>pref+'.'+user.id;
  const hash=async text=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))),n=>n.toString(16).padStart(2,'0')).join('');
  function paint(){
    const panel=$('#sync-panel'), note=$('#sync-note');
    const action=(id,text,cls='outline')=>btn('cloud-'+id,text,text,cls,busy?'disabled':'');
    const decision=mode==='conflict'||mode==='choice';
    const connected=user && api;
    note.hidden=page==='settings'||mode==='local'||mode==='ok';
    note.innerHTML=note.hidden?'':esc(label[mode])+btn('settings','同期設定を開く','同期設定');
    if(!panel)return;
    const info=!ready?'この版では接続先が未設定です。現在の記録はこのブラウザに保存されます。':
      message||'Googleでログインすると、この端末の記録・設定・挿絵を同期できます。';
    const choose=decision && remote?
      action('pull','クラウドの記録を使う','primary')+action('push','この端末の記録を使う'):
      action('push','この端末の記録で同期を開始','primary');
    panel.innerHTML='<h2>'+svg('CheckCheck')+'クラウド同期</h2><p><b>'+esc(label[mode])+'</b>'+
      (user?'　'+esc(user.email||''):'')+'</p><p>'+esc(info)+'</p>'+
      (ready?'<div class="dataButtons">'+(connected?
         (decision?choose:action('refresh','今すぐ同期','primary'))+action('logout','ログアウト'):
         action('login','Googleでログイン','primary'))+'</div>':'')+
      (connected?'<p>ログアウト後もこのブラウザには記録が残ります。シークレットモードでは「同期済み」を確認してから閉じてください。</p>':'');
  }
  window.drawWeekSync=paint;
  function state(next,msg=''){mode=next;message=msg;paint()}
  function schedule(delay=900){
    if(!user || applying || ['choice','conflict'].includes(mode))return;
    clearTimeout(timer);
    state('pending','この端末の変更を確認しています。');
    timer=setTimeout(()=>run(),delay);
  }
  function checkSession(){
    if(!user||protectedData||localStorage.getItem(key)!==saved||JSON.stringify(db)!==saved)
      throw Error('local');
  }
  async function fetchRow(full=false){
    const fields=full?'revision,updated_at,snapshot':'revision,updated_at';
    const {data,error}=await api.from('my_week').select(fields).eq('owner_id',user.id).maybeSingle();
    if(error)throw error;
    return data;
  }
  async function ack(snapshot,revision){
    const digest=await hash(snapshot);
    localStorage.setItem(meta(),JSON.stringify({digest,revision}));
    if(saved!==snapshot||localStorage.getItem(key)!==snapshot){again=true;return}
    state('ok','最終確認 '+new Date().toLocaleString('ja-JP')+'。変更は自動で保存されます。');
  }
  async function replaceLocal(row){
    const next=validate(JSON.parse(row.snapshot));
    if(Object.keys(next.weeks).some(k=>k>monday()))throw Error('date');
    const before=db;
    applying=true;
    try{
      db=next;week=shown=monday();rollover();
      if(!save()){db=before;throw Error('local')}
      reset();render();
    }finally{applying=false}
    await ack(row.snapshot,row.revision);
  }
  async function write(snapshot,expected){
    const row={snapshot,revision:expected+1,updated_at:new Date().toISOString()};
    const table=api.from('my_week');
    // Only replace the exact revision we read. A stale client must ask again.
    const q=expected?table.update(row).eq('owner_id',user.id).eq('revision',expected):
      table.insert({...row,owner_id:user.id});
    const {error,data}=await q.select('revision').maybeSingle();
    if(error&&error.code!=='23505')throw error;
    if(!data){again=true;return}
    await ack(snapshot,data.revision);
  }
  async function run(decision='',expected=null,local=null){
    if(!user)return;
    if(busy){again=true;return}
    if(!decision&&['choice','conflict'].includes(mode))return;
    if(dialog.open){waiting=true;return}
    clearTimeout(timer);busy=true;
    state('check','クラウドの記録を確認しています。');
    try{
      checkSession();
      const raw=saved;
      const base=JSON.parse(localStorage.getItem(meta())||'null');
      const localHash=await hash(raw);
      let row=await fetchRow();
      if(row && (decision || !base || row.revision!==base.revision))row=await fetchRow(true);
      checkSession();
      if(raw!==saved||dialog.open){again=true;return}
      const revision=row?.revision||0;
      if(decision&&(revision!==expected||raw!==local)){again=true;return}
      if(decision==='pull'&&row)return await replaceLocal(row);
      if(decision==='push')return await write(raw,revision);
      if(!base||!row){
        remote=row;
        state('choice',row?'クラウドに記録があります。引き継ぐ場合は「クラウドの記録を使う」を選んでください。':
          'クラウドに記録がありません。この端末のタスク・設定・挿絵を保存しますか？');
        return;
      }
      if(revision===base.revision){
        if(localHash!==base.digest)return await write(raw,revision);
        return await ack(raw,revision);
      }
      if(row.snapshot===raw)return await ack(raw,revision);
      if(localHash===base.digest)return await replaceLocal(row);
      remote=row;
      state('conflict','自動同期を止めました。先にこの端末のバックアップを保存してから、残す方を選んでください。');
    }catch{
      state('error','設定・通信状態・保存容量を確認してください。端末のデータはバックアップできます。');
    }finally{
      busy=false;paint();
      if(again){again=false;schedule(500)}
    }
  }
  async function connect(login=false){
    if(!ready||busy)return;
    busy=true;state('check','ログイン状態を確認しています。');
    try{
      if(!window.supabase)await new Promise((resolve,reject)=>{
        const script=document.createElement('script');
        script.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0';
        script.onload=resolve;script.onerror=reject;document.head.append(script);
      });
      api ||= window.supabase.createClient(url,publishableKey,{auth:{
        flowType:'pkce',detectSessionInUrl:true,storageKey:'my-week-auth-'+new URL(url).hostname
      }});
      const {data,error}=await api.auth.getSession();
      if(error)throw error;
      user=data.session?.user;
      if(!user&&login){
        localStorage.setItem(pref,'on');
        const {error}=await api.auth.signInWithOAuth({provider:'google',
          options:{redirectTo:location.origin+location.pathname}});
        if(error)throw error;
        return;
      }
      if(!user){state('off','同期を再開するにはGoogleでログインしてください。');return}
      localStorage.setItem(pref,'on');
      if(!localStorage.getItem(meta())){page='settings';shown=week;reset();render()}
    }catch{state('error','接続先とネットワークを確認して、もう一度ログインしてください。')}
    finally{busy=false;paint()}
    if(user)await run();
  }
  document.addEventListener('click',async e=>{
    const act=e.target.closest('button')?.dataset.act;
    if(!act?.startsWith('cloud-')||busy)return;
    if(act==='cloud-login')return connect(true);
    if(act==='cloud-refresh')return run();
    if(act==='cloud-logout'){
      clearTimeout(timer);busy=true;
      try{
        const {error}=await api.auth.signOut({scope:'local'});
        if(error)throw error;
        localStorage.removeItem(meta());localStorage.removeItem(pref);
        remote=user=null;state('local','同期を停止しました。記録はこのブラウザにも残っています。');
      }catch{state('error','ログアウトに失敗しました。通信状態を確認してください。')}
      finally{busy=false;paint()}
      return;
    }
    const pull=act==='cloud-pull';
    const rev=remote?.revision||0, raw=saved;
    const explain=pull?'クラウドの記録で、この端末のタスク・過去の実績・設定・挿絵を置き換えます。':
      rev?'この端末の記録で、クラウドの全記録を置き換えます。':'この端末のタスク・過去の実績・設定・挿絵をクラウドに保存します。';
    modal('同期を開始', '<p>'+explain+' 以降の変更は自動で同期されます。</p>','同期を開始',
      ()=>{setTimeout(()=>run(pull?'pull':'push',rev,raw),0)});
  });
  window.addEventListener('week-saved',()=>schedule());
  window.addEventListener('online',()=>schedule(100));
  window.addEventListener('focus',()=>schedule(200));
  dialog.addEventListener('close',()=>{if(waiting){waiting=false;schedule()}});
  window.addEventListener('storage',e=>{
    if(e.key===pref || (e.key?.startsWith('my-week-auth-') && !e.newValue))location.reload();
  });
  paint();
  try {if(ready&&localStorage.getItem(pref)==='on')connect()}catch{}
})();
