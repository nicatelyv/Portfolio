import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import portrait from './img/portrait.jpg';
import './profile.css';

const localTime = new Intl.DateTimeFormat('az-AZ', {
  timeZone: 'Asia/Baku', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});

function BakuTime() {
  const [time, setTime] = useState(() => localTime.format(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setTime(localTime.format(new Date())), 10000);
    return () => clearInterval(timer);
  }, []);
  return <span className="localTime">Bakı, AZ · {time}</span>;
}

const specialties = [
  ['İnterfeys', 'Mobil ekranda məhsul seçimini və böyük ekranda idarəetmə panelini ayrı-ayrılıqda layihələndirirəm.', 'React, Next.js, TypeScript, Redux Toolkit, Tailwind CSS, SCSS'],
  ['Server və məlumatlar', 'Sifarişlərin stokla uyğunlaşması, istifadəçi rolları və məlumatların saxlanması üçün API-lər qururam.', 'Node.js, Express, NestJS, PostgreSQL, MongoDB, Prisma'],
  ['Real vaxt əlaqəsi', 'Dəstək sorğularında yeni cavabların dərhal görünməsi və oyunçuların eyni masaya qayıda bilməsi üzərində işləyirəm.', 'Socket.IO, Supabase, Vercel Blob'],
  ['Dizayn və yayım', 'İnterfeysin ilkin görünüşündən brauzer sınaqlarına və saytın yayımlanmasına qədər bütün mərhələlərdə işləyirəm.', 'Figma, Git, Docker, Cloudflare Pages, Vercel, Render']
];

export function Introduction() {
  return <section className="profileHero">
    <div className="profileCopy">
      <p className="label introLabel"><span/>Fullstack Developer</p>
      <h1>Nicat<br/><em>Əliyev.</em></h1>
      <p className="personalBio">Bakıda yaşayan Fullstack Developerəm. Gündəlik işləri asanlaşdıran veb məhsullar qururam: dəstək komandaları üçün idarəetmə alətləri, restoranlar üçün sifariş həlləri və brauzerdə oynanan oyunlar.</p>
      <div className="profileActions">
        <Link className="action" to="/contact">Əlaqə saxla</Link>
        <Link className="under" to="/about">Haqqımda</Link>
      </div>
    </div>
    <figure className="profilePhoto">
      <img src={portrait} alt="Nicat Əliyev"/>
    </figure>
    <div className="profileBar">
      <BakuTime/>
      <a href="https://github.com/nicatelyv" target="_blank" rel="noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/nicatelyv/" target="_blank" rel="noreferrer">LinkedIn</a>
    </div>
  </section>;
}

export function Skills() {
  return <section className="expertise">
    <h2>İşlədiyim <em>sahələr.</em></h2>
    <div>{specialties.map(([title,copy,tools])=>
      <details key={title}>
        <summary>{title}</summary>
        <p>{copy}</p>
        <p className="toolset">{tools}</p>
      </details>
    )}</div>
  </section>;
}

export function Biography() {
  return <>
    <div className="pageTitle"><p className="label">Nicat Əliyev · Bakı</p><h1>Haqqımda<em>.</em></h1></div>
    <section className="story">
      <h2>Fullstack Developer</h2>
      <div>
        <p>Mən Nicat Əliyevəm, Bakıda yaşayan Fullstack Developer. İstifadəçinin işini asanlaşdıran veb məhsullar hazırlayıram. Layihənin əvvəlində ehtiyacı və istifadə ssenarisini aydınlaşdırıram, sonra interfeysdən API və verilənlər bazasına qədər bütöv həlli qururam.</p>
        <p>iikoSupport layihəsində restoran əməkdaşlarının müraciət, filial və real vaxt yazışmalarını bir yerdə idarə edə bilməsi üçün platforma hazırladım. iikoDesk-də menyu və sifariş axını, Arcgear və HerEra layihələrində isə məhsul təqdimatı və onlayn alış təcrübəsi üzərində işlədim. Domino, Nerd və Durak kimi oyunlarda brauzer daxilində rahat və sürətli qarşılıqlı əlaqə qurdum.</p>
        <p>React və Node.js ekosistemində interfeys, server məntiqi və verilənlər bazası ilə işləyirəm. Hər hissənin məhsulun bütöv təcrübəsinə necə təsir etdiyini nəzərə alıram. Mənim üçün nəticə həm istifadəsi rahat, həm də gündəlik işdə etibar edilə bilən məhsuldur.</p>
        <p className="personalNote">Yeni texnologiyaları sınamaq, şəhərdə gəzmək və oyun oynamaq boş vaxtımın sevdiyim hissələridir.</p>
      </div>
    </section>
    <Skills/>
    <section className="story">
      <h2>Təhsil</h2>
      <dl><dt>2024–2026</dt><dd>OYU · Kompüter mühəndisliyi, magistr təhsili</dd><dt>2020–2024</dt><dd>AzTU · Kompüter mühəndisliyi, bakalavr</dd></dl>
    </section>
  </>;
}
