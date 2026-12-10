import cover from './img/iiko-cover.jpg';
import domino from './img/domino-preview.jpg';
import swiss from './img/mock1.png';
import electronics from './img/mock2.png';
import todo from './img/mock3.png';
import space from './img/mock4.png';
import notes from './img/mock5.png';
import portfolio from './img/mock6.png';
import gray from './img/mock7.png';
import tic from './img/mock8.png';

export const projects=[
 {slug:'iikosupport',url:'https://iikosupport.vercel.app/',stack:["React","Express","MongoDB","Socket.IO"],name:'iikoSupport',group:'Sistemlər',type:'Texniki dəstək platforması',image:cover,width:1672,height:941,description:'Restoranlardan gələn sorğuları, filialları və müştərilərlə yazışmaları bir yerdə idarə etmək üçün dəstək platforması.',features:['Restoran və filiallar','Dəstək sorğuları','Canlı yazışma'],note:'Sistemə giriş komanda üzvləri üçündür. Üz qabığı layihə üçün hazırlanmış illüstrasiyadır.'},
 {slug:'dominobaku',stack:["React"],name:'Domino Baku',group:'Oyunlar',type:'Çoxoyunçulu brauzer oyunu',image:domino,width:1200,height:630,description:'Klassik 101 və Telefon 365 dominonu brauzerə gətirən oyun. Dostlarını otağa dəvət et və ya kompüterlə oyna.',features:['Klassik 101','Telefon 365','Oyun otaqları'],host:'dominobaku'},
 {slug:'durak',name:'Durak',group:'Oyunlar',type:'Kart oyunu',art:'cards',description:'Durak kart oyununun brauzer versiyası. Oyunu birbaşa Vercel üzərindən aça bilərsən.',host:'durak-game-nijat'},
 {slug:'iikodesk',stack:["React","Express","PostgreSQL"],name:'iikoDesk',group:'Sistemlər',type:'Restoran əməliyyatları',art:'desk',description:'Restoran əməkdaşları üçün iş masası. Menyu kataloqları, qaimələr və iiko serverləri ilə bağlı əməliyyatlar eyni paneldə toplanır.',features:['Menyu idxalı','Qaimələr','iiko serverləri'],url:'https://iikodesk.onrender.com/'},
 {slug:'space-tourism',stack:["React"],name:'Space Tourism',group:'Veb-saytlar',type:'İnteraktiv səyahət saytı',image:space,width:1920,height:1080,description:'Kosmik turizm mövzusunda React saytı. Səyahət istiqamətləri, heyət və uçuş texnologiyaları üçün ayrı bölmələr hazırlamışam.',host:'spacetourism-nijat'},
 {slug:'swiss-delight',name:'Swiss Delight',group:'Veb-saytlar',type:'Şirniyyat vitrini',image:swiss,width:1902,height:1080,description:'Şokolad və tort mağazası üçün fotoqrafiya və məhsul təqdimatı üzərində qurulmuş veb-vitrin.',host:'swissdelight'},
 {slug:'electronics-store',name:'Electronics Store',group:'Veb-saytlar',type:'Elektronika mağazası',image:electronics,width:1920,height:1080,description:'Elektronika məhsullarını araşdırmaq üçün onlayn mağaza vitrini.',host:'electronicsstore'},
 {slug:'idea-pad',stack:["React","Redux"],name:'Idea Pad',group:'Tətbiqlər',type:'Qeyd dəftəri',image:notes,width:1920,height:1080,description:'Fikirləri və gündəlik qeydləri toplamaq üçün React və Redux ilə yazılmış tətbiq.',host:'ideapad'},
 {slug:'to-do',stack:["React"],name:'To Do',group:'Tətbiqlər',type:'Tapşırıq siyahısı',image:todo,width:1280,height:720,description:'Gündəlik tapşırıqları siyahıda saxlamaq üçün React tətbiqi.',host:'todo-nijat'},
 {slug:'grayscale',name:'Grayscale',group:'Veb-saytlar',type:'Veb-dizayn şablonu',image:gray,width:1899,height:1080,description:'Monoxrom rəng palitrası üzərində qurulmuş təqdimat saytı.',host:'grayscale-nicatelyv'},
 {slug:'tic-tac-toe',name:'Tic Tac Toe',group:'Oyunlar',type:'Məntiq oyunu',image:tic,width:1920,height:1071,description:'Üç işarəni bir sıraya düzmək üçün klassik X və O brauzer oyunu.',host:'tic-tac-toe-nicatelyv'},
 {slug:'portfolio-i',name:'Portfolio I',group:'Veb-saytlar',type:'Şəxsi portfolio',image:portfolio,width:1920,height:1080,description:'Şəxsi portfoliomun əvvəlki versiyası.',host:'nijataliyev'},
 {slug:'social-network',stack:["MySQL"],name:'Social Network',group:'Tətbiqlər',type:'Sosial şəbəkə',art:'network',description:'Müştəri tətbiqi, API və MySQL verilənlər bazasından ibarət sosial şəbəkə layihəsi.'},
 {slug:'binary-store',stack:["Redux Toolkit"],name:'BinarySchool Store',group:'Tətbiqlər',type:'Tədris layihəsi',art:'store',description:'BinarySchool üçün Redux Toolkit istifadə edərək hazırladığım elektron ticarət tapşırığı.'},
 {slug:'user-management',name:'User Management',group:'Sistemlər',type:'Tədris layihəsi',art:'users',description:'BinarySchool tapşırığı çərçivəsində hazırladığım istifadəçi idarəetmə sistemi.'}
];
