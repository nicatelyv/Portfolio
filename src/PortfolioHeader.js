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
    <select aria-label="Language" value={language} onChange={e=>{localStorage.setItem('language',e.target.value);window.location.reload()}}>{['az','en','ru'].map(l=><option value={l} key={l}>{l.toUpperCase()}</option>)}</select>
    <button className="theme" aria-label={light?t('Tünd','Dark','Тёмная'):t('Açıq','Light','Светлая')} onClick={toggleTheme}>◐</button>
  </header>;
}
