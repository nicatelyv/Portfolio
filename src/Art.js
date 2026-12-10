import React from 'react';

export default function Art({project:p,priority=false}){
 if(p.image)return <img className="artImage" width={p.width} height={p.height} src={p.image} alt={p.name+' üçün təqdimat görünüşü'} loading={priority?'eager':'lazy'}/>;
 if(p.art==='cards')return <div className="art cards" aria-hidden="true"><i>Q<small>♣</small></i><i>A<small>♦</small></i><i>K<small>♠</small></i></div>;
 if(p.art==='desk')return <div className="art desk" aria-hidden="true"><div className="sheet"><b>iikoDesk</b><span>Menyu kataloqu</span>{['Məhsul','Kateqoriya','Qiymət'].map(x=><div key={x}>{x}<em>━━</em></div>)}</div></div>;
 return null;
}
