import React, {useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {featured as slides,t} from './language';
import ProjectStage from './ProjectStage';


export const featuredSlugs = slides.map(project => project.slug);

export default function Showcase() {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const project = slides[index];
  function step(direction) {
    setIndex(current => (current + direction + slides.length) % slides.length);
  }
  function finishSwipe(event) {
    if (!start.current) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - start.current.clientX;
    const dy = point.clientY - start.current.clientY;
    start.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  }
  return <section className="showcase" aria-label={t('Seçilmiş layihələr','Selected work','Избранное')} onKeyDown={event=>{
    if (event.key==='ArrowLeft' || event.key==='ArrowRight') {
      event.preventDefault();
      step(event.key==='ArrowLeft' ? -1 : 1);
    }
  }}>
    <div className="exhibit">
      <div className="exhibitPicture" onTouchStart={e=>{start.current=e.touches[0]}} onTouchEnd={finishSwipe} onTouchCancel={()=>{start.current=null}}>
        <ProjectStage project={project}/>
      </div>
      <div className="exhibitCaption" key={project.slug}>
        <div aria-live="polite" aria-atomic="true">
          <p className="label">{project.type} · {project.year}</p>
          <h2>{project.name}</h2>
          <p>{project.description}</p>
        </div>
        <Link className="readProject" to={'/projects/'+project.slug}>{t('Layihəyə bax','View project','О проекте')} ↗</Link>
        <div className="slideControls">
          <button type="button" onClick={()=>step(-1)} aria-label={t('Əvvəlki','Previous','Назад')}>‹</button>
          <span>{index+1} / {slides.length}</span>
          <button type="button" onClick={()=>step(1)} aria-label={t('Növbəti','Next','Далее')}>›</button>
        </div>
      </div>
    </div>
    <div className="filmstrip" role="group" aria-label={t('Layihəni seç','Choose project','Выбор проекта')}>
      {slides.map((p,i)=><button type="button" key={p.slug} aria-pressed={i===index} onClick={()=>setIndex(i)}>{p.slug==='herera'?'HerEra':p.name}</button>)}
    </div>
  </section>;
}
