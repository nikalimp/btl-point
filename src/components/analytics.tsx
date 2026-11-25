import { site } from "@/lib/site";

// Яндекс Метрика (вебвизор, карта кликов) и Google Analytics 4.
// Цели: клики по кнопкам с data-goal и запись через Calendly (calendly_scheduled).
const id = site.metrikaId;
const script = `
(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');
ym(${id},'init',{ssr:true,clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true,referrer:document.referrer,url:location.href});
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${site.gaId}');
(function(){var g=document.createElement('script');g.async=1;g.src='https://www.googletagmanager.com/gtag/js?id=${site.gaId}';document.head.appendChild(g);})();
function goal(n){try{ym(${id},'reachGoal',n);gtag('event',n);}catch(e){}}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-goal]');if(a)goal(a.getAttribute('data-goal'));},{passive:true});
window.addEventListener('message',function(e){if(e.origin.indexOf('calendly.com')>-1&&e.data&&e.data.event==='calendly.event_scheduled')goal('calendly_scheduled');});
`;

export function Analytics() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <div>
          <img src={`https://mc.yandex.ru/watch/${id}`} style={{ position: "absolute", left: "-9999px" }} alt="Yandex Metrica" aria-hidden="true" />
        </div>
      </noscript>
    </>
  );
}
