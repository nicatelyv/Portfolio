import herera from './img/herera.png';
import nerd from './img/nerd.png';
import cover from './img/iiko-cover.jpg';
import domino from './img/domino-preview.jpg';
import swiss from './img/mock1.png';
import electronics from './img/mock2.png';
import todo from './img/mock3.png';
import space from './img/mock4.png';
import notes from './img/mock5.png';
import gray from './img/mock7.png';
import tic from './img/mock8.png';

export const projects = [
  {
    slug: 'iikosupport',
    name: 'iikoSupport',
    type: 'Restoranlar üçün dəstək platforması',
    group: 'Sistemlər',
    url: 'https://iikosupport.vercel.app/',
    image: cover, width: 1672, height: 941,
    description: 'Restoran əməkdaşları texniki dəstək sorğusu yaradır və gedişini izləyirlər. Dəstək komandası müraciətləri filial üzrə bölüşdürür, məsul əməkdaş təyin edir və sorğuları cavablandırır.',
    sections: [
      {
        title: 'Əsas funksiyalar',
        items: [
          ['Sorğular', 'Əməkdaş müraciətin statusunu və ona kimin baxdığını izləyə bilir. Dəstək komandası sorğunu başqa əməkdaşa ötürə bilər.'],
          ['Restoranlar və filiallar', 'İstifadəçinin rolu və aid olduğu filial onun hansı sorğuları görə və hansı əməliyyatları apara biləcəyini müəyyən edir.'],
          ['Canlı yazışma', 'Tərəflər sorğunun daxilində real vaxtda yazışırlar. Bildirişlər və oxunmamış mesaj göstəriciləri yeni cavabları görməyə kömək edir.'],
          ['İdarəetmə', 'İnzibatçılar istifadəçi hesablarını idarə edir və əməliyyat jurnalında dəyişikliklərin tarixçəsinə baxırlar.'],
          ['Analitika və hesabatlar', 'Komanda müraciətləri axtarış və filtrlərlə seçə, göstəriciləri təhlil edə və hesabatları Excel formatında ixrac edə bilir.'],
          ['İnterfeys', 'Platforma Azərbaycan, ingilis və rus dillərində işləyir. Mobil görünüşü və tünd rejimi dəstəkləyir.']
        ]
      },
      {
        title: 'Texnologiyalar',
        items: [
          ['İstifadəçi interfeysi', 'React, Vite, React Router, SCSS'],
          ['Server və API', 'Node.js, Express.js, REST API'],
          ['Verilənlər bazası', 'MongoDB Atlas, Mongoose'],
          ['Real vaxt əlaqəsi', 'Socket.IO'],
          ['Giriş və təhlükəsizlik', 'JWT, rol əsaslı səlahiyyətlər və Google ilə giriş'],
          ['Dil və hesabatlar', 'Dil seçimləri üçün i18next, Excel ixracı üçün ExcelJS']
        ]
      }
    ],
    note: 'Daxili panelə giriş üçün hesab tələb olunur. Üz qabığı layihə üçün hazırlanmış illüstrasiyadır.'
  },
  {
    slug: 'herera', name: 'HerEra Collections', group: 'Veb-saytlar',
    type: 'Geyim və aksesuar mağazası',
    image: herera, width: 1440, height: 810, url: 'https://hererabaku.pages.dev/',
    description: 'Geyim, çanta və aksesuarlar üçün onlayn mağaza. Alıcılar kataloqda məhsul və kateqoriya üzrə axtarış edə, bəyəndiklərini yadda saxlaya və sifarişlərinə baxa bilirlər.',
    features: ['Məhsul kataloqu', 'Axtarış', 'Seçilmişlər', 'Səbət', 'Sifarişlər'],
    stack: ['Next.js', 'React', 'Cloudflare Pages']
  },
 {slug:'iikodesk',stack:["React","Express","PostgreSQL"],name:'iikoDesk',group:'Sistemlər',type:'Restoran əməliyyatları',art:'desk',description:'Restoran əməkdaşları üçün iş masası. Menyu kataloqları, qaimələr və iiko serverləri ilə bağlı əməliyyatlar eyni paneldə toplanır.',features:['Menyu idxalı','Qaimələr','iiko serverləri'],url:'https://iikodesk.onrender.com/'},
 {slug:'dominobaku',stack:["React"],name:'Domino Baku',group:'Oyunlar',type:'Çoxoyunçulu brauzer oyunu',image:domino,width:1200,height:630,description:'Klassik 101 və Telefon 365 dominonu brauzerə gətirən oyun. Dostlarını otağa dəvət et və ya kompüterlə oyna.',features:['Klassik 101','Telefon 365','Oyun otaqları'],host:'dominobaku'},
  {
    slug: 'nerd', name: 'Nərd Bakı', group: 'Oyunlar', type: 'Azərbaycan uzun nərdi',
    image: nerd, width: 1440, height: 810, host: 'nerdbaku',
    description: 'Kompüterlə məşq et və ya dostunu iki nəfərlik onlayn otağa dəvət et. Masada hər iki yer tutulanda dəvət linki oyunu canlı izləməyə imkan verir.',
    features: ['Kompüterlə oyun', 'İki nəfərlik otaq', 'Canlı tamaşa', 'Oyuna qayıdış'],
    stack: ['React', 'Node.js', 'Vercel Blob']
  },
 {slug:'durak',name:'Durak',group:'Oyunlar',type:'Kart oyunu',art:'cards',description:'Durak kart oyununun brauzer versiyası. Oyunu birbaşa Vercel üzərindən aça bilərsən.',host:'durak-game-nijat'},
 {slug:'electronics-store',name:'Electronics Store',group:'Veb-saytlar',type:'Elektronika mağazası',image:electronics,width:1920,height:1080,description:'Elektronika məhsullarını araşdırmaq üçün onlayn mağaza vitrini.',host:'electronicsstore'},
 {slug:'swiss-delight',name:'Swiss Delight',group:'Veb-saytlar',type:'Şirniyyat vitrini',image:swiss,width:1902,height:1080,description:'Şokolad və tort mağazası üçün fotoqrafiya və məhsul təqdimatı üzərində qurulmuş veb-vitrin.',host:'swissdelight'},
 {slug:'tic-tac-toe',name:'Tic Tac Toe',group:'Oyunlar',type:'Məntiq oyunu',image:tic,width:1920,height:1071,description:'Üç işarəni bir sıraya düzmək üçün klassik X və O brauzer oyunu.',host:'tic-tac-toe-nicatelyv'},
 {slug:'idea-pad',stack:["React","Redux"],name:'Idea Pad',group:'Tətbiqlər',type:'Qeyd dəftəri',image:notes,width:1920,height:1080,description:'Fikirləri və gündəlik qeydləri toplamaq üçün React və Redux ilə yazılmış tətbiq.',host:'ideapad'},
 {slug:'to-do',stack:["React"],name:'To Do',group:'Tətbiqlər',type:'Tapşırıq siyahısı',image:todo,width:1280,height:720,description:'Gündəlik tapşırıqları siyahıda saxlamaq üçün React tətbiqi.',host:'todo-nijat'},
 {slug:'grayscale',name:'Grayscale',group:'Veb-saytlar',type:'Veb-dizayn şablonu',image:gray,width:1899,height:1080,description:'Monoxrom rəng palitrası üzərində qurulmuş təqdimat saytı.',host:'grayscale-nicatelyv'},
 {slug:'space-tourism',stack:["React"],name:'Space Tourism',group:'Veb-saytlar',type:'İnteraktiv səyahət saytı',image:space,width:1920,height:1080,description:'Kosmik turizm mövzusunda React saytı. Səyahət istiqamətləri, heyət və uçuş texnologiyaları üçün ayrı bölmələr hazırlamışam.',host:'spacetourism-nijat'},
];
