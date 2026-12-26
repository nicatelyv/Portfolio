import React, {useEffect, useRef, useState} from 'react';
import Art from './Art';
import './stage.css';

function Model({project,onFailure}) {
  const canvas=useRef(null);
  const [loaded,setLoaded]=useState(false);
  useEffect(()=>{
    let active=true;
    let dispose;
    const fail=()=>{if(active)onFailure(true);};
    import('./PortfolioScene').then(({mountScene})=>{
      if(active)dispose=mountScene(canvas.current,project,()=>setLoaded(true),fail);
    }).catch(fail);
    return ()=>{active=false;dispose?.();};
  },[project,onFailure]);
  return <>
    {!loaded && <Art project={project} priority/>}
    <canvas className={loaded?'model loaded':'model'} ref={canvas} role="img" aria-label={project.name+' üçün interaktiv 3D model'}/>
  </>;
}

export default function ProjectStage({project}) {
  const [flat,setFlat]=useState(false);
  const [failed,setFailed]=useState(false);
  return <div className={'projectStage stage-'+project.slug}>
    {flat || failed ? <Art project={project} priority/> : <Model key={project.slug} project={project} onFailure={setFailed}/>}
    {!failed && <div className="modeSwitch" role="group" aria-label="Görünüş">
      <button aria-pressed={!flat} onClick={()=>setFlat(false)}>3D</button>
      <button aria-pressed={flat} onClick={()=>setFlat(true)}>Şəkil</button>
    </div>}
  </div>;
}
