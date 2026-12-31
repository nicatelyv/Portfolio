import React,{useState,useEffect} from 'react';
import {Link} from 'react-router-dom';
import {t,nav,contact,person,projects} from './language';
import portrait from './img/portrait.jpg';
import './profile.css';

const clock=new Intl.DateTimeFormat('az-AZ',{timeZone:'Asia/Baku',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const github='https://github.com/nicatelyv';
const city=t('Bakı','Baku','Баку');
function Time(){
 const [date,set]=useState(new Date());
 useEffect(()=>{const id=setInterval(()=>set(new Date()),10000);return ()=>clearInterval(id)},[]);
 return <span>{city} · {clock.format(date)}</span>
}
export function Introduction(){
 const [pulse,set]=useState({});
 useEffect(()=>{fetch('/api/pulse').then(r=>r.json()).then(set).catch(()=>{})},[]);
 return <>
 <section className="cover">
   <div className="copy">
    <p className="label role">Fullstack Developer</p>
    <h1><span>{person.split(' ')[0]}</span> <em>{person.split(' ')[1]}.</em></h1>
    <p className="lead">{t('Onlayn mağazalar və brauzer oyunları hazırlayıram. React ilə interfeysi qururam, Node.js ilə sifarişləri və oyunçuların gedişlərini emal edirəm.','I build online stores and multiplayer browser games. I’m drawn to what happens between a click and the moment everyone sees the result.','Создаю интернет-магазины и сетевые игры. Мне интересно, что происходит между нажатием кнопки и моментом, когда все видят результат.')}</p>
    <div className="actions"><Link className="action" to="/contact">{contact} ↗</Link><Link className="under" to="/about">{nav[2][1]}</Link></div>
   </div>
   <figure className="portrait" onPointerMove={e=>{
    if(e.pointerType!=='mouse')return;
    const el=e.currentTarget,r=el.getBoundingClientRect();
    el.style.transform='perspective(1200px) rotateY('+((e.clientX-r.left)/r.width-.5)*8+'deg) rotateX('+(.5-(e.clientY-r.top)/r.height)*8+'deg)';
   }} onPointerLeave={e=>e.currentTarget.style.transform=''}>
    <img src={portrait} alt={person}/>
    <svg viewBox="0 0 240 90" aria-hidden="true"><path pathLength="1" d="M9 74Q34 -16 30 25T33 63Q49 8 65 9Q43 69 57 57L66 48Q55 68 77 49Q84 39 77 45Q63 68 93 47Q81 44 83 55Q85 61 96 46Q85 69 112 29Q88 74 119 48M94 40L128 37M65 38l2 -2M105 71Q164 -10 152 28L136 69M117 52L170 43Q191 5 178 22Q148 78 182 46Q166 72 202 44Q186 67 230 41M41 80Q111 63 225 61"/></svg>
   </figure>
   <div className="bar"><Time/>{Number.isFinite(pulse.temperature)&&<a href="https://open-meteo.com/" title="Open-Meteo">{Math.round(pulse.temperature)}°C ↗</a>}<a href={github}>GitHub ↗</a><a href="https://linkedin.com/in/nicatelyv">LinkedIn ↗</a></div>
 </section>
 <Skills/>
 <a className="activity" href={github}><strong>GitHub ↗</strong>
 {pulse.days&&<div className="heat">{pulse.days.map((n,i)=><i key={i} title={String(n)} style={{opacity:n?Math.min(.36+n*.12,1):.1}}/>)}</div>}
 <span>{pulse.days&&<>{t('28 gün','28 days','28 дней')} · {pulse.days.reduce((a,b)=>a+b,0)} {t('açıq hadisə','public events','событий')} <small>({t('son 100','latest 100','последние 100')})</small><br/></>}{pulse.repos} {t('Açıq repozitoriyalar','Public repositories','Публичные репозитории')}</span></a></>
}
const icons={'React':'react','TypeScript':'typescript','Node.js':'nodedotjs','MongoDB':'mongodb','PostgreSQL':'postgresql','Next.js':'nextdotjs','Supabase':'supabase','Docker':'docker'};
export function Skills(){
 const [tool,set]=useState('React');
 return <section className="skills"><div>
 <p className="label">{t('İş alətlərim','My toolkit','Инструменты')}</p>
 <h2>{t('Texnologiyalar','Technologies','Технологии')}<em>.</em></h2>
 <div className="choices">{Object.keys(icons).map(k=><button key={k} aria-pressed={k===tool} onClick={()=>set(k)}>{k}</button>)}</div>
 <div className="related" aria-live="polite">{projects.filter(p=>p.stack.includes(tool)&&!["herera","iikosupport","iikodesk"].includes(p.slug)).map(p=><Link key={p.slug} to={'/projects/'+p.slug}>{p.name} ↗</Link>)}<Link to={"/projects?tech="+encodeURIComponent(tool)}>{nav[1][1]} ({projects.filter(p=>p.stack.includes(tool)).length}) →</Link></div>
 </div><div className="orbit">
 <strong>{tool}</strong>
 {Object.entries(icons).map(([k,id],i)=><button key={k} aria-label={k} aria-pressed={tool===k} style={{'--angle':i*45+'deg'}} onClick={()=>set(k)}><img src={'/icons/'+id+'.svg'} alt=""/></button>)}
 </div></section>
}
export function Biography(){
 return <><div className="pageTitle"><p className="label">{person} · Fullstack Developer</p><h1>{nav[2][1]}.</h1></div>
 <div className="bio"><img src={portrait} alt={person}/><div>
 <h2>{t('Mən Nicatam. Bakıda yaşayıram və veb tətbiqlər hazırlayıram.','I’m Nijat, a web developer based in Baku.','Я Ниджат. Живу в Баку и создаю веб-приложения.')}</h2>
 <p>{t('Proqramlaşdırmada ən çox sevdiyim məqam gündəlik həyatda rastlaşdığım bir sualın cavabını kodda tapmaqdır. Məsələn, iki nəfər eyni anda mağazadakı son məhsulu səbətinə əlavə etsə, sifariş kimə çatacaq?','What I enjoy most is taking an everyday question and answering it in code. If two people add the last item in a shop to their baskets at the same time, who gets it?','Больше всего мне нравится находить ответы на повседневные вопросы с помощью кода. Если два человека одновременно положат в корзину последний товар, кому он достанется?')}</p>
 <p>{t('Belə suallar həm dizayna, həm də serverdə yazdığım koda təsir edir. Mağazada alıcı seçdiyi ölçünün qaldığını dərhal görməlidir. Sifariş təsdiqlənəndə isə server qalığı yenidən yoxlamalıdır.','That question shapes both the interface and the server. The shopper needs to see which size is available, and the server needs to check again at checkout.','От этого зависят и интерфейс, и серверная логика. Покупатель сразу видит доступные размеры, а при оформлении заказа сервер снова проверяет остаток.')}</p>
 <p>{t('Boş vaxtımda oyun oynamağı sevirəm. Öz oyunlarımı hazırlayanda da masanın o biri tərəfindəki adamı düşünürəm. İnterneti kəsilsə, qayıdanda oyunu qaldığı yerdən davam etdirə biləcəkmi?','I also love playing games. When I build one, I think about the person across the table. If their connection drops, can they pick up where they left off?','В свободное время я люблю играть. Когда создаю игру, думаю о человеке по другую сторону стола. Сможет ли он вернуться в партию, если пропадёт связь?')}</p>
 </div></div>
 <section className="story"><h2>{t('Bacarıqlar','Skills','Навыки')}</h2><div className="skillsList">
 {[[t('İnterfeys','Interface','Интерфейс'),'React · Next.js · TypeScript · Redux Toolkit · SCSS · Tailwind CSS'],[t('Server və məlumatlar','Server and data','Сервер и данные'),'Node.js · Express · NestJS · PostgreSQL · MongoDB · Prisma'],[t('Real vaxt əlaqəsi','Realtime','В реальном времени'),'Socket.IO · Supabase'],[t('Dizayn və yayım','Design and deployment','Дизайн и публикация'),'Figma · Git · Docker · Cloudflare Pages · Vercel · Render']].map(([label,tools])=><details key={label}><summary>{label}</summary>{tools}</details>)}</div></section>
 <section className="story"><h2>{t('Təhsil və təcrübə','My path','Образование и практика')}</h2><div className="timeline">
 {[[t('Hazırda','Now','Сейчас'),'Fullstack · React / Node.js',t('Onlayn mağazalar və brauzer oyunları','Online stores and browser games','Интернет-магазины и браузерные игры')],['2024 – 2026','OYU',t('Kompüter mühəndisliyi · Magistratura','Computer Engineering · Master’s programme','Компьютерная инженерия · Магистратура')],['2023','Code Academy',t('Full Stack proqramlaşdırma','Full Stack Development','Full Stack разработка')],['2020 – 2024','AzTU',t('Kompüter mühəndisliyi · Bakalavr','Computer Engineering · Bachelor’s programme','Компьютерная инженерия · Бакалавриат')]].map(([date,name,info])=><div key={name}><span className="label">{date}</span><h3>{name}</h3>{info}</div>)}
 </div></section><Link className="action" to="/contact">{contact} ↗</Link></>
}
