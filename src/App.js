import React,{useEffect,useState} from 'react';
import {BrowserRouter,Navigate,Link,Routes,Route,useLocation,useParams} from 'react-router-dom';
import {projects,t,nav,contact,person,live} from './language';
import {Device,Preview} from './Tools';
import PortfolioHeader from './PortfolioHeader';

import './studio.css';
import './identity.css';
import './objects.css';
import './navigation.css';
import Showcase from './Showcase';
import './exhibit.css';

import Art from './Art';
import {Introduction,Biography} from './Profile';
import './edition.css';

function Card({p}){
 const [hover,set]=useState(false);
 useEffect(()=>{if(hover!==1)return;const timer=setTimeout(()=>set(2),550);return ()=>clearTimeout(timer)},[hover]);
 return <article onPointerEnter={e=>{if(e.pointerType==='mouse')set(1)}} onPointerLeave={()=>set(false)}>
 <Link className="tile" to={'/projects/'+p.slug}><div className="rasterPreview"><Art project={p}/>
 {hover===2&&p.previewImage&&<img className="demoHover" src={p.previewImage} alt=""/>}
 {hover===2&&!p.previewImage&&!p.desktop&&<iframe title={p.name} tabIndex="-1" aria-hidden="true" sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer" src={live(p)}/>}</div>
 <div className="tiletext"><div><p className="label">{p.type} · {p.year}</p><h2>{p.name}</h2></div><span className="plus">↗</span></div></Link><Preview p={p}/>{p.desktop&&<a className="peek" style={{marginInlineStart:6}} href={p.installer} download>{t('Yüklə','Download','Скачать')} ↓</a>}</article>
}
function Home(){return <><Introduction/><h2 className="selectedTitle">{t('Seçilmiş işlər','Selected work','Избранное')}.</h2><Showcase/>
 <div className="sectionTop"><h2>{t('Digər işlər','More work','Другие работы')}</h2><Link className="under" to="/projects">{nav[1][1]} ({projects.length}) ↗</Link></div><div className="tiles homeTiles">{['glide','remote-desk','menu-desk','electronics-store'].map(slug=>projects.find(p=>p.slug===slug)).map(p=><Card key={p.slug} p={p}/>)}</div></>}
function Gallery(){
 const all=t('Hamısı','All','Все');
 const [group,set]=useState(all),[list,view]=useState(false);
 const tech=new URLSearchParams(useLocation().search).get('tech');
 const items=projects.filter(p=>(!tech||p.stack.includes(tech))&&(group===all||p.group===group));
 return <><div className="pageTitle"><p className="label">{person} / Portfolio</p><h1>{nav[1][1]}.</h1></div>
 <div className="filters">{tech&&<Link className="under" to="/projects">{tech} ×</Link>}{[all,...new Set(projects.map(p=>p.group))].map(g=><button key={g} aria-pressed={group===g} onClick={()=>set(g)}>{g}</button>)}
 <span aria-live="polite">{items.length}</span><button onClick={()=>view(!list)}>{list?t('▦ Kartlar','▦ Grid','▦ Сетка'):t('☰ Siyahı','☰ List','☰ Список')}</button></div>
 <div className={list?'tiles rows':'tiles'} key={group}>{items.map(p=><Card key={p.slug} p={p}/>)}</div></>
}
function Missing(){return <section className="missing"><em>404</em><h1>{t('Səhifə tapılmadı','Page not found','Страница не найдена')}</h1><Link className="action" to="/">← {nav[0][1]}</Link></section>}
function Detail(){const {slug}=useParams();const alias={iikosupport:"support-crm",iikodesk:"menu-desk","iiko-remote":"remote-desk"}[slug];if(typeof alias==="string")return <Navigate replace to={"/projects/"+alias}/>;const idx=projects.findIndex(p=>p.slug===slug);if(idx<0)return <Missing/>;const p=projects[idx],next=projects[(idx+1)%projects.length];
 return <><div className="pageTitle detailTitle"><Link className="label under" to="/projects">{nav[1][1]}</Link><h1>{p.name}<em>.</em></h1><p className="label">{p.type} · {p.year}</p><Preview p={p}/></div><Device p={p}/>{p.image&&<a className="under" href={p.image} target="_blank" rel="noreferrer">{t('Tam ölçü','Full image','Полный размер')} ↗</a>}<section className="story"><h2>{t('Layihə haqqında','Case study','О проекте')}</h2><div><p>{p.description}</p><h3>{t('Həll','Approach','Решение')}</h3><p>{p.solution}</p>{p.features&&<ul className="tags">{p.features.map(s=><li key={s}>{s}</li>)}</ul>}{p.stack.length>0&&<div className="projectStack"><h3 className="label">{t('Texnologiyalar','Tools','Технологии')}</h3><ul className="tags">{p.stack.map(t=><li key={t}>{t}</li>)}</ul></div>}{p.desktop&&<div><a className="action" href={p.installer} download>{t('Windows üçün yüklə','Download for Windows','Скачать для Windows')} ↓</a><small>{p.slug==='glide'?t('Windows 10 (1809) və ya daha yeni versiya · İmzasız quraşdırıcı','Windows 10 (1809) or later · Unsigned installer','Windows 10 (1809) или новее · Установщик без цифровой подписи'):t('Windows 10 / 11 · İmzasız quraşdırıcı. Server bağlantısını ayrıca qurmaq lazımdır.','Windows 10 / 11 · Unsigned installer. Server configuration required.','Windows 10 / 11 · Установщик без цифровой подписи. Требуется настройка сервера.')}</small></div>}{p.note&&<small>{p.note}</small>}{(p.url||p.host)&&<a className="action" href={p.url||'https://'+p.host+'.vercel.app/'} target="_blank" rel="noreferrer">{t('Canlı layihəni aç','Visit site','Открыть сайт')} ↗</a>}</div></section>{p.sections?.map(section => (
    <section className="story caseSection" key={section.title}>
      <h2>{section.title}</h2>
      <dl>{section.items.map(([label,value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}</dl>
    </section>
  ))}<Link className="next" to={'/projects/'+next.slug}><span className="label">{t('Növbəti layihə','Next project','Следующий проект')}</span><strong>{next.name}</strong></Link></>}
function Contact(){return <><div className="pageTitle"><p className="label">{person}</p><h1>{nav[3][1]}<em>.</em></h1></div><div className="contactList">{[['Email','nicateliyevv03@gmail.com','mailto:nicateliyevv03@gmail.com'],['LinkedIn',person,'https://www.linkedin.com/in/nicatelyv/'],['WhatsApp','+994 70 500 20 45','https://wa.me/994705002045']].map(([name,title,url])=><a href={url} key={name}><span className="label">{name}</span><strong>{title}</strong></a>)}</div></>}
function Layout(){const {pathname,hash,search}=useLocation();const [light,setLight]=useState(()=>{try{return (localStorage.getItem('portfolio-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))==='light'}catch{return true}});
 useEffect(()=>{document.documentElement.dataset.theme=light?'light':'dark';},[light]);
 useEffect(()=>{const title=projects.find(p=>pathname==='/projects/'+p.slug)?.name||(pathname==='/'?'Fullstack Developer':nav.find(n=>n[0]===pathname)?.[1]||'404');document.title=title+' · '+person;window.scrollTo(0,0)},[pathname,search]);
 useEffect(()=>{const media=matchMedia('(prefers-color-scheme:dark)');const sync=()=>{if(!localStorage.getItem('portfolio-theme'))setLight(!media.matches)};media.addEventListener('change',sync);return ()=>media.removeEventListener('change',sync)},[]);
 const legacy=pathname==='/'&&({'#work':'/projects','#about':'/about','#contact':'/contact'}[hash]);
 return <div className="wrap"><a href="#content" className="skip">{t('Məzmuna keç','Skip to content','К содержанию')}</a><PortfolioHeader key={'header-'+pathname+search} light={light} toggleTheme={()=>{localStorage.setItem('portfolio-theme',light?'dark':'light');setLight(!light)}}/><main id="content" key={pathname+search}>{legacy?<Legacy path={legacy}/>:<Routes><Route path="/" element={<Home/>}/><Route path="/projects" element={<Gallery/>}/><Route path="/projects/:slug" element={<Detail/>}/><Route path="/about" element={<Biography/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Missing/>}/></Routes>}</main><footer><Link to="/">{person}</Link><span>© {new Date().getFullYear()}</span><Link to="/contact" className="under">{contact}</Link></footer></div>}
function Legacy({path}){return <Navigate to={path} replace/>}
export default function App(){return <BrowserRouter><Layout/></BrowserRouter>}
