import arcgear from './img/arcgear.png';
import herera from './img/herera.png';
import nerd from './img/nerd.png';
import cover from './img/iiko-cover.jpg';
import domino from './img/domino-preview.jpg';
import swiss from './img/swissdelight.jpg';
import electronics from './img/electronicsstore.jpg';
import todo from './img/todo-nijat.jpg';
import notes from './img/ideapad.jpg';
import tic from './img/tictactoe-nijat.jpg';

const storeTools = {
  title: 'Texnologiyalar və alətlər',
  items: [
    ['İnterfeys', 'Next.js 15 və React 19 ilə mağaza və idarəetmə paneli hazırladım. TypeScript məhsul, stok və sifariş məlumatlarının strukturunu yoxlayır.'],
    ['Dizayn', 'Tailwind CSS və xüsusi CSS üslubları ilə mobil və geniş ekran görünüşlərini qurdum. İnterfeysdə Lucide ikonlarından istifadə etdim.'],
    ['Server və məlumatlar', 'Canlı mağazada API sorğularını Supabase Edge Functions emal edir. PostgreSQL kataloq, məhsul variantları və sifarişlər arasındakı əlaqələri saxlayır.'],
    ['Məhsul şəkilləri', 'Brauzer fotoların ölçüsünü yükləməzdən əvvəl azaldır. Şəkillər Supabase Storage-da saxlanılır.'],
    ['İnkişaf və yayım', 'Yerli mühitdə NestJS, Prisma və Docker ilə işlədim. pnpm və Turborepo tətbiqlərin və ortaq paketlərin yığılmasını idarə edir. Veb-sayt Cloudflare Pages-də yayımlanır.']
  ]
};

