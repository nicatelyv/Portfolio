import {t} from './language';
import React from 'react';

export default function Art({project:p,priority=false}){
 if(p.slug==='glide')return <div className="glideCover"><img alt="Glide" src={p.image}/></div>;
 if(p.image)return <img className="artImage" width={p.width} height={p.height} src={p.image} alt={p.name} loading={priority?'eager':'lazy'}/>;
 if(p.art==='cards')return <div className="art cards" aria-hidden="true"><i>Q<small>♣</small></i><i>A<small>♦</small></i><i>K<small>♠</small></i></div>;
 if(p.art==='desk')return <div className="art desk" aria-hidden="true"><div className="sheet"><b>Menu Desk</b><span>{t('Menyu kataloqu','Menu','Меню')}</span>{t(['Məhsul','Kateqoriya','Qiymət'],['Item','Category','Price'],['Продукт','Категория','Цена']).map(x=><div key={x}>{x}<em>━━</em></div>)}</div></div>;
 return null;
}
