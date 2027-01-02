import {projects as original} from './projects';

export const language=['az','en','ru'].find(l=>l===localStorage.getItem('language'))||'az';
document.documentElement.lang=language;
export const t=(az,en,ru)=>({az,en,ru})[language];
export const nav=[['/',t('Ana səhifə','Home','Главная')],['/projects',t('Layihələr','Projects','Проекты')],['/about',t('Haqqımda','About','Обо мне')],['/contact',t('Əlaqə','Contact','Контакты')]];
export const contact=t('Əlaqə saxla','Get in touch','Связаться');
export const person=t('Nicat Əliyev','Nijat Aliyev','Ниджат Алиев');
export const live=p=>p.url||'https://'+p.host+'.vercel.app/';
const cases={
 glide:['Dynamic Island for Windows','Dynamic Island для Windows',
 'Glide sits at the top of the desktop. Control music, start a focus session or switch workspaces with QuickSpace without leaving your window.',
 'Glide расположен у верхнего края экрана. Управляйте музыкой, запускайте таймер фокусировки и переключайте рабочие пространства QuickSpace, не покидая текущее окно.',
 'Panel istifadə edilməyəndə kiçik nöqtəyə çevrilir. Fokus rejimi yalnız bildiriş səslərini susdurur, musiqi davam edir. Köçürmə tarixçəsini istəyə görə aktivləşdirmək olur və tətbiq bağlananda tarixçə silinir.',
 'The panel shrinks to a dot when idle. Focus silences notification sounds while music keeps playing. Clipboard history is optional and clears on exit.',
 'Без активности панель сворачивается в точку. Режим фокусировки отключает звуки уведомлений, оставляя музыку включённой. История буфера обмена включается по желанию и очищается при выходе.'],

 'remote-desk':['Windows remote desktop','Удалённый доступ для Windows','Support staff can view and control an authorised Windows computer with a mouse and keyboard.','Специалист поддержки может с разрешения подключиться к компьютеру Windows и управлять мышью и клавиатурой.','Hər kompüterə qısa nömrə verilir. Hər bağlantı ayrıca pəncərədə açılır, beləliklə bir neçə kassaya eyni vaxtda dəstək göstərmək olur.','A short device ID identifies each computer. Independent session windows let one operator support multiple terminals.','У каждого компьютера свой короткий номер. Отдельные окна сеансов позволяют помогать сразу нескольким кассам.'],
 'support-crm':['Restaurant support','Поддержка ресторанов','Staff submit requests and follow their progress. Agents assign tickets by branch, chat in real time and export reports.','Сотрудники отслеживают заявки. Поддержка распределяет их по филиалам, отвечает в чате и выгружает отчёты.','Müraciətin kimdə olduğunu görmək üçün sorğuda statusu, məsul şəxsi və yazışmanı birləşdirdim.','Each ticket keeps its owner, status and conversation together.','Статус, исполнитель и переписка собраны в одной заявке.'],
 arcgear:['Gaming accessories','Игровые аксессуары','A shop for keyboards, mice and headsets with model, price and availability filters.','Магазин клавиатур, мышей и гарнитур с фильтрами по модели, цене и наличию.','Filtrləri məhsul variantına tətbiq etdim. Seçilmiş rəng bitibsə, başqa rəngin qalığı alıcını çaşdırmır.','Filters match an exact variant so another colour cannot make a sold-out option appear available.','Фильтры учитывают остаток конкретного цвета и модели.'],
 herera:['Fashion store','Магазин одежды','A fashion catalogue with saved items, checkout and order tracking.','Каталог одежды с избранным, оформлением и отслеживанием заказов.','Rəng və ölçünü bir variant kimi saxladım. Seçim dəyişəndə şəkillər, qiymət və qalıq birlikdə yenilənir.','Each size and colour pair has its own photos, price and stock.','Для каждого сочетания цвета и размера предусмотрены свои фото, цена и остаток.'],
 'menu-desk':['Restaurant operations','Управление рестораном','A workspace for menus, invoices and server operations.','Рабочее пространство для меню, накладных и серверов.','Menyu idxalı ilə qaimələri eyni paneldə topladım ki, əməkdaş iş zamanı pəncərələr arasında keçid etməsin.','Menu imports and invoices share one workspace.','Импорт меню и накладные доступны в одной панели.'],
 dominobaku:['Multiplayer dominoes','Сетевое домино','Play Classic 101 or Telephone 365 in your browser.','Классическое домино 101 и Телефон 365 в браузере.','Dostunu gözləyərkən kompüterlə oynamaq, birlikdə oynamaq üçün isə otaq yaratmaq olur.','Players can practise against the computer or invite friends to a room.','Можно сыграть с компьютером или пригласить друзей за стол.'],
 nerd:['Long backgammon','Длинные нарды','Play against the computer or invite a friend to a private table.','Игра с компьютером или другом за отдельным столом.','İki yer də tutulanda eyni dəvət linki yeni gələnə oyunu izləmək imkanı verir.','Once both seats are taken, the same invitation lets visitors spectate.','Когда оба места заняты, по той же ссылке можно наблюдать за партией.'],
 durak:['Card game','Карточная игра','Play Durak directly in the browser.','Игра в дурака прямо в браузере.','Kart oyununu vebə uyğunlaşdırdım ki, oyuna başlamaq üçün ayrıca tətbiq yükləmək lazım olmasın.','A link opens the game without an installation.','По ссылке можно начать партию без установки приложения.'],
 'electronics-store':['Electronics retail','Магазин электроники','An online catalogue of electronics.','Онлайн-каталог электроники.','Önə çıxan məhsulu böyük fotoda göstərdim, digər modellərə keçidi isə vitrinin yuxarısında saxladım.','The featured device takes centre stage with catalogue navigation above it.','В центре витрины крупное фото устройства, над ним навигация по каталогу.'],
 'swiss-delight':['Confectionery','Кондитерская','A photographic catalogue of chocolates and cakes.','Фотокаталог шоколада и тортов.','Şirniyyatları müqayisə etmək üçün fotoları eyni ölçüdə, ad və qiymətləri isə bir xətt üzrə düzdüm.','Aligned photos and prices make the selection easy to compare.','Фотографии и цены выровнены для удобного сравнения.'],
 'tic-tac-toe':['Strategy game','Логическая игра','Line up three matching marks to win.','Соберите три знака в ряд.','Raundu yenidən başlatmaq və ümumi hesabı sıfırlamaq üçün ayrı düymələr hazırladım.','Players can restart a round or reset the entire score.','Можно начать раунд заново или сбросить общий счёт.'],
 'idea-pad':['Notebook','Заметки','Capture everyday ideas in React and Redux.','Заметки на React и Redux.','Qeydi redaktə etmək və silmək üçün düymələri hər qeydin yanında yerləşdirdim.','Each note has its own edit and delete controls.','Редактирование и удаление доступны рядом с каждой заметкой.'],
 'to-do':['Task manager','Список дел','A React app for everyday tasks.','Приложение для повседневных задач на React.','Yeni tapşırığı siyahının üstündən əlavə etmək olur. Yazarkən əvvəlki işlər də görünür.','The input stays above the list so existing tasks remain visible.','Поле ввода над списком позволяет видеть предыдущие задачи.'],
};
const stores=['React','TypeScript','Next.js','PostgreSQL','Supabase','Tailwind CSS','NestJS','Prisma','Docker'];
const stacks={arcgear:stores,herera:stores,'support-crm':['React','Vite','Node.js','Express','MongoDB','Socket.IO','SCSS','JWT','Google','i18next','ExcelJS']};
const groups={'Oyunlar':['Games','Игры'],'Veb-saytlar':['Websites','Сайты'],'Sistemlər':['Systems','Системы'],'Tətbiqlər':['Apps','Приложения']};
const years={
 glide:2027,'support-crm':2026,'remote-desk':2026,'menu-desk':2026,arcgear:2026,herera:2026,
 dominobaku:2026,nerd:2026,durak:2025,'electronics-store':2024,'swiss-delight':2023,
 'tic-tac-toe':2023,'idea-pad':2024,'to-do':2024
};
export const projects=original.map(p=>{
 const [en,ru,eng,rus,...solution]=cases[p.slug];
 const az=language==='az';
 return {...p,year:years[p.slug],name:p.slug==='nerd'?t('Nərd','Backgammon','Нарды'):p.name,stack:stacks[p.slug]||p.stack||[],
 group:t(p.group,...groups[p.group]),type:t(p.type,en,ru),description:t(p.description,eng,rus),solution:t(...solution),
 sections:az?p.sections:null,features:az?p.features:null,note:p.slug==='remote-desk'?t(p.note,'Concept illustration.','Иллюстрация принципа работы.'):p.note&&t(p.note,'Account required. The cover is an illustration.','Для входа нужен аккаунт. На обложке иллюстрация.')};
});
export const featured=projects.filter(p=>!['glide','remote-desk','menu-desk','herera','electronics-store'].includes(p.slug)).slice(0,5);