export const projects = [
  {
    slug: 'support-crm', previewImage:'/support-demo.jpg', demo:'https://iikosupport.vercel.app/demo/',
    name: 'Support CRM',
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
    slug:'glide',name:'Glide',desktop:true,group:'Tətbiqlər',type:'Windows üçün Dynamic Island',
    image:'/glide.png',width:534,height:408,installer:'https://glide-nicatelyv.pages.dev/Glide-Setup.exe',
    stack:['C#','.NET','WPF','Inno Setup'],
    description:'Glide ekranın yuxarı kənarında yerləşən interaktiv paneldir. İşlədiyin pəncərədən ayrılmadan musiqini idarə edə, fokus taymerini başlada və QuickSpace ilə iş mühitləri arasında keçid edə bilərsən.',
    features:['Media idarəetməsi','QuickSpace','Fokus taymeri','Avtomatlaşdırma','Avtomatik yeniləmələr']
  },
  {
    slug:'remote-desk',installer:'/downloads/remote-desk',name:'Remote Desk',desktop:true,group:'Sistemlər',type:'Windows üçün uzaqdan idarəetmə',
    image:'/remote.svg',width:1200,height:675,stack:['C#','.NET','Windows 10 / 11'],
    description:'Texniki dəstək əməkdaşı icazəli Windows kompüterinə qoşula, ekranı görə və siçanla klaviaturanı uzaqdan idarə edə bilir.',
    features:['Cihaz nömrəsi ilə qoşulma','Parolla giriş','Paralel sessiyalar'],
    note:'Şəkil tətbiqin iş prinsipini göstərən illüstrasiyadır.'
  },
  {
    slug: 'arcgear', name: 'Arc Gear', group: 'Veb-saytlar',
    type: 'Kompüter və oyun aksesuarları',
    image: arcgear, width: 1440, height: 810, url: 'https://arcgear.pages.dev/',
    description: 'İş və oyun üçün klaviatura, siçan, qulaqlıq və digər aksesuarların satıldığı onlayn mağaza. Alıcı modelə, qiymətə və stok vəziyyətinə görə uyğun məhsulu tapa bilir.',
    sections: [
      {
        title: 'Mağaza necə işləyir',
        items: [
          ['Məhsul seçimi', 'Kataloqda kateqoriyaya uyğun filtrlər görünür. Alıcı bir neçə şərt seçəndə sistem onların hamısına uyğun gələn konkret məhsul variantını axtarır.'],
          ['Model və stok', 'Eyni aksesuarın fərqli rəng və modelləri üçün ayrıca foto, qiymət və stok təyin etmək olur. Məsələn, seçilən rəng stokda bitibsə, başqa rəngin mövcudluğu həmin variantı satışda göstərmir.'],
          ['Səbət və sifariş', 'Alıcı məhsulu seçilmişlərə əlavə edə və ya səbətə ata bilir. Sifariş zamanı server yekun məbləği hesablayır və məhsulu stokdan ayırır. Ləğv edilən sifarişin sayı stoka qaytarılır.'],
          ['İdarəetmə paneli', 'Mağaza sahibi məhsul variantlarını, kateqoriyaları və qalıqları yeniləyir. Sifariş tarixçəsində statusun nə vaxt və kim tərəfindən dəyişdirildiyini görə bilir.'],
          ['İnterfeys', 'Tünd fonda yaşıl vurğular kataloqa və əsas düymələrə diqqət çəkir. Saytda açıq rejim və Azərbaycan, ingilis, rus dilləri arasında seçim var.']
        ]
      },
      storeTools
    ]
  },
  {
    slug: 'herera', name: 'HerEra Collections', group: 'Veb-saytlar',
    type: 'Geyim və aksesuar mağazası',
    image: herera, width: 1440, height: 810, url: 'https://hererabaku.pages.dev/',
    description: 'Geyim, çanta və aksesuar kolleksiyalarını bir araya gətirən onlayn mağaza. Alıcı rəng və ölçü seçə, uyğun variantın fotolarına baxa və sifarişini izləyə bilir.',
    sections: [
      {
        title: 'Kolleksiyadan sifarişə',
        items: [
          ['Vitrin və kataloq', 'Ana səhifədə iri məhsul fotoları kolleksiyaları təqdim edir. Alıcı axtarışdan və ya kateqoriya menyusundan istifadə edərək istədiyi məhsula keçir.'],
          ['Rəng və ölçü', 'Hər variantın öz fotoqalereyası, qiyməti və stok məlumatı var. Ölçü və rəng birlikdə seçiləndə kataloq həmin kombinasiyaya uyğun nəticələri göstərir.'],
          ['Seçilmişlər və səbət', 'Bəyənilən məhsulları sonradan baxmaq üçün saxlamaq olur. Alıcı seçdiyi variantı səbətə əlavə edir və çatdırılma zamanı ödənişlə sifariş verir.'],
          ['Sifariş tarixçəsi', 'Alıcı şəxsi hesabında sifarişlərinin vəziyyətini izləyir. Mağaza sahibi ayrıca paneldən məhsul fotolarını, qiymətləri, stokları və sifariş statuslarını idarə edir.'],
          ['Dil və görünüş', 'Kataloq Azərbaycan, ingilis və rus dillərini dəstəkləyir. Telefonda və kompüterdə açıq və tünd görünüş arasında keçid etmək olur.']
        ]
      },
      storeTools
    ]
  },
 {slug:'menu-desk',stack:["React","Express","PostgreSQL"],name:'Menu Desk',group:'Sistemlər',type:'Restoran əməliyyatları',art:'desk',description:'Restoran əməkdaşları üçün iş masası. Menyu kataloqları, qaimələr və serverlər ilə bağlı əməliyyatlar eyni paneldə toplanır.',features:['Menyu idxalı','Qaimələr','serverlər'],url:'https://iikodesk.onrender.com/'},
 {slug:'dominobaku',stack:["React"],name:'Domino',group:'Oyunlar',type:'Çoxoyunçulu brauzer oyunu',image:domino,width:1200,height:630,description:'Klassik 101 və Telefon 365 dominonu brauzerə gətirən oyun. Dostlarını otağa dəvət et və ya kompüterlə oyna.',features:['Klassik 101','Telefon 365','Oyun otaqları'],host:'dominobaku'},
  {
    slug: 'nerd', name: 'Nərd', group: 'Oyunlar', type: 'Azərbaycan uzun nərdi',
    image: nerd, width: 1440, height: 810, host: 'nerdbaku',
    description: 'Kompüterlə məşq et və ya dostunu iki nəfərlik onlayn otağa dəvət et. Masada hər iki yer tutulanda dəvət linki oyunu canlı izləməyə imkan verir.',
    features: ['Kompüterlə oyun', 'İki nəfərlik otaq', 'Canlı tamaşa', 'Oyuna qayıdış'],
    stack: ['React', 'Node.js', 'Vercel Blob']
  },
 {slug:'durak',name:'Durak',group:'Oyunlar',type:'Kart oyunu',art:'cards',description:'Durak kart oyununun brauzer versiyası. Oyunu birbaşa Vercel üzərindən aça bilərsən.',host:'durak-game-nijat'},
 {slug:'electronics-store',name:'Electronics Store',group:'Veb-saytlar',type:'Elektronika mağazası',image:electronics,width:1440,height:810,description:'Elektronika məhsullarını araşdırmaq üçün onlayn mağaza vitrini.',host:'electronicsstore'},
 {slug:'swiss-delight',name:'Swiss Delight',group:'Veb-saytlar',type:'Şirniyyat vitrini',image:swiss,width:1440,height:810,description:'Şokolad və tort mağazası üçün fotoqrafiya və məhsul təqdimatı üzərində qurulmuş veb-vitrin.',host:'swissdelight'},
 {slug:'tic-tac-toe',name:'Tic Tac Toe',group:'Oyunlar',type:'Məntiq oyunu',image:tic,width:1440,height:810,description:'İki nəfərlə və ya kompüterə qarşı oynanan X və O oyunu. Hesab hər raunddan sonra yenilənir.',host:'tictactoe-nijat'},
 {slug:'idea-pad',stack:["React","Redux"],name:'Idea Pad',group:'Tətbiqlər',type:'Qeyd dəftəri',image:notes,width:1440,height:810,description:'Qeydləri yaratmaq, axtarmaq və vacib qeydləri yuxarıda saxlamaq üçün tətbiq.',host:'ideapad'},
 {slug:'to-do',stack:["React"],name:'To Do',group:'Tətbiqlər',type:'Tapşırıq siyahısı',image:todo,width:1440,height:810,description:'Tapşırıqları vacibliyinə və tamamlanma vəziyyətinə görə süzmək üçün gündəlik iş siyahısı.',host:'todo-nijat'},
];
