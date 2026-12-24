// Honest connection state: quiet, only when it changes.
let pill, hideT;
function showConn(online){
  if(!pill){pill=document.createElement('div');pill.setAttribute('role','status');
    pill.setAttribute('aria-live','polite');document.body.appendChild(pill);}
  clearTimeout(hideT);
  pill.textContent=online?'Back online — syncing':'Offline — showing this device copy';
  pill.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);'+
    'padding:9px 14px;border-radius:999px;background:var(--surface);color:var(--fg);'+
    'border:1px solid var(--border);font:600 13px system-ui;z-index:9999';
  if(online) hideT=setTimeout(()=>pill.remove(),3200);
}
addEventListener('offline',()=>showConn(false));
addEventListener('online',()=>showConn(true));
