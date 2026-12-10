import React,{useEffect,useState} from 'react';
import {BrowserRouter,Navigate,Link,Routes,Route,useLocation,useParams} from 'react-router-dom';
import {projects} from './projects';
import PortfolioHeader from './PortfolioHeader';

import './studio.css';
import './identity.css';
import './objects.css';
import './navigation.css';
import MotionSurface from './MotionSurface';
import ProjectObjects from './ProjectObjects';

function Art({project:p,priority=false}){
 if(['grayscale','portfolio-i'].includes(p.slug))return <div className={'deviceStage '+(p.slug==='portfolio-i'?'folio':'')}><div className="deviceFrame"><img className="artImage" src={p.image} alt={p.name+' saytının görünüşü'}/></div></div>;
 if(p.image)return <img className="artImage" src={p.image} alt={p.name+' üçün təqdimat görünüşü'} loading={priority?'eager':'lazy'}/>;
 if(p.art==='cards')return <div className="art cards" aria-hidden="true"><i>Q<small>♣</small></i><i>A<small>♦</small></i><i>K<small>♠</small></i></div>;
 if(p.art==='desk')return <div className="art desk" aria-hidden="true"><div className="sheet"><b>iikoDesk</b><span>Menyu kataloqu</span>{['Məhsul','Kateqoriya','Qiymət'].map(x=><div key={x}>{x}<em>━━</em></div>)}</div></div>;
 return <ProjectObjects kind={p.art}/>;
}
function Card({p}){return <article><Link className="tile" to={'/projects/'+p.slug}><MotionSurface className="thumb"><Art project={p}/></MotionSurface><div className="tiletext"><div><p className="label">{p.type}</p><h2>{p.name}</h2></div><span className="plus" aria-hidden="true">+</span></div></Link></article>}
function Home(){return <><section className="intro"><div><p className="label introLabel"><span/>Fullstack Developer · Bakı</p><h1>Nicat <em>Əliyev.</em></h1></div><p className="blurb">Restoranlar üçün iş alətləri, dostlarla oynamaq üçün brauzer oyunları hazırlayıram.</p></section>
 <Link className="feature" to="/projects/iikosupport"><MotionSurface><Art project={projects[0]} priority/></MotionSurface><div className="overlay"/><div className="featureText"><p className="label">Texniki dəstək platforması</p><h2>iikoSupport</h2></div><span className="coverButton">Layihəyə bax</span></Link>
 <div className="sectionTop"><h2>Digər işlər</h2><Link className="under" to="/projects">Bütün layihələr ({projects.length})</Link></div><div className="tiles homeTiles">{projects.slice(1,4).map(p=><Card key={p.slug} p={p}/>)}</div></>}
function Gallery(){const [group,setGroup]=useState('Hamısı');const items=projects.filter(p=>group==='Hamısı'||p.group===group);
 return <><div className="pageTitle"><p className="label">Nicat Əliyev / Portfolio</p><h1>Layihələr<em>.</em></h1></div><div className="filters" aria-label="Layihə kateqoriyaları">{['Hamısı',...new Set(projects.map(p=>p.group))].map(g=><button key={g} aria-pressed={group===g} onClick={()=>setGroup(g)}>{g}</button>)}<span aria-live="polite">{items.length} layihə</span></div><div className="tiles" key={group}>{items.map(p=><Card key={p.slug} p={p}/>)}</div></>}
