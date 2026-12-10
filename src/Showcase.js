import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {projects} from './projects';

const featured = ['iikosupport', 'dominobaku', 'space-tourism'].map(slug => projects.find(p => p.slug === slug));

export default function Showcase() {
  const [selected, select] = useState(0);
  const project = featured[selected];
  return <section className="showcase" aria-label="Seçilmiş layihələr">
    <div className="exhibit">
      <Link className="exhibitPicture" to={'/projects/'+project.slug} aria-label={project.name+' layihəsinə bax'}>
        <img key={project.slug} src={project.image} width={project.width} height={project.height} alt={project.name+' layihəsinin üz qabığı'}/>
      </Link>
      <div className="exhibitCaption" aria-live="polite">
        <p className="label">{project.type}</p>
        <h2>{project.name}</h2>
        <p>{project.description}</p>
        <Link className="readProject" to={'/projects/'+project.slug}>Layihəyə bax</Link>
      </div>
    </div>
    <div className="filmstrip" role="group" aria-label="Vitrində göstərilən layihəni seç">
      {featured.map((p,index)=><button type="button" key={p.slug} aria-pressed={index===selected} onClick={()=>select(index)}>
        <img src={p.image} width={p.width} height={p.height} alt=""/>
        <span>{p.name}</span>
      </button>)}
    </div>
  </section>;
}
