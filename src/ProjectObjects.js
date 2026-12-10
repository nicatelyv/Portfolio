import React from 'react';
const captions={network:'Sosial şəbəkə',store:'Mağaza',users:'İstifadəçilər'};
export default function ProjectObjects({kind}){
 return <div className={'objectStage '+kind} aria-hidden="true"><div className="objectRear"/><div className="objectFace"><b>{captions[kind]}</b>
 {kind==='store'?<div className="shopObjects">{['▰','◒','▧'].map((shape,i)=><span key={i}>{shape}</span>)}</div>:<div className="objectRows">{[0,1,2].map(i=><div key={i}><i/><span/><small/></div>)}</div>}
 </div></div>
}
