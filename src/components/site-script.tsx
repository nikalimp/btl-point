// Прогрессивное улучшение: тема, попапы, подсветка карточек. Весь контент работает и без этого скрипта.
const theme = `(function(){try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}})()`;

const ui = `
(function(){
  var d=document;
  function goal(n){try{window.ym&&ym(${"${METRIKA}"},'reachGoal',n);window.gtag&&gtag('event',n);}catch(e){}}
  d.addEventListener('click',function(e){
    d.querySelectorAll('details.dropdown[open]').forEach(function(x){if(!x.contains(e.target))x.removeAttribute('open')});
    var t=e.target.closest&&e.target.closest('[data-theme-toggle]');
    if(t){var dark=d.documentElement.classList.toggle('dark');try{localStorage.setItem('theme',dark?'dark':'light')}catch(_){}t.setAttribute('aria-pressed',dark);return;}
    var m=e.target.closest&&e.target.closest('[data-modal]');
    if(m){var dlg=d.getElementById('modal-'+m.getAttribute('data-modal'));if(dlg&&dlg.showModal){e.preventDefault();var f=dlg.querySelector('iframe');if(f&&!f.src)f.src=f.getAttribute('data-src');dlg.showModal();goal('modal_'+m.getAttribute('data-modal'));}return;}
    if(e.target.closest&&e.target.closest('[data-modal-close]')){var o=e.target.closest('dialog');o&&o.close();return;}
    if(e.target.tagName==='DIALOG'){e.target.close();}
  });
  d.addEventListener('keydown',function(e){if(e.key==='Escape')d.querySelectorAll('details.dropdown[open]').forEach(function(x){x.removeAttribute('open')})});
  d.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('.spotlight');if(!c)return;var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');},{passive:true});
})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: theme }} />;
}

export function UiScript({ metrikaId }: { metrikaId: number }) {
  return <script dangerouslySetInnerHTML={{ __html: ui.replace("${METRIKA}", String(metrikaId)) }} />;
}