function Missing(){return <section className="pageTitle"><h1>Səhifə tapılmadı.</h1><Link className="under" to="/projects">Layihələrə qayıt</Link></section>}
function Detail(){const {slug}=useParams();const idx=projects.findIndex(p=>p.slug===slug);if(idx<0)return <Missing/>;const p=projects[idx],next=projects[(idx+1)%projects.length];
 return <><div className="pageTitle detailTitle"><Link className="label under" to="/projects">Layihələr</Link><h1>{p.name}<em>.</em></h1><p className="label">{p.type}</p></div><div className="detailArt"><Art project={p} priority/></div><section className="story"><h2>Layihə haqqında</h2><div><p>{p.description}</p>{p.features&&<ul className="tags">{p.features.map(s=><li key={s}>{s}</li>)}</ul>}{p.stack&&<div className="projectStack"><h3 className="label">Texnologiyalar</h3><ul className="tags">{p.stack.map(t=><li key={t}>{t}</li>)}</ul></div>}{p.note&&<small>{p.note}</small>}{p.host&&<a className="action" href={'https://'+p.host+'.vercel.app/'} target="_blank" rel="noreferrer">Canlı layihəni aç</a>}</div></section><Link className="next" to={'/projects/'+next.slug}><span className="label">Növbəti layihə</span><strong>{next.name}</strong></Link></>}
function About(){return <><div className="pageTitle"><p className="label">Fullstack Developer · Bakı</p><h1>Haqqımda<em>.</em></h1></div><section className="story"><h2>Nicat Əliyev</h2><div><p>Bakıda yaşayıram. Kompüter mühəndisliyi təhsilim var. React ilə istifadəçi interfeysləri, Node.js ilə API-lər hazırlayıram.</p><ul className="tags">{['React','Node.js','SQL','JavaScript','Redux Toolkit','CSS / SCSS','Figma','Git'].map(x=><li key={x}>{x}</li>)}</ul><dl><dt>2020–2024</dt><dd>AzTU · Kompüter mühəndisliyi, bakalavr</dd><dt>2024–2026</dt><dd>OYU · Kompüter mühəndisliyi, magistr təhsili</dd></dl></div></section></>}
function Contact(){return <><div className="pageTitle"><p className="label">Bakı, Azərbaycan</p><h1>Əlaqə<em>.</em></h1></div><div className="contactList">{[['E-poçt','nicateliyevv03@gmail.com','mailto:nicateliyevv03@gmail.com'],['LinkedIn','Nicat Əliyev','https://www.linkedin.com/in/nicatelyv/'],['WhatsApp','+994 70 500 20 45','https://wa.me/994705002045']].map(([name,title,url])=><a href={url} key={name}><span className="label">{name}</span><strong>{title}</strong></a>)}</div></>}
function Layout(){const {pathname,hash}=useLocation();const [light,setLight]=useState(()=>{try{return localStorage.getItem('portfolio-theme')!=='dark'}catch{return true}});
 useEffect(()=>{document.documentElement.dataset.theme=light?'light':'dark';try{localStorage.setItem('portfolio-theme',light?'light':'dark')}catch{}},[light]);
 useEffect(()=>{const title=projects.find(p=>pathname==='/projects/'+p.slug)?.name||({'/':'Fullstack Developer','/projects':'Layihələr','/about':'Haqqımda','/contact':'Əlaqə'}[pathname]||'Portfolio');document.title=title+' · Nicat Əliyev';window.scrollTo(0,0)},[pathname]);
 const legacy=pathname==='/'&&({'#work':'/projects','#about':'/about','#contact':'/contact'}[hash]);
 return <div className="wrap"><a href="#content" className="skip">Məzmuna keç</a><PortfolioHeader key={'header-'+pathname} light={light} toggleTheme={()=>setLight(!light)}/><main id="content" key={pathname}>{legacy?<Legacy path={legacy}/>:<Routes><Route path="/" element={<Home/>}/><Route path="/projects" element={<Gallery/>}/><Route path="/projects/:slug" element={<Detail/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Missing/>}/></Routes>}</main><footer><Link to="/">Nicat Əliyev</Link><span>Bakı, Azərbaycan</span><Link to="/contact" className="under">Əlaqə saxla</Link></footer></div>}
function Legacy({path}){return <Navigate to={path} replace/>}
export default function App(){return <BrowserRouter><Layout/></BrowserRouter>}
