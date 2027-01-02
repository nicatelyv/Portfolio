import React,{useRef,useState,useEffect} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {nav,projects,t,live} from './language';
import Art from './Art';

export function Tools(){
 const box=useRef(),[query,set]=useState('');
 const {pathname,search:queryString}=useLocation();
 useEffect(()=>{
  const dialog=box.current;
  dialog.close();
  function key(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(dialog.open)dialog.close();else dialog.showModal()}}
  const observer=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting)x.target.classList.add('seen')}));
  document.querySelectorAll('main h2,main .bio p,.timeline>div,.story').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
  let last;
  function move(e){
   if(e.pointerType!=='mouse'||!matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return;
   const a=e.target.closest('.action,.menuToggle,.theme');
   if(last&&last!==a)last.style.translate='';
   if(a){const r=a.getBoundingClientRect();a.style.translate=(e.clientX-r.left-r.width/2)*.13+'px '+(e.clientY-r.top-r.height/2)*.18+'px'}
   last=a;
  }
  window.addEventListener('keydown',key);
  window.addEventListener('pointermove',move);
  return ()=>{observer.disconnect();window.removeEventListener('keydown',key);window.removeEventListener('pointermove',move)}
 },[pathname,queryString]);
 const search=t('Axtar','Search','Поиск');
 const rows=[...nav,...projects.map(p=>['/projects/'+p.slug,p.name])].filter(([,name])=>name.toLowerCase().includes(query.trim().toLowerCase()));
 return <><button className="find" aria-label={search} onClick={()=>box.current.showModal()}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><kbd>{/Mac|iPhone|iPad/.test(navigator.platform)?'⌘':'Ctrl'}</kbd><kbd>K</kbd></button>
 <dialog ref={box} className="palette" aria-label={search} onClose={()=>set('')}>
 <button className="close" onClick={()=>box.current.close()}>Esc</button>
 <input autoFocus placeholder={search} aria-label={search} value={query} onChange={e=>set(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')box.current.querySelector('a')?.click()}}/>
 {rows.map(([url,name])=><Link key={url} to={url} onClick={()=>box.current.close()}>{name} ↗</Link>)}{!rows.length&&t('Tapılmadı','No results','Нет результатов')}</dialog></>
}
export function Preview({p}){
 const ref=useRef(),[active,set]=useState(false);
 const label=t('Önizləmə','Preview','Просмотр');
 if(p.desktop)return <a className="peek" href={p.image} target="_blank" rel="noreferrer">{label} ⤢</a>;
 return <><button className="peek" onClick={()=>{set(true);ref.current.showModal()}}>{label} ⤢</button>
 <dialog className="preview" ref={ref} onClose={()=>set(false)} aria-label={p.name}>
 <button className="close" onClick={()=>ref.current.close()}>✕</button><a className="under" href={p.demo||live(p)} target="_blank" rel="noreferrer">{p.demo?t('Canlı demonu aç','Open live demo','Открыть демо'):p.name} ↗</a>
 {p.previewImage?<a className="demoShot" href={p.previewImage} target="_blank" rel="noreferrer"><img src={p.previewImage} alt={p.name+" · Demo"}/></a>:active&&<iframe title={p.name} src={live(p)} sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer"/>}
 </dialog></>
}
export function Device({p}){
 if(p.slug==='glide')return <Art project={p}/>;
 if(p.desktop)return <img className="desktopArt" src={p.image} alt={p.name}/>;
 return <div className="devices"><div className="mac"><Art project={p}/></div><div className="phone"><Art project={p}/></div></div>
}
