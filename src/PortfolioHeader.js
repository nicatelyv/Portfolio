import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import {nav as sections,language,t} from './language';
import {Tools} from './Tools';

export default function PortfolioHeader({ light, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 721px)');
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current.focus();
      }
    }
    function outside(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function close() { setOpen(false); }
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    desktop.addEventListener('change', close);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      desktop.removeEventListener('change', close);
    };
  }, [open]);
  return <header ref={header} className="siteHeader" onBlur={e => {
    if (e.relatedTarget && !header.current.contains(e.relatedTarget)) setOpen(false);
  }}>
    <Link className="brand identity" to="/" aria-label="Nijat Aliyev" onClick={() => setOpen(false)}>
      <svg aria-hidden="true" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="currentColor"/><path d="M7 28 16 10h6l-9 18zm11 0 8-16 7 16h-6l-1.6-4.6L23 28z" fill="var(--bg)"/></svg>
      <span className="wordmark">Nijat Aliyev</span>
    </Link>
    <button className="menuToggle" type="button" ref={trigger} aria-label={open?t('Bağla','Close','Закрыть'):t('Menyu','Menu','Меню')} aria-controls="siteNav" aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/></button>
    <nav id="siteNav" aria-label={t('Menyu','Menu','Меню')} data-open={open}>
      {sections.map(([url,title]) => <NavLink key={url} end={url==='/'} to={url} onClick={() => setOpen(false)}>{title}</NavLink>)}
    </nav>
    <Tools/>
    <Languages/>
    <button className="theme" aria-label={light?t('Tünd','Dark','Тёмная'):t('Açıq','Light','Светлая')} onClick={toggleTheme}>◐</button>
  </header>;
}

function Languages(){
 const root=useRef(null);
 const [open,set]=useState(false);
 useEffect(()=>{
  if(!open)return;
  function close(e){if(!root.current.contains(e.target))set(false)}
  document.addEventListener('pointerdown',close);
  return ()=>document.removeEventListener('pointerdown',close);
 },[open]);
 return <div ref={root} className="languages" onBlur={e=>{if(e.relatedTarget&&!root.current.contains(e.relatedTarget))set(false)}} onKeyDown={e=>{if(e.key==='Escape'){set(false);root.current.firstChild.focus()}}}>
 <button aria-expanded={open} aria-label={t('Dil seç','Language','Язык')} onClick={()=>set(!open)}>{language.toUpperCase()}<svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" stroke="currentColor" fill="none" strokeWidth="1.5"/></svg></button>
 {open&&<div>{[['az','Azərbaycan dili'],['en','English'],['ru','Русский']].map(([id,name])=><button key={id} lang={id} aria-pressed={language===id} onClick={()=>{set(false);if(language!==id){localStorage.setItem('language',id);window.location.reload()}}}>{name}{language===id?' ✓':''}</button>)}</div>}
 </div>
}
