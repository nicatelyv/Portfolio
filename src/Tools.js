import {createPortal} from 'react-dom';
import React,{useRef,useState,useEffect} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {nav,projects,t,live} from './language';
import Art from './Art';

export function Tools(){
 const box=useRef(),cursor=useRef(),[query,set]=useState('');
 const {pathname,search:queryString}=useLocation();
 useEffect(()=>{
  const dialog=box.current;
  dialog.close();
  function key(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(dialog.open)dialog.close();else dialog.showModal()}}
  const observer=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting)x.target.classList.add('seen')}));
  document.querySelectorAll('main h2,main .bio p,.timeline>div,.story,main .activity').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
  let last;
  function move(e){
   if(e.pointerType!=='mouse'||!matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return;
   const link=e.target.closest('a,button,select');
   cursor.current.style.visibility='visible';cursor.current.style.transform='translate('+e.clientX+'px,'+e.clientY+'px) translate(-50%,-50%) scale('+(link?2:1)+')';
   const a=e.target.closest('.action,.menuToggle,.theme');
   if(last&&last!==a)last.style.translate='';
   if(a){const r=a.getBoundingClientRect();a.style.translate=(e.clientX-r.left-r.width/2)*.13+'px '+(e.clientY-r.top-r.height/2)*.18+'px'}
   last=a;
  }
  function hide(){cursor.current.style.visibility='hidden'}
  document.addEventListener('pointerleave',hide);window.addEventListener('blur',hide);window.addEventListener('keydown',key);
  window.addEventListener('pointermove',move);
  return ()=>{observer.disconnect();document.removeEventListener('pointerleave',hide);window.removeEventListener('blur',hide);window.removeEventListener('keydown',key);window.removeEventListener('pointermove',move)}
 },[pathname,queryString]);
 const search=t('Axtar','Search','Поиск');
 const rows=[...nav,...projects.map(p=>['/projects/'+p.slug,p.name])].filter(([,name])=>name.toLowerCase().includes(query.trim().toLowerCase()));
 return <>{createPortal(<div className="cursorBounds" aria-hidden="true"><i ref={cursor} className="cursor"/></div>,document.body)}<button className="find" aria-label={search} onClick={()=>box.current.showModal()}>⌕ <small>Ctrl K</small></button>
 <dialog ref={box} className="palette" aria-label={search} onClose={()=>set('')}>
 <button className="close" onClick={()=>box.current.close()}>Esc</button>
 <input autoFocus placeholder={search} aria-label={search} value={query} onChange={e=>set(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')box.current.querySelector('a')?.click()}}/>
 {rows.map(([url,name])=><Link key={url} to={url} onClick={()=>box.current.close()}>{name} ↗</Link>)}{!rows.length&&t('Tapılmadı','No results','Нет результатов')}</dialog></>
}
export function Preview({p}){
 const ref=useRef(),[active,set]=useState(false);
 const label=t('Önizləmə','Preview','Просмотр');
 return <><button className="peek" onClick={()=>{set(true);ref.current.showModal()}}>{label} ⤢</button>
 <dialog className="preview" ref={ref} onClose={()=>set(false)} aria-label={p.name}>
 <button className="close" onClick={()=>ref.current.close()}>✕</button><a className="under" href={live(p)} target="_blank" rel="noreferrer">{p.name} ↗</a>
 {active&&<iframe title={p.name} src={live(p)} sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer"/>}
 </dialog></>
}
export function Device({p}){
 return <div className="devices"><div className="mac"><Art project={p}/></div><div className="phone"><Art project={p}/></div></div>
}
export function Form(){
 const [status,set]=useState('');
 async function send(e){
  e.preventDefault();const form=e.currentTarget;
  set('...');
  try{
   const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
   if(r.status===429)return set(t('90 saniyə sonra yenidən cəhd et.','Retry in 90 seconds.','Повторите через 90 секунд.'));
   if(r.status!==201)throw Error();
   form.reset();set(t('Mesajın çatdı. Təşəkkürlər!','Message received. Thank you!','Сообщение получено. Спасибо!'));
  }catch{set(t('Göndərilmədi. E-poçtla əlaqə saxla.','Could not send. Please use email.','Ошибка отправки. Напишите на почту.'))}
 }
 return <form onSubmit={send}><label>{t('Adın','Name','Имя')}<input name="name" required maxLength="100"/></label>
 <label>Email<input required type="email" name="email" maxLength="254"/></label><input name="website" hidden/>
 <label>{t('Mesajın','Message','Сообщение')}<textarea name="message" rows="4" required maxLength="3000"/></label>
 <button disabled={status==='...'} className="action">{t('Göndər','Send','Отправить')} ↗</button> <span role="status">{status}</span></form>
}