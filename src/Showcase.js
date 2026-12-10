import React, {useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {projects} from './projects';
import Art from './Art';

export const featuredSlugs = ['iikosupport','iikodesk','dominobaku','durak','electronics-store'];
const slides = featuredSlugs.map(slug => projects.find(project => project.slug === slug));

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
  return <section className="showcase" aria-label="Seçilmiş layihələr" onKeyDown={event=>{
    if (event.key==='ArrowLeft' || event.key==='ArrowRight') {
      event.preventDefault();
      step(event.key==='ArrowLeft' ? -1 : 1);
    }
  }}>
    <div className="exhibit">
      <div className="exhibitPicture" onTouchStart={e=>{start.current=e.touches[0]}} onTouchEnd={finishSwipe} onTouchCancel={()=>{start.current=null}}>
        <Art key={project.slug} project={project} priority/>
      </div>
      <div className="exhibitCaption">
        <div aria-live="polite" aria-atomic="true">
          <p className="label">{project.type}</p>
          <h2>{project.name}</h2>
          <p>{project.description}</p>
        </div>
        <Link className="readProject" to={'/projects/'+project.slug}>Layihəyə bax</Link>
        <div className="slideControls">
          <button type="button" onClick={()=>step(-1)} aria-label="Əvvəlki slayd">‹</button>
          <span>{index+1} / {slides.length}</span>
          <button type="button" onClick={()=>step(1)} aria-label="Növbəti slayd">›</button>
        </div>
      </div>
    </div>
    <div className="filmstrip" role="group" aria-label="Layihəni seç">
      {slides.map((p,i)=><button type="button" key={p.slug} aria-pressed={i===index} onClick={()=>setIndex(i)}>{p.name}</button>)}
    </div>
  </section>;
}
