/* ============================================================
   A Story About You — app logic
   i18n · themes · intro reveal · progressive snow · countdown
============================================================ */

/* ================= BIRTHDAY COUNTDOWN GATE CONFIG =================
   enabled : true  — the countdown gate is the locked first screen
             false — skip the gate entirely and continue straight into
                     the existing entry flow (prefs / welcome / home). */
const GATE = { enabled: false };

/* ---------------- I18N ---------------- */
const I18N = {
  en: {
    prefsKicker: 'THE DOOR IS OPEN',
    prefsTitle: 'Choose your experience',
    langLabel: 'LANGUAGE',
    themeLabel: 'THE EXPERIENCE',
    themeNight: 'A Quiet Winter Night',
    themeNightSub: 'moonlit · silent · silver',
    themeMorning: 'A Beautiful Winter Morning',
    themeMorningSub: 'icy light · frost · calm',
    themeAutumn: 'A Cinematic Autumn',
    themeAutumnSub: 'rain · leaves · amber',
    bothNote: 'Entering the story...',
    welcomeTitle: 'Welcome Home',
    welcomeSub: 'A Story About You',
    scroll: 'SCROLL',
    navHome: 'Home', navStory: 'This Year', navMemories: 'Memories',
    navNote: 'A Special Note',
    menuSub: 'every path leads to you',
    menuOpen: 'Open menu', menuClose: 'Close menu', menuDialog: 'Navigation', music: 'Toggle music',
    themeToggle: 'Switch theme', langToggle: 'Switch language',
    musicCue: 'Do you feel like listening to some music?',
    musicCueGo: 'Let’s go',
    secStory: 'This Year', secMemories: 'یه خاطره کوچیک', secNote: 'A Letter For You',
    noteSub: 'There are a few things I want you to read...',
    storyText: [
      'My 18th year has ended, and so have my school days. Now I’m stepping into a new chapter of my life — the age of youth, with all the thoughts and dreams in my head.',
      'From studying and learning new skills to finding a job and achieving financial independence. From doing sports — in a dangerous discipline, no less — to make my body and soul stronger, to winning the competitions I worked so hard for, where I fell, dropped, and got back up again.',
      'Or even running across the football field and standing in front of the goal, just so I don’t let a single ball get in.',
      'Yeah, this was me — what everyone has seen up to today and still sees. But maybe none of it is the whole of what goes on inside me.',
      'Because there’s another part of me, too — perhaps as delicate and fragile as a clear pane of glass, that tries to hold itself together even when it faces heavy shards and heavy words.',
      'This is also me: a girl who has lived another year with all these events, with all its ups and downs. She still has her joys, still pursues her wishes, and is still learning how to cope with life’s unevenness.',
      'After all, life has ups and downs for everyone; I’m one of those people too, who has to build her own path, with all its hardships and beauties.',
      'By the way, I forgot something! I’m also going to language class so my language really gets going! 😁',
    ],
    memoriesText: [
      'Memories are usually told more beautifully with photos, but unfortunately I don’t have any special photo from this year. So let me describe it with words this time instead of a photo.',
      'Honestly, it was a good year; especially since I met a relatively strange gentleman! 😁',
      'We were supposed to just be friends. Because I felt I could trust him as a friend; go to him every now and then, talk a little, laugh, argue, get upset with each other, and tell each other about ourselves and the different things in our lives. About what happened to us, who made us sad, and a whole lot of other things.',
      'But gradually I realized this gentleman isn’t all that ordinary! For example, he’d get jealous of me for no reason. I’d say to myself: “What a guy! What kind of behavior is this?!” 😂',
      'Until finally one day he came and, after a lot of beating around the bush, said his final word; he said he liked me and didn’t want us to just be friends anymore, and that sort of thing...',
      'Well, I don’t know exactly what I felt about him either, but I didn’t dislike him! So I set a few conditions for him, which he accepted, and it was agreed he’d think about them for a bit.',
      'Until one night, he suddenly came to me with a very romantic request...',
      'Hiiiiihhhhhh! 😂❤️',
      'Honestly, I was really thrilled at that moment, but I tried not to show it; because if he found out how happy I was, that would be the end of it! 😂',
      'And well, yes... since that night he’s still with me and he’s really stuck to me!',
      'Just between us, he’s a good boy; but there’s one thing I still haven’t told him: why I liked him in the first place...',
      'And this is one of the strangest memories of my year! Of course, there are other memories too that I’d rather not say anything about here.',
      'And well, for now we don’t have any other memory that Amiro knows about; so for now we just have this one, which isn’t a small memory either! 😁',
    ],
    navPlaylist: 'Our Playlist',
    plKicker: 'THE SOUNDTRACK',
    plTitle: 'Our Playlist',
    plSub: 'Songs that will hold our story — the list is waiting to be filled with the ones that matter.',
    backHome: '← Back to the story',
    plUnavailable: 'This track is not available yet.',
    plPlay: 'Play or pause', plPrev: 'Previous track', plNext: 'Next track',
    plShuffle: 'Shuffle', plRepeat: 'Repeat',
    miniLabel: 'Mini player', miniOpen: 'Open playlist',
    skipLetter: 'Skip to the end', typeSound: 'Typing sound',
    giftSceneAria: 'A birthday gift', giftClose: 'Return to the story',
    moreBtn: "There's More...",
    footer: 'MADE WITH LOVE, UNDER THE SAME MOON',
    locale: 'en-US',
  },
  fa: {
    prefsKicker: 'در открытست',
    prefsTitle: 'تجربه‌ات رو انتخاب کن',
    langLabel: 'زبان',
    themeLabel: 'تجربه',
    themeNight: 'یک شب آرام زمستانی',
    themeNightSub: 'مه‌گرفته · ساکت · نقره‌ای',
    themeMorning: 'یک صبح زیبای زمستانی',
    themeMorningSub: 'نورِ یخی · بلور · آرام',
    themeAutumn: 'یه پاییز سینمایی',
    themeAutumnSub: 'بارون · برگ · کهربایی',
    bothNote: 'در حال ورود به قصه...',
    welcomeTitle: 'به خونه خوش اومدی',
    welcomeSub: 'روایتی از تو',
    scroll: 'پایین بیا',
    navHome: 'خانه', navStory: 'چکیده امسال', navMemories: 'خاطره‌ها',
    navNote: 'نامه‌ای برای تو',
    menuSub: 'همه‌ی راه‌ها به تو می‌رسن',
    menuOpen: 'باز کردن منو', menuClose: 'بستن منو', menuDialog: 'منو', music: 'موسیقی',
    themeToggle: 'تعویض تم', langToggle: 'تغییر زبان',
    musicCue: 'دلت می‌خواد یه کم موسیقی گوش بدی؟',
    musicCueGo: 'بریم',
    secStory: 'چکیده امسال', secMemories: 'یه خاطره کوچیک', secNote: 'نامه‌ای برای تو',
    noteSub: 'چند تا حرف هست که می‌خوام بخونی...',
    storyText: [
      '۱۸ سالگی‌ام تموم شد و دوران درس خوندنم هم به پایان رسید. حالا دارم وارد فصل تازه‌ای از زندگیم می‌شم؛ دوران جوونی، با کلی فکر و آرزو که توی سرم دارم.',
      'از درس خوندن و یاد گرفتن مهارت‌های جدید گرفته تا پیدا کردن یه شغل و رسیدن به درآمد مستقل. از ورزش کردن، اون هم توی رشته‌ای پرخطر، برای قوی‌تر کردن جسم و روحم، تا برنده شدن توی مسابقاتی که براشون تلاش کردم، زمین خوردم، افتادم و دوباره بلند شدم.',
      'یا حتی دویدن توی زمین فوتبال و ایستادن جلوی دروازه، فقط برای اینکه اجازه ندم گلی واردش بشه.',
      'آره، این‌ها من بودم؛ چیزی که همه تا امروز دیدن و هنوز هم می‌بینن. اما شاید هیچ‌کدوم تمام چیزی نباشه که درون من می‌گذره.',
      'چون یه بخش دیگه از من هم هست؛ شاید به ظرافت و شکنندگی یه شیشه‌ی شفاف، که سعی می‌کنه خودش رو محکم نگه داره، حتی وقتی با تکه‌ها و حرف‌های سنگین روبه‌رو می‌شه.',
      'این هم منم؛ دختری که یک سال دیگه رو با تمام این اتفاق‌ها زندگی کرده، با همه‌ی بالا و پایین‌هاش. هنوز هم خوشی‌هاش رو داره، هنوز آرزوهاش رو دنبال می‌کنه و هنوز داره یاد می‌گیره چطور با ناهمواری‌های زندگی کنار بیاد.',
      'بالاخره زندگی برای همه بالا و پایین داره؛ من هم یکی از همون آدم‌هام که باید مسیر خودش رو بسازه، با تمام سختی‌ها و قشنگی‌هاش.',
      'راستی، یه چیزی یادم رفت! کلاس زبان هم می‌رم که زبانم حسابی راه بیفته! 😁',
    ],
    memoriesText: [
      'خاطره‌ها معمولاً با عکس قشنگ‌تر روایت می‌شن، ولی من متأسفانه عکس خاصی از این سال ندارم. پس بذار این بار به‌جای عکس، با کلمات تعریفش کنم.',
      'راستش سال خوبی بود؛ مخصوصاً از وقتی با یه آقای نسبتاً عجیب آشنا شدم! 😁',
      'قرار بود فقط رفیق باشیم. آخه حس می‌کردم می‌تونم در حد یه رفیق بهش اعتماد کنم؛ هر از گاهی برم پیشش، یه کم حرف بزنیم، بخندیم، دعوا کنیم، از هم ناراحت بشیم و برای هم از خودمون و اتفاقات مختلف زندگی‌مون بگیم. از اینکه چی بهمون گذشته، کی ناراحتمون کرده و کلی چیز دیگه.',
      'اما کم‌کم متوجه شدم این آقا خیلی هم معمولی نیست! مثلاً بی‌دلیل بهم حسودی می‌کرد. با خودم می‌گفتم: «عجب آدمیه! این دیگه چه کاراییه؟!» 😂',
      'تا اینکه بالاخره یه روز اومد و بعد از کلی مقدمه‌چینی، حرف آخرش رو زد؛ گفت ازم خوشش اومده و دیگه نمی‌خواد فقط یه رفیق باشیم و از این حرف‌ها...',
      'خب، منم نمی‌دونم دقیقاً چه حسی بهش داشتم، ولی ازش بدم نمی‌اومد! برای همین چندتا شرط و شروط براش گذاشتم که قبول کرد و قرار شد یه کم بهشون فکر کنه.',
      'تا اینکه یه شب، یهو با یه درخواست خیلی رمانتیک اومد سراغم...',
      'حییییحححححح! 😂❤️',
      'راستش اون لحظه حسابی ذوق کرده بودم، ولی سعی می‌کردم به روی خودم نیارم؛ آخه اگه می‌فهمید چقدر خوشحال شدم که دیگه نمی‌شد! 😂',
      'و خب، بله... از اون شب تا الان هنوز باهامه و حسابی هم بهم چسبیده!',
      'بین خودمون بمونه، پسر خوبیه؛ ولی یه چیزی هست که هنوز بهش نگفتم: اینکه اصلاً چرا ازش خوشم اومد...',
      'این هم از یکی از عجیب‌وغریب‌ترین خاطرات امسالم! البته خاطرات دیگه‌ای هم هست که ترجیح می‌دم اینجا درباره‌شون چیزی نگم.',
      'و خب، فعلاً خاطره‌ی دیگه‌ای که امیرو ازش خبر داشته باشه نداریم؛ پس فعلاً همین یکی رو داریم که اونم کم خاطره‌ای نیست! 😁',
    ],
    navPlaylist: 'لیست آهنگ‌های ما',
    plKicker: 'موسیقی ما',
    plTitle: 'لیست پخش ما',
    plSub: 'آهنگ‌هایی که قصه‌مون رو نگه می‌دارن — لیست منتظرِ اون‌هایی‌ست که برامون مهم‌ان.',
    backHome: '→ بازگشت به قصه',
    plUnavailable: 'این آهنگ هنوز در دسترس نیست.',
    plPlay: 'پخش یا توقف', plPrev: 'آهنگ قبلی', plNext: 'آهنگ بعدی',
    plShuffle: 'پخش درهم', plRepeat: 'تکرار',
    miniLabel: 'پخش‌کننده کوچک', miniOpen: 'باز کردن لیست پخش',
    skipLetter: 'برو به آخر نامه', typeSound: 'صدای تایپ',
    giftSceneAria: 'یه هدیه تولد', giftClose: 'بازگشت به قصه',
    moreBtn: 'این تازه شروعشه...',
    footer: 'با عشق ساخته شد، زیر همین ماه',
    locale: 'fa-IR',
  },
};
/* ================= PLAYLIST CONFIG =================
   Edit this list to add, remove or reorder songs — no other code
   needs to change. Fields:
     src      : file inside ./audio/ (or any URL you configure)
     duration : fallback label shown in the list (real duration is
                read from the file once it loads)
     art      : optional track artwork URL (null = none)
     title / artist : per-language strings {en, fa}
   Replace the demo files in ./audio/ (self-synthesized placeholders)
   with your own local audio files — nothing copyrighted is bundled. */
const TRACKS = [
  { src:'audio/5AM.mp3', duration:'3:12', art:null,
    title:{en:'5AM', fa:'5AM'}, artist:{en:'Hiphopologist, Ashkan Kagan, Heliyom', fa:'هیپ‌هاپولوجیست، اشکان کاگان، هلیوم'} },
  { src:'audio/Babe Delami.mp3', duration:'3:16', art:null,
    title:{en:'Babe Delami', fa:'باب دلمی'}, artist:{en:'Mohsen Chavoshi', fa:'محسن چاوشی'} },
  { src:'audio/Bemoni Baram.mp3', duration:'3:05', art:null,
    title:{en:'Bemoni Baram', fa:'بمونی برام'}, artist:{en:'Reza Sadeghi', fa:'رضا صادقی'} },
  { src:'audio/Criminal.mp3', duration:'3:45', art:null,
    title:{en:'Criminal', fa:'Criminal'}, artist:{en:'Britney Spears', fa:'بریتنی اسپیرز'} },
  { src:'audio/Dopamine [SultanMusic.IR].mp3', duration:'3:53', art:null,
    title:{en:'Dopamine', fa:'Dopamine'}, artist:{en:'Maslak', fa:'ماسلک'} },
  { src:'audio/Faze Love (feat. Aslikid).mp3', duration:'2:57', art:null,
    title:{en:'Faze Love (feat. Aslikid)', fa:'Faze Love (feat. Aslikid)'}, artist:{en:'Matv1n, Aslikid', fa:'Matv1n، Aslikid'} },
  { src:'audio/Gandom Goon.mp3', duration:'4:12', art:null,
    title:{en:'Gandom Goon', fa:'گندم‌گون'}, artist:{en:'Mohsen Chavoshi', fa:'محسن چاوشی'} },
  { src:'audio/G-Eazy - Him & I 💋 (slowed & reverb) ft. Halsey.m4a', duration:'4:59', art:null,
    title:{en:'Him & I (slowed & reverb)', fa:'Him & I (slowed & reverb)'}, artist:{en:'G-Eazy, Halsey', fa:'G-Eazy، Halsey'} },
  { src:'audio/Gol.mp3', duration:'3:12', art:null,
    title:{en:'Gol', fa:'گل'}, artist:{en:'Mohammad Alizadeh', fa:'محمد علیزاده'} },
  { src:'audio/Lovesong-Adele-320.mp3', duration:'5:16', art:null,
    title:{en:'Lovesong', fa:'Lovesong'}, artist:{en:'Adele', fa:'ادل'} },
  { src:'audio/Mademoiselle.mp3', duration:'3:11', art:null,
    title:{en:'Mademoiselle', fa:'Mademoiselle'}, artist:{en:'Aslikid', fa:'Aslikid'} },
  { src:'audio/Mesle Bord Bod.mp3', duration:'2:55', art:null,
    title:{en:'Mesle Bord Bod', fa:'مثل برد باد'}, artist:{en:'Unknown Artist', fa:'خواننده نامشخص'} },
  { src:'audio/Sheydaei.mp3', duration:'4:01', art:null,
    title:{en:'Sheydaei', fa:'شیدایی'}, artist:{en:'Babak Jahanbakhsh', fa:'بابک جهانبخش'} },
];

/* ================= LETTER CONFIG =================
   Insert your actual letter content here (do NOT write it inline in
   the HTML). Each language is an array of paragraphs — add or remove
   paragraphs freely; typing, pauses and the scroll lock adapt.
   typing.cps : typing speed (characters per second).                 */
const LETTER = {
  /* typing.cps : average typing speed (characters per second).
     Deliberately slow & intimate: heavy variance between keystrokes,
     long pauses after punctuation, meaningful pauses between paragraphs,
     and the occasional small "hesitation" (see LetterUI).             */
  typing: { cps: 30, variance: .55, punctuationPause: 300, paragraphPause: 850 },
  soundOnByDefault: true,
  sign: { en: 'Yours, always', fa: 'مالِ تو، همیشه' },
  content: {
    en: [
      'My Darling,',
      'Today is the day when, years ago, at hours no one remembers and calendars passed by coldly, a girl was born. A girl whose heart, no one knew at that moment, was like a book that must be read page by page; a book from among the fresh snows of Dey. And I, later, years later, became the luckiest reader of this book.',
      'I want to write to you about that day. Not from other people’s window, from my own window. From the day you were born — maybe the city was asleep, maybe it was snowing, maybe there was no important news in the newspapers. But I, later, when I got to know you, understood that on that day something happened in the world that no newspaper recorded: a fresh heart began to beat, a heart whose pulse was later meant to become one with mine.',
      'From that very first day, without knowing it, you were busy writing me. Every laugh of yours a sentence, every glance of yours a paragraph. And I today, on your birthday, can only say: I am still reading your book and I still haven’t gotten used to its new chapters.',
      'My dear, years after that day, right at the moment I thought the story of my life had come to an end, you came and began a new chapter. From that day on, I am no longer just one person; I am someone who has you. And this is the greatest sentence I can write.',
      'Today, the day you were born, I want to give you something no one can buy: my heart; a heart from among the pebbles, from among the soils, for you, for you who were born on such a day and such a special season of the year. I’m happy, I’m happy to be here and see your birthday, your joy, the smile on your lips, and I’m happy that on this beautiful day I’m the one congratulating you and that the important person in my life is you; the one whose physical, spiritual, psychological, outward, and mental security is everything to me.',
      'Happy birthday, my love.',
      'Happy birthday, you who are the sweetness of my bitter days.',
      'Here is where I want to tell you not much has passed, but I don’t care; my feeling for you is different. I told you because I wanted you to be part of my life. After a while I realized how much I feel complete beside you.',
      'Yes, you are beautiful, you are lovely, you are sweet-voiced, you are sweet, you are charming, you are witty, serious when the time calls for it, strong, thick-skinned, a lady.',
      'I don’t care what others say about you. Maybe others want to tolerate you for certain things because of your beauty, but I love you from the bottom of my heart. You are my complement and I feel it, from those sixth senses of yours :)',
      'I love you, silly goose :)',
    ],
    fa: [
      'دلبرم،',
      'امروز روزی است که سال‌ها پیش، در ساعت‌هایی که هیچ‌کس به یاد ندارد و تقویم‌ها به سردی از کنارش گذشتند، دختری به دنیا آمد. دختری که هیچ‌کس در آن لحظه نمی‌دانست قلبش مثل کتابی است که باید صفحه‌به‌صفحه خواند؛ کتابی از لابه‌لای برف‌های نورسیده‌ی دی. و من بعدها، سال‌ها بعد، خوش‌شانس‌ترین خواننده‌ی این کتاب شدم.',
      'می‌خواهم از آن روز برایت بنویسم. نه از پنجره‌ی آدم‌های دیگر، از پنجره‌ی خودم. از آن روزی که تو به دنیا آمدی، شهر شاید خواب بود، شاید برف می‌بارید، شاید هیچ اتفاق مهمی در روزنامه‌ها نبود. اما من، بعداً که تو را شناختم، فهمیدم آن روز دنیا اتفاقی افتاد که هیچ روزنامه‌ای ثبتش نکرد: یک قلبِ تازه شروع به تپیدن کرد، قلبی که قرار بود بعدها ضربانش با ضربان من یکی شود.',
      'تو از همان روز اول، بی‌آنکه بدانی، مشغول نوشتن من بودی. هر خنده‌ات یک جمله، هر نگاهت یک پاراگراف. و من امروز، در روز تولدت، فقط می‌توانم بگویم: من هنوز هم دارم کتابِ تو را می‌خوانم و هنوز هم به فصل‌های تازه‌اش عادت نکرده‌ام.',
      'عزیزم، سال‌ها بعد از آن روز، درست در لحظه‌ای که فکر می‌کردم داستان زندگی‌ام به آخر رسیده، تو آمدی و فصل تازه‌ای آغاز کردی. از آن روز، من دیگر تنها یک آدم نیستم؛ من کسی‌ام که تو را دارد. و این، بزرگ‌ترین جمله‌ای است که می‌توانم بنویسم.',
      'امروز که روز به دنیا آمدنت است، می‌خواهم چیزی را به تو هدیه بدهم که هیچ‌کس نمی‌تواند بخرد: قلبم را؛ قلبی از میان سنگ‌ریزه‌ها، از میان خاک‌ها، برای تو، برای تو که توی همچین روز و همچین فصل خاصی از سال متولد شدی. خوشحالم، خوشحالم اینجام و تولدت رو می‌بینم، شادیتو، خنده روی لباتو و خوشحالم توی این روز قشنگ منم که بهت تبریک می‌گه و اون آدم مهم زندگیم تویی؛ کسی که امنیت جسمی‌اش، روحی‌اش، روانی‌اش، ظاهری‌اش و ذهنی‌اش برام همه چیزه.',
      'تولدت مبارک، عشق من.',
      'تولدت مبارک، ای شیرینی روزهای تلخ من.',
      'اینجا جایی که می‌خوام بهت بگم خیلی نگذشته، ولی واسم مهم نیست؛ احساس من بهت فرق می‌کنه. بهت گفتم چون می‌خواستم جزئی از زندگیم باشی. بعد از مدتی فهمیدم چقدر کنارت حس تکامل دارم.',
      'آره، تو زیبایی، تو قشنگی، تو خوش‌لحنی، تو شیرینی، بانمکی، شوخ‌طبعی، به وقتش جدی، قوی، پوست‌کلفتی، خانومی.',
      'واسم مهم نیست بقیه در موردت چی می‌گن. شاید بقیه بخوان از سر زیباییت برای بعضی چیزا تحملت کنن، ولی من از ته دلم دوستت دارم. تو مکمل منی و اینو حسش می‌کنم، از همون حس شیشم‌های خودت :)',
      'دوستت دارم، کله‌غاز :)',
    ],
  },
};

const state = { lang: null, theme: null, typeSound: undefined };

/* ================= INTRO FLOW CONFIG =================
   replay : 'session' — the full introduction (welcome → reveal) plays
            once per browser session, then the homepage opens directly.
            'always'  — the full introduction plays on every visit.
   welcome: the automatic welcome screen. No interaction is needed —
            the message types itself, holds exactly holdMs after the
            final character, fades out and hands over to the reveal. */
const INTRO = {
  replay: 'session',
  welcome: {
    typeDelay: 900,        // quiet beat before the first character appears
    typeCps: 4.6,          // gentle, cinematic typing speed (characters/s)
    variance: .45,         // keystroke rhythm variation (0–1)
    punctuationPause: 420, // extra breath after , . … etc.
    subDelay: 700,         // subtitle fade-in, measured INTO the hold
    holdMs: 5000,          // exact hold after the final character is typed
    textFadeMs: 900,       // welcome text fade-out duration
    screenFadeMs: 1200,    // welcome screen iris exit (matches CSS 1.2s)
  },
};
function introSessionDone(){
  if (INTRO.replay !== 'session') return false;
  try { return sessionStorage.getItem('asay-intro-session') === '1'; } catch(e){ return false; }
}
function markIntroSessionDone(){
  try { sessionStorage.setItem('asay-intro-session','1'); } catch(e){}
}

/* ================= GIFT / REVEAL CONFIG =================
   Everything about the black cinematic reveal lives here.
   message   : your exact birthday words — supports \n line breaks.
               (Minimal placeholder now; NOT personal content.)       */
const GIFT = {
  number: { first: '1', old: '8', next: '9' },
  message: { en: 'تولدت مبارک ماه بانوی من', fa: 'تولدت مبارک ماه بانوی من' },
  phrases: [
    'Happy Birthday', 'تولدت مبارک', 'Joyeux anniversaire', 'Feliz cumpleaños',
    'Alles Gute zum Geburtstag', 'Buon compleanno', 'Feliz aniversário',
    'Doğum günün kutlu olsun', 'عيد ميلاد سعيد', 'お誕生日おめでとう',
    '생일 축하해', 'С днём рождения', '生日快乐',
  ],
  timing: {
    initialHold: 1600,   // ms the icy 18 stays alone on screen
    digitSwap:   6000,   // ms of the SLOW 8↑ / 9↓ cinematic movement —
                         // drives the CSS via --swap-dur (one source of truth)
    settle:      1100,   // ms the highlight pulse holds after settling
    msgDelay:     500,   // pause before typing begins
    rainDelay:    800,   // after typing finishes → falling wishes
    moreDelay:   5000,   // EXACTLY 5s after the rain starts → "There's More..."
    typing: { cps: 9, variance: .5, punctuationPause: 480 },
    phraseEvery: [220, 560], // lively spawn rhythm with natural variation (ms)
    phraseFall:  [4.0, 6.2], // brisk, readable descent range (seconds)
    maxActive: 12,       // controlled number of simultaneous falling phrases
  },
};

/* ================= BIRTHDAY CREDITS CONFIG =================
   Single content variable for the rolling hero credits. */
const BIRTHDAY_CREDITS = 'تولدت مبارک';

(() => {
  const root = document.getElementById('heroCredits');
  const track = document.getElementById('heroCreditsTrack');
  if (!root || !track) return;
  root.setAttribute('aria-label', BIRTHDAY_CREDITS);
  const group = () => {
    const g = document.createElement('span');
    g.className = 'credits-group';
    for (let i = 0; i < 7; i++){
      const line = document.createElement('span');
      line.className = 'credits-line';
      line.textContent = BIRTHDAY_CREDITS;
      g.appendChild(line);
    }
    return g;
  };
  track.replaceChildren(group(), group());   // two identical groups = seamless -50% loop
})();

/* ================= SCROLL-DRIVEN STORY / MEMORIES =================
   Sentence-level reveal tied to scroll progress. One passive scroll
   listener + rAF, cached layout offsets, no animation library.
   Settled sentences stay visible when scrolling back up. */
const StoryScroll = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hosts = ['storyText', 'memoriesText'];
  const entries = [];
  let raf = 0, viewH = 0, measured = false;

  function splitSentences(text, lang){
    const clean = text.trim();
    if (!clean) return [];
    let parts;
    if (typeof Intl !== 'undefined' && Intl.Segmenter){
      const seg = new Intl.Segmenter(lang === 'fa' ? 'fa' : 'en-US', { granularity:'sentence' });
      parts = [...seg.segment(clean)].map(s => s.segment.trim()).filter(Boolean);
    } else {
      parts = clean.split(/(?<=[.!?؟…])\s+/).map(s => s.trim()).filter(Boolean);
    }
    // keep quoted sentences and trailing emoticons attached
    const out = [];
    let buf = '', openQ = 0, openG = 0, openP = 0;
    for (const s of parts){
      buf += (buf ? ' ' : '') + s;
      for (const ch of s){
        if (ch === '“') openQ++;
        else if (ch === '”') openQ = Math.max(0, openQ - 1);
        else if (ch === '«') openG++;
        else if (ch === '»') openG = Math.max(0, openG - 1);
        else if (ch === '(') openP++;
        else if (ch === ')') openP = Math.max(0, openP - 1);
      }
      if (!openQ && !openG && !openP && /[\p{L}\p{N}]/u.test(s)){
        out.push(buf.trim()); buf = '';
      }
    }
    if (buf.trim()){
      if (out.length) out[out.length - 1] += ' ' + buf.trim();
      else out.push(buf.trim());
    }
    const final = [];
    for (const s of out){
      if (final.length && !/[\p{L}\p{N}]/u.test(s)) final[final.length - 1] += ' ' + s;
      else final.push(s);
    }
    return final;
  }

  function render(id, list){
    const host = document.getElementById(id);
    if (!host) return;
    const lang = document.documentElement.lang === 'fa' ? 'fa' : 'en';
    const frag = document.createDocumentFragment();
    list.forEach(text => {
      const p = document.createElement('p');
      p.className = 'story-para';
      splitSentences(text, lang).forEach(sentence => {
        const s = document.createElement('span');
        s.className = 'story-sentence';
        s.textContent = sentence;
        p.appendChild(s);
      });
      frag.appendChild(p);
    });
    host.replaceChildren(frag);
  }

  function docTop(el){
    let y = 0;
    for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
    return y;
  }

  function measure(){
    viewH = window.innerHeight || 0;
    for (const e of entries) e.top = docTop(e.el);
  }

  function settle(e){
    e.settled = true;
    e.el.classList.add('is-settled');
    e.el.style.opacity = '';
    e.el.style.transform = '';
    e.el.style.filter = '';
  }

  function update(){
    raf = 0;
    if (!measured || reduced.matches) return;
    const y = window.scrollY;
    const startLine = y + viewH * 0.9;
    const span = Math.max(140, viewH * 0.3);
    for (const e of entries){
      if (e.settled) continue;
      let p = (startLine - e.top) / span;
      p = p <= 0 ? 0 : p >= 1 ? 1 : p;
      if (p >= 1){ settle(e); continue; }
      const eased = 1 - Math.pow(1 - p, 3);
      if (Math.abs(eased - e.p) < 0.002) continue;
      e.p = eased;
      e.el.style.opacity = eased.toFixed(3);
      e.el.style.transform = `translate3d(0, ${((1 - eased) * 20).toFixed(2)}px, 0)`;
      e.el.style.filter = eased > 0.985 ? 'none' : `blur(${((1 - eased) * 4).toFixed(2)}px)`;
    }
  }

  function schedule(){
    if (raf || reduced.matches || !measured) return;
    raf = requestAnimationFrame(update);
  }

  function refresh(){
    cancelAnimationFrame(raf); raf = 0;
    measured = false;
    entries.length = 0;
    for (const id of hosts){
      const host = document.getElementById(id);
      if (!host) continue;
      host.querySelectorAll('.story-sentence').forEach(el => {
        entries.push({ el, top: 0, p: 0, settled: false });
      });
    }
    if (reduced.matches){
      entries.forEach(settle);
      return;
    }
    const main = document.querySelector('main');
    if (main && main.offsetParent === null) return;   // hidden on playlist route
    measure();
    measured = true;
    update();
  }

  function checkMotion(){
    if (reduced.matches){
      cancelAnimationFrame(raf); raf = 0;
      entries.forEach(settle);
    } else {
      refresh();
    }
  }

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', () => {
    clearTimeout(refresh._t);
    refresh._t = setTimeout(refresh, 120);
  }, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  addEventListener('load', refresh, { once: true });
  if (reduced.addEventListener) reduced.addEventListener('change', checkMotion);
  else if (reduced.addListener) reduced.addListener(checkMotion);

  return { render, refresh };
})();

/* ---------------- PREFERENCE SCREEN ---------------- */
const prefs = document.getElementById('prefs');
const note = document.getElementById('prefsNote');

function setLangUI(lang){
  state.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
}
function setThemeUI(theme){
  state.theme = theme;
  document.querySelectorAll('.theme-card').forEach(c => c.classList.toggle('active', c.dataset.themeChoice === theme));
}
document.querySelectorAll('.lang-btn').forEach(b =>
  b.addEventListener('click', () => { setLangUI(b.dataset.lang); maybeEnter(); }));
document.querySelectorAll('.theme-card').forEach(c => {
  c.addEventListener('click', () => { setThemeUI(c.dataset.themeChoice); maybeEnter(); });
  c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setThemeUI(c.dataset.themeChoice); maybeEnter(); } });
});
function maybeEnter(){
  if (state.lang && state.theme && !prefs.dataset.entering){
    prefs.dataset.entering = '1';
    note.textContent = I18N[state.lang].bothNote;
    note.classList.add('show');
    setTimeout(() => {
      applyLang(state.lang); applyTheme(state.theme);
      savePrefs();
      prefs.classList.add('gone');
      const intro = document.getElementById('intro');
      intro.classList.remove('hidden');
      IntroExperience.play();            // the welcome screen runs itself
      setTimeout(() => { prefs.remove(); }, 1100);
    }, 700);
  }
}

/* ---------------- LANGUAGE ---------------- */
function applyLang(lang){
  const t = I18N[lang];
  state.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'fa') ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (t[k] !== undefined) el.innerHTML = t[k]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { const k = el.dataset.i18nAria; if (t[k] !== undefined) el.setAttribute('aria-label', t[k]); });
  const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  set('introTitle', t.welcomeTitle); set('introSub', t.welcomeSub);
  set('heroSub', t.heroSub);
  StoryScroll.render('storyText', t.storyText);
  StoryScroll.render('memoriesText', t.memoriesText);
  StoryScroll.refresh();
  PlaylistUI.renderList();
  LetterUI.onLangChange();
  AudioUI.sync();
  const langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.textContent = (lang === 'fa') ? 'English' : 'فارسی';
}

/* ---------------- THEME ---------------- */
const THEME_ORDER = ['dark', 'light', 'autumn'];
function applyTheme(theme){
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'light' ? '#dceaf0' : theme === 'autumn' ? '#e7ded0' : '#070a12';
  // environments are fully exclusive: winter snow OR autumn rain+leaves
  Env.start(theme === 'autumn' ? 'autumn' : 'winter');
  const tb = document.getElementById('themeBtn');
  if (tb && state.lang) tb.setAttribute('aria-label', I18N[state.lang].themeToggle);
}

/* persist preferences (used by entry screen and header controls alike) */
function savePrefs(){
  try { localStorage.setItem('asay-prefs', JSON.stringify({ lang: state.lang, theme: state.theme, typeSound: state.typeSound })); } catch(e){}
}

/* header settings — language & theme anytime, no reload, scroll preserved */
document.getElementById('langBtn').addEventListener('click', () => {
  applyLang(state.lang === 'fa' ? 'en' : 'fa');
  savePrefs();
});
document.getElementById('themeBtn').addEventListener('click', () => {
  const idx = THEME_ORDER.indexOf(state.theme);
  applyTheme(THEME_ORDER[(idx + 1) % THEME_ORDER.length]);
  savePrefs();
});

/* restore saved preferences (skip selection on refresh) — invoked by the countdown gate */
function bootApp(){
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('asay-prefs')); } catch(e){}
  if (saved && typeof saved.typeSound === 'boolean') state.typeSound = saved.typeSound;
  if (saved && saved.lang && saved.theme && I18N[saved.lang]){
    setLangUI(saved.lang); setThemeUI(saved.theme);
    prefs.dataset.entering = '1';
    const skip = introSessionDone();               // completed intro this session?
    if (skip){
      document.getElementById('intro').classList.add('hidden');
      prefs.classList.add('gone');
    } else {
      document.getElementById('intro').classList.remove('hidden');
      prefs.classList.add('gone');
    }
    // defer: modules below are declared later in this file
    setTimeout(() => {
      applyLang(saved.lang); applyTheme(saved.theme);
      if (skip) IntroExperience.enterHomeInstant();
      else IntroExperience.play();       // returning visitor: auto welcome
    }, 0);
    setTimeout(() => prefs.remove(), 1100);
  }
}

/* ---------------- STAGE 1 · WELCOME (fully automatic) ----------------
   No click, no keypress, no continue button: IntroExperience.play()
   is invoked by the entry paths above and runs the entire welcome
   sequence by itself before handing over to the reveal scene.       */

/* ---------------- MENU ---------------- */
const menu = document.getElementById('menu');
const setMenu = open => {
  menu.classList.toggle('open', open);
  document.getElementById('menuBtn').setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
};
document.getElementById('menuBtn').addEventListener('click', () => setMenu(true));
document.getElementById('menuClose').addEventListener('click', () => setMenu(false));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

/* ---------------- ENVIRONMENT ENGINE ----------------
   Two fully independent systems, one active at a time:
   · winter  — progressive snowfall + cold frost layer
   · autumn  — gentle rain + falling leaves + misty depth
   Switching stops, clears and cleans up the other.
   Scroll progress continuously adjusts intensity.      */
const Env = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const snowCv = document.getElementById('snow');
  const autCv = document.getElementById('autumn');
  const sctx = snowCv.getContext('2d');
  const actx = autCv.getContext('2d');
  let mode = null, raf = 0, W = 0, H = 0, DPR = 1, t = 0, progress = 0;
  let flakes = [], drops = [], leaves = [];

  const LEAF_COLORS = ['#b87343', '#a65f48', '#8a5a3c', '#85866c', '#6e5a44'];
  const SNOW_LAYERS = [
    { share:.5,  r:[.8,1.5],  s:[.16,.32], o:.4,  from:0    }, // far — always falling
    { share:.32, r:[1.3,2.3], s:[.34,.6],  o:.55, from:.08  }, // mid — fades in early
    { share:.18, r:[2.4,3.6], s:[.62,1.0], o:.9,  from:.42  }, // near — appears mid-story
  ];

  function resize(){
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth * DPR; H = innerHeight * DPR;
    for (const cv of [snowCv, autCv]){
      cv.width = W; cv.height = H;
      cv.style.width = innerWidth+'px'; cv.style.height = innerHeight+'px';
    }
    flakes = []; drops = []; leaves = [];
    if (mode === 'winter'){
      const total = Math.min(150, Math.max(70, Math.round(innerWidth/6)));
      SNOW_LAYERS.forEach((L, li) => {
        for (let i=0; i<Math.round(total*L.share); i++) flakes.push({
          x: Math.random()*W, y: Math.random()*H,
          r: (L.r[0]+Math.random()*(L.r[1]-L.r[0]))*DPR,
          s: (L.s[0]+Math.random()*(L.s[1]-L.s[0]))*DPR,
          o: L.o*(.55+Math.random()*.45), ph: Math.random()*Math.PI*2, layer: li,
        });
      });
    }
    if (mode === 'autumn'){
      // rain: fine, quiet, visible from the very top
      const nRain = Math.min(110, Math.max(46, Math.round(innerWidth/9)));
      for (let i=0; i<nRain; i++) drops.push({
        x: Math.random()*W, y: Math.random()*H,
        len: (9+Math.random()*10)*DPR,
        s: (6+Math.random()*3.5)*DPR,
        a: .5+Math.random()*.5,
      });
      // leaves: sparse up top, more life as the story unfolds (tier 1 fades in)
      const nLeaf = Math.min(16, Math.max(9, Math.round(innerWidth/90)));
      for (let i=0; i<nLeaf; i++) leaves.push({
        x: Math.random()*W, y: Math.random()*H,
        r: (3.2+Math.random()*3.4)*DPR,
        s: (.4+Math.random()*.5)*DPR,
        rot: Math.random()*Math.PI*2, rs: (Math.random()-.5)*.02,
        ph: Math.random()*Math.PI*2,
        c: LEAF_COLORS[i % LEAF_COLORS.length],
        tier: i < 6 ? 0 : 1,
      });
    }
  }

  // scroll progress via rAF-throttled flag (no work inside the scroll handler)
  let scrollDirty = true;
  addEventListener('scroll', () => { scrollDirty = true; }, { passive:true });
  function updateProgress(){
    const max = document.documentElement.scrollHeight - innerHeight;
    progress = max > 0 ? Math.min(1, Math.max(0, scrollY/max)) : 0;
    const eased = Math.pow(progress, .75);
    document.getElementById('cold').style.opacity = (eased*.9).toFixed(3);
    scrollDirty = false;
  }

  function drawWinter(){
    if (scrollDirty) updateProgress();
    t += .008;
    sctx.clearRect(0,0,W,H);
    const flakeRGB = getComputedStyle(document.documentElement).getPropertyValue('--flake').trim() || '232,236,244';
    const speed = 1 + progress*.5;
    for (const f of flakes){
      const L = SNOW_LAYERS[f.layer];
      // snow is clearly visible at the very top, then deepens with scroll
      const la = f.layer === 0 ? 1
        : Math.min(1, Math.max(0, (progress - L.from) / .38));
      if (la <= 0.01) continue;
      f.y += f.s * speed;
      f.x += Math.sin(t*2 + f.ph) * .35 * (f.layer+1);
      if (f.y > H+4){ f.y = -6; f.x = Math.random()*W; }
      if (f.x > W+4) f.x = -4; else if (f.x < -4) f.x = W+4;
      sctx.globalAlpha = f.o * la;
      sctx.beginPath(); sctx.arc(f.x, f.y, f.r, 0, 7);
      sctx.fillStyle = `rgb(${flakeRGB})`; sctx.fill();
    }
    sctx.globalAlpha = 1;
    if (mode === 'winter' && !reduced) raf = requestAnimationFrame(drawWinter);
  }

  function drawAutumn(){
    if (scrollDirty) updateProgress();
    t += .008;
    actx.clearRect(0,0,W,H);
    // gentle rain — visible from the top, quietly deepening with scroll
    const rainA = .34 + progress*.3;
    const rainSpd = 1 + progress*.45;
    actx.lineCap = 'round';
    actx.lineWidth = Math.max(1, .8*DPR);
    actx.strokeStyle = 'rgba(137,150,155,1)';
    for (const d of drops){
      d.y += d.s * rainSpd; d.x += d.s * .16 * rainSpd;
      if (d.y > H+12){ d.y = -14; d.x = Math.random()*W; }
      if (d.x > W+10) d.x = -8;
      actx.globalAlpha = rainA * d.a;
      actx.beginPath();
      actx.moveTo(d.x, d.y);
      actx.lineTo(d.x + d.len*.18, d.y + d.len);
      actx.stroke();
    }
    // falling leaves — muted burnt orange, brown and olive, soft tumbling
    const leafA = .55 + progress*.45;
    for (const l of leaves){
      l.y += l.s * (1 + progress*.5);
      l.rot += l.rs;
      l.x += Math.sin(t*1.6 + l.ph) * 1.1 * DPR;
      if (l.y > H+16){ l.y = -18; l.x = Math.random()*W; }
      if (l.x > W+16) l.x = -14; else if (l.x < -16) l.x = W+14;
      const a = l.tier === 0 ? leafA
        : leafA * Math.min(1, Math.max(0, (progress - .06) / .5));
      if (a <= .02) continue;
      actx.save();
      actx.translate(l.x, l.y);
      actx.rotate(l.rot);
      actx.globalAlpha = Math.min(.9, a);
      actx.fillStyle = l.c;
      actx.beginPath();
      actx.ellipse(0, 0, l.r, l.r*.42, 0, 0, 7);
      actx.fill();
      actx.restore();
    }
    actx.globalAlpha = 1;
    if (mode === 'autumn' && !reduced) raf = requestAnimationFrame(drawAutumn);
  }

  function start(m){
    stop();
    mode = m;
    resize();
    updateProgress();
    if (!reduced){
      if (m === 'winter') raf = requestAnimationFrame(drawWinter);
      else if (m === 'autumn') raf = requestAnimationFrame(drawAutumn);
    } else {
      // one quiet static frame for atmosphere, no animation loop
      if (m === 'winter') drawWinter();
      else if (m === 'autumn') drawAutumn();
    }
  }

  function stop(){
    cancelAnimationFrame(raf); raf = 0;
    mode = null;
    flakes = []; drops = []; leaves = [];
    sctx.clearRect(0, 0, snowCv.width, snowCv.height);
    actx.clearRect(0, 0, autCv.width, autCv.height);
  }

  addEventListener('resize', () => { if (mode) resize(); });
  return { start, stop };
})();

/* ---------------- MUSIC — optional generated ambient ---------------- */
(() => {
  const btn = document.getElementById('musicBtn');
  let ctxA = null, master = null, on = false;
  function build(){
    ctxA = new (window.AudioContext||window.webkitAudioContext)();
    master = ctxA.createGain(); master.gain.value = 0;
    const lp = ctxA.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=700; lp.Q.value=.4;
    master.connect(lp); lp.connect(ctxA.destination);
    [110, 164.81, 220, 277.18].forEach((f,i) => {
      const o = ctxA.createOscillator(); o.type = i<2 ? 'sine' : 'triangle';
      o.frequency.value = f * (1 + (i%2 ? .002 : -.002));
      const g = ctxA.createGain(); g.gain.value = .05/(i+1);
      const lfo = ctxA.createOscillator(); lfo.frequency.value = .05 + i*.017;
      const lg = ctxA.createGain(); lg.gain.value = .02/(i+1);
      lfo.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(master); o.start(); lfo.start();
    });
  }
  btn.addEventListener('click', () => {
    if (!ctxA) build();
    if (ctxA.state === 'suspended') ctxA.resume();
    on = !on;
    master.gain.cancelScheduledValues(ctxA.currentTime);
    master.gain.linearRampToValueAtTime(on ? .5 : 0, ctxA.currentTime + 1.8);
    btn.classList.toggle('playing', on);
    btn.setAttribute('aria-pressed', on);
  });
})();

/* ---------------- SCROLL REVEALS ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
}), { threshold:.18 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---------------- GIFT / REVEAL SCENE ----------------
   One reusable black cinematic layer with two modes:
   · 'intro' — entry flow: welcome → reveal → "There's More..." → homepage
   · 'gift'  — reserved for the future homepage gift redesign (close X)
   One sequential show timeline, one stage at a time:
   number18 → numberTransform (slow 8↑ / 9↓) → number19 (verified)
   → birthdayMessageTyping → birthdayRain → continuationDelay (5s)
   → continuationVisible.
   Every timeout is tracked and cancelled on exit, every await is
   invalidated by a run id, the swap duration drives the CSS through
   --swap-dur (single source of truth), and the outgoing digit is
   deterministically disabled after the swap so the final frame can
   only ever be a clean "19" — never 8 + 9.
   Background music is never touched: no audio element lives here.     */
const GiftScene = (() => {
  const scene = document.getElementById('giftScene'),
        num = document.getElementById('giftNum'),
        msgEl = document.getElementById('giftMsg'),
        phrasesEl = document.getElementById('giftPhrases'),
        moreBtn = document.getElementById('giftMore'),
        closeBtn = document.getElementById('giftClose'),
        oldDigit = num.querySelector('.digit-old');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = GIFT.timing;

  let active = false, mode = null, runId = 0, spawnT = 0, resetT = 0;
  let prevFocus = null, scrollY0 = 0, onEnter = null, onStage = null;

  /* every timeout is tracked so cleanup can cancel all of them at once */
  const pending = new Set();
  const sleep = ms => new Promise(res => {
    const t = setTimeout(() => { pending.delete(t); res(); }, ms);
    pending.add(t);
  });
  function cancelPending(){ pending.forEach(clearTimeout); pending.clear(); }
  function report(s){ if (onStage) onStage(s); }

  /* --- deterministic digit states ------------------------------------
     The swap duration is written here and read by the CSS through
     --swap-dur, so JS timing and the CSS transition can never drift. */
  function setSwapDuration(){
    num.style.setProperty('--swap-dur', T.digitSwap + 'ms');
  }
  /* reset both digits to the exact "18" start state with transitions
     disabled — the start frame is always identical, nothing animates */
  function resetDigits(){
    setSwapDuration();
    oldDigit.hidden = false;
    oldDigit.style.visibility = '';
    num.classList.add('no-anim');
    num.dataset.stage = '18';
    num.setAttribute('aria-label', '18');
    requestAnimationFrame(() => requestAnimationFrame(() => num.classList.remove('no-anim')));
  }
  /* after the swap: verify only "1" and "9" are visible — the outgoing
     digit is taken out of layout/paint and the incoming 9 is locked to
     its exact final transform so a late timer or interrupted transition
     can never leave 8 + 9 both on screen */
  function ensureFinalNumber(){
    oldDigit.hidden = true;
    oldDigit.style.visibility = 'hidden';
    num.setAttribute('aria-label', '19');
  }

  /* --- the one sequential show timeline -------------------------------
     No stage starts before its predecessor completes; each stage runs
     exactly once per open; every await dies with the run id.         */
  async function run(id){
    report('number18');
    resetDigits();
    if (reduced){
      /* reduced motion: identical stage order and final content,
         movement replaced by immediate states and short holds */
      await sleep(T.initialHold); if (id !== runId) return;
      report('numberTransform');
      num.dataset.stage = 'swap';                     // start + final state, no travel
      num.dataset.stage = '19';
      ensureFinalNumber();
      report('number19');
      await sleep(900); if (id !== runId) return;
      report('birthdayMessageTyping');
      msgEl.classList.remove('typing');
      msgEl.textContent = GIFT.message[state.lang] || GIFT.message.en;
      await sleep(900); if (id !== runId) return;
      report('birthdayRain');                         // stage kept; phrases are movement
      report('continuationDelay');
      await sleep(T.moreDelay); if (id !== runId) return;
      report('continuationVisible');
      if (mode === 'intro') moreBtn.classList.add('show');
      return;
    }
    await sleep(T.initialHold); if (id !== runId) return;
    /* --- the slow, synchronized 8↑ / 9↓ transformation --- */
    report('numberTransform');
    num.dataset.stage = 'swap';                       // both digits travel together, 6s
    await sleep(T.digitSwap); if (id !== runId) return;
    /* --- settled 19 — the old digit is disabled by the CSS final state --- */
    report('number19');
    num.dataset.stage = '19';
    ensureFinalNumber();
    await sleep(T.settle + T.msgDelay); if (id !== runId) return;
    /* --- icy typewriter message --- */
    report('birthdayMessageTyping');
    await typeMessage(id); if (id !== runId) return;
    /* --- multilingual wishes --- */
    await sleep(T.rainDelay); if (id !== runId) return;
    startRain(id);
    report('birthdayRain');                           // the 5s continuation clock starts HERE
    /* --- continuation, exactly 5s after the rain actually starts --- */
    report('continuationDelay');
    await sleep(T.moreDelay); if (id !== runId) return;
    report('continuationVisible');
    if (mode === 'intro') moreBtn.classList.add('show');
  }

  async function typeMessage(id){
    const text = GIFT.message[state.lang] || GIFT.message.en;
    const tp = T.typing, base = 1000 / tp.cps;
    msgEl.textContent = '';
    msgEl.classList.add('typing');
    for (let i = 0; i < text.length; i++){
      if (id !== runId) return;
      if (document.hidden){ await sleep(240); i--; continue; }  // wait quietly, resume later
      msgEl.textContent = text.slice(0, i + 1);
      if (i === text.length - 1) break;                         // hold starts on the final char
      const ch = text[i];
      const pause = /[.!?…،؛:,]/.test(ch) ? tp.punctuationPause * (.7 + Math.random() * .6) : 0;
      await sleep(base * (1 + (Math.random() - .5) * 2 * tp.variance) + pause);
    }
    if (id !== runId) return;
    msgEl.classList.remove('typing');
  }

  /* --- falling multilingual wishes — lively but delicate rain --- */
  function startRain(id){
    if (reduced) return;
    (function spawn(){
      if (id !== runId) return;
      if (!document.hidden && phrasesEl.childElementCount < T.maxActive) spawnPhrase();
      const [a, b] = T.phraseEvery;
      spawnT = setTimeout(spawn, a + Math.random() * (b - a));
    })();
  }
  function spawnPhrase(){
    const s = document.createElement('span');
    s.className = 'gift-phrase';
    s.dir = 'auto';                                   // each language keeps its direction
    s.textContent = GIFT.phrases[Math.floor(Math.random() * GIFT.phrases.length)];
    s.style.cssText = `left:${(3 + Math.random() * 90).toFixed(1)}%;` +
      `font-size:${(13 + Math.random() * 19).toFixed(1)}px;` +
      `--dur:${(T.phraseFall[0] + Math.random() * (T.phraseFall[1] - T.phraseFall[0])).toFixed(2)}s;` + // brisk, readable descent
      `--drift:${((Math.random() - .5) * 110).toFixed(0)}px;` +
      `--rot0:${((Math.random() - .5) * 9).toFixed(1)}deg;` +
      `--rot1:${((Math.random() - .5) * 15).toFixed(1)}deg;` +
      `--op:${(.24 + Math.random() * .18).toFixed(2)};`;
    s.addEventListener('animationend', () => s.remove(), { once: true });
    phrasesEl.appendChild(s);                         // capped by maxActive — no DOM growth
  }
  function stopRain(){
    clearTimeout(spawnT); spawnT = 0;
    phrasesEl.textContent = '';                       // remove all generated elements
  }

  /* --- open / close --- */
  function open(m, opts = {}){
    if (active) return false;                         // never two experiences
    active = true; mode = m;
    onEnter = opts.onEnter || null;
    onStage = opts.onStage || null;
    prevFocus = document.activeElement;
    scrollY0 = window.scrollY;
    clearTimeout(resetT); resetT = 0;                 // a pending reset can never race a new show
    cancelPending();                                  // no leftovers from any previous run
    runId++;                                          // invalidate anything still pending
    msgEl.textContent = ''; msgEl.classList.remove('typing');
    moreBtn.classList.remove('show');
    phrasesEl.textContent = '';
    closeBtn.classList.toggle('show', m === 'gift');  // discreet X only in gift mode
    scene.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => scene.classList.add('open')));
    document.body.style.overflow = 'hidden';          // homepage stays behind & unreachable
    scene.focus({ preventScroll: true });
    if (m === 'gift'){
      addEventListener('keydown', esc);
      setTimeout(() => closeBtn.focus({ preventScroll: true }), 60);
    }
    run(++runId);                                     // exactly one timeline per open
    return true;
  }
  function close(enter){
    if (!active) return;
    active = false; runId++;                          // invalidates every pending await
    stopRain();
    cancelPending();
    removeEventListener('keydown', esc);
    scene.classList.remove('open');
    document.body.style.overflow = '';
    const go = enter === true && onEnter;
    clearTimeout(resetT);
    resetT = setTimeout(() => {                       // after the fade-out finishes
      scene.hidden = true;
      resetDigits();                                  // deterministic 18 start state for next time
      msgEl.textContent = '';
      moreBtn.classList.remove('show');
    }, 1000);
    if (go) onEnter(); else window.scrollTo(0, scrollY0);
    if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
  }
  const esc = e => { if (e.key === 'Escape') close(false); };

  /* the button only exists as clickable while .show is set, and close()
     flips `active` first — repeated clicks can never double-transition */
  moreBtn.addEventListener('click', () => { if (active && mode === 'intro') close(true); });
  closeBtn.addEventListener('click', () => close(false));
  /* pause falling phrases while the tab is hidden */
  document.addEventListener('visibilitychange', () => {
    if (active) scene.classList.toggle('paused', document.hidden);
  });

  return { open, close };
})();

/* ---------------- ENTRY EXPERIENCE — the single state machine ----------------
   One predictable lifecycle for the whole introduction:

   welcomeTyping → welcomeHold → welcomeFadeOut
   → number18 → numberTransform → number19
   → birthdayMessageTyping → birthdayRain → continuationDelay
   → continuationVisible → homepage

   The welcome screen is fully automatic: the message types itself,
   holds exactly 5s after the final character, fades out and hands
   over to the reveal. No stage starts before its predecessor ends;
   every timeout is tracked and cancelled; the homepage stays visually
   and interactively locked (main opacity 0 + scene overlay) until the
   final continuation.                                                            */
const IntroExperience = (() => {
  const welcome = document.getElementById('intro');
  const content = welcome.querySelector('.intro-content');
  const titleEl = document.getElementById('introTitle');
  const subEl = document.getElementById('introSub');
  const W = INTRO.welcome;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stage = 'idle', runId = 0;

  /* every timeout is tracked so a restart can cancel all of them */
  const pending = new Set();
  const sleep = ms => new Promise(res => {
    const t = setTimeout(() => { pending.delete(t); res(); }, ms);
    pending.add(t);
  });
  function cancelPending(){ pending.forEach(clearTimeout); pending.clear(); }
  function setStage(s){ stage = s; }

  /* --- stage: welcomeTyping — icy char-by-char, no interaction needed --- */
  async function typeWelcome(id){
    const text = (I18N[state.lang] || I18N.en).welcomeTitle;
    if (reduced){ titleEl.textContent = text; subEl.classList.add('show'); return; }
    titleEl.classList.add('typing');
    const base = 1000 / W.typeCps;
    for (let i = 0; i < text.length; i++){
      if (id !== runId) return;
      if (document.hidden){ await sleep(260); i--; continue; }  // tab hidden: wait quietly
      titleEl.textContent = text.slice(0, i + 1);
      if (i === text.length - 1) break;                        // hold is measured from the final char
      const ch = text[i];
      const pause = /[.!?…،؛:,]/.test(ch) ? W.punctuationPause * (.7 + Math.random() * .6) : 0;
      await sleep(base * (1 + (Math.random() - .5) * 2 * W.variance) + pause);
    }
    if (id !== runId) return;
    titleEl.classList.remove('typing');
  }

  /* --- the one sequential timeline of the whole introduction --- */
  async function play(){
    if (stage !== 'idle') return false;               // exactly one run at a time
    const id = ++runId;
    cancelPending();                                  // no leftovers from an interrupted run
    setStage('welcomeTyping');
    content.classList.remove('leaving');
    titleEl.classList.remove('typing');
    subEl.classList.remove('show');
    titleEl.textContent = reduced ? (I18N[state.lang] || I18N.en).welcomeTitle : '';
    await sleep(W.typeDelay); if (id !== runId) return false;
    await typeWelcome(id); if (id !== runId) return false;
    /* welcomeHold — exactly 5s measured from the final character */
    setStage('welcomeHold');
    await sleep(W.subDelay); if (id !== runId) return false;
    subEl.classList.add('show');                      // subtitle joins during the hold
    await sleep(W.holdMs - W.subDelay); if (id !== runId) return false;
    /* welcomeFadeOut — the text first, then the screen itself */
    setStage('welcomeFadeOut');
    content.classList.add('leaving');
    await sleep(W.textFadeMs); if (id !== runId) return false;
    welcome.classList.add('opening');                 // cinematic iris exit (CSS 1.2s)
    await sleep(W.screenFadeMs); if (id !== runId) return false;
    welcome.classList.add('hidden');                  // can never remain visible
    /* hand over — GiftScene reports every following stage back here */
    GiftScene.open('intro', { onEnter: enterHome, onStage: setStage });
    return true;
  }

  function enterHome(){                               // continuationVisible → homepage
    if (stage === 'homepage') return;
    setStage('homepage');
    markIntroSessionDone();
    document.body.classList.add('revealed');
  }
  function enterHomeInstant(){                        // session-skip path
    cancelPending(); runId++;
    setStage('homepage');
    welcome.classList.add('hidden');
    document.body.classList.add('revealed');
  }
  /* future replay hook — window.AStoryIntro.replay(); no visible UI */
  function replay(){
    if (stage !== 'homepage' || !welcome.isConnected) return false;
    cancelPending(); runId++;
    setStage('idle');
    window.scrollTo(0, 0);
    document.body.classList.remove('revealed');
    welcome.classList.remove('opening', 'hidden');
    play();
    return true;
  }
  return { play, enterHome, enterHomeInstant, replay, get stage(){ return stage; } };
})();
window.AStoryIntro = IntroExperience;

/* ---------------- FINAL · BIRTHDAY GIFT GUESS ----------------
   Always Persian / RTL, independent of the site language.
   One sequential state machine:
   idle → opening → guessing → correct/incorrect → exitTransition
   → finalMessage → closing → idle.
   The full-screen black fades in with snow; all timers are tracked and
   cancelled on close. The homepage music is never touched. */
const GiftGuess = (() => {
  const trigger = document.getElementById('giftGuessOpen');
  const overlay = document.getElementById('giftGuessOverlay');
  const snowCanvas = document.getElementById('ggSnow');
  const sctx = snowCanvas.getContext('2d');
  const panel = document.getElementById('ggPanel');
  const guessView = document.getElementById('ggGuessView');
  const resultView = document.getElementById('ggResultView');
  const finalView = document.getElementById('ggFinalView');
  const form = document.getElementById('ggForm');
  const input = document.getElementById('ggInput');
  const submit = document.getElementById('ggSubmit');
  const hint = document.getElementById('ggHint');
  const resultText = document.getElementById('ggResultText');
  const exitBtn = document.getElementById('ggExit');
  const xBtn = document.getElementById('ggX');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D = { open: reduced ? 80 : 750, exit: reduced ? 80 : 650, close: reduced ? 80 : 700 };

  const CORRECT_TEXT = 'واقعاً سربلندم کردی! معلوم شد خوب حواست هست. قطعاً بهتر از من کادوی بهتری وجود نخواهد داشت، درستهههههه؟ کادوی امسال تو منمممم... مننننن... مننننننننننننننن!';
  const WRONG_TEXT = 'واقعاً متأسفم! یعنی می‌گی کادوی امسالت من نیستم هااااا... ولی باید بدونی که کادوی امسالت منم و کادوی هر سالت هم خواهم بود، فهمستی جوجهه؟';
  const NAME_ANSWERS = new Set(['امیرو', 'امیررضا']);

  let state = 'idle', transitionT = 0, finalT = 0, focusT = 0;
  let prevFocus = null, prevOverflow = '', scrollY0 = 0;

  /* Persian/Arabic variants, diacritics, ZWNJ and spacing are folded
     before matching; the names are compared compacted so «امیر رضا»
     also works, while «تو» is only accepted as a standalone token. */
  function normalize(value){
    return value
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[يى]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
      .replace(/[\u200c\u200d\u200e\u200f\u202a-\u202e]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function isCorrect(norm){
    if (NAME_ANSWERS.has(norm.replace(/\s+/g, ''))) return true;
    return norm.split(/[^\p{L}\p{M}\p{N}]+/u).includes('تو');
  }

  function clearTimers(){
    clearTimeout(transitionT); transitionT = 0;
    clearTimeout(finalT); finalT = 0;
    clearTimeout(focusT); focusT = 0;
  }
  function setState(s){ state = s; overlay.dataset.state = s; }

  /* Pre-rendered soft flakes drawn on canvas; depth layers give a gentle
     parallax fall with sway. Reduced motion shows a still snowfield. */
  const flakes = (() => {
    const out = [];
    for (let s = 0; s < 3; s++){
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const g = c.getContext('2d');
      const soft = [0.52, 0.32, 0.16][s];
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(soft, 'rgba(255,255,255,.86)');
      grad.addColorStop(soft + (1 - soft) * 0.5, 'rgba(255,255,255,.26)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
      out.push(c);
    }
    return out;
  })();
  let snow = [], snowRaf = 0, snowW = 0, snowH = 0, snowT = 0, snowLast = 0;

  function buildSnow(){
    const count = Math.max(55, Math.min(190, Math.round(snowW * snowH / 7800)));
    snow = Array.from({ length: count }, () => {
      const z = Math.pow(Math.random(), 1.35);
      return {
        x: Math.random() * snowW,
        y: Math.random() * snowH,
        r: 0.7 + z * 4.2,
        vy: 14 + z * 42,
        sway: 6 + z * 22,
        freq: 0.22 + Math.random() * 0.38,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.28 + z * 0.64,
        sprite: z > 0.72 ? 2 : z > 0.35 ? 1 : 0,
      };
    }).sort((a, b) => a.z - b.z);
  }
  function resizeSnow(){
    if (overlay.hidden) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    snowW = innerWidth; snowH = innerHeight;
    snowCanvas.width = Math.round(snowW * dpr);
    snowCanvas.height = Math.round(snowH * dpr);
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildSnow();
    if (reduced) drawSnow(0, true);
  }
  function drawSnow(dt, still){
    sctx.clearRect(0, 0, snowW, snowH);
    if (!still) snowT += dt;
    const wind = still ? 0 : Math.sin(snowT * 0.16) * 7 + Math.sin(snowT * 0.07 + 1.4) * 4;
    for (const f of snow){
      if (!still){
        f.y += f.vy * dt;
        if (f.y - f.r * 2 > snowH){
          f.y = -f.r * 2;
          f.x = Math.random() * snowW;
        }
        f.x += (wind * (0.35 + f.r * 0.135) +
          Math.cos(snowT * f.freq + f.phase) * f.sway * 0.35) * dt;
        if (f.x < -f.r * 2) f.x += snowW + f.r * 4;
        else if (f.x > snowW + f.r * 2) f.x -= snowW + f.r * 4;
      }
      const size = f.r * 4;
      const dx = f.x + Math.sin(snowT * f.freq + f.phase) * f.sway - size / 2;
      sctx.globalAlpha = f.alpha;
      sctx.drawImage(flakes[f.sprite], dx, f.y - size / 2, size, size);
    }
    sctx.globalAlpha = 1;
  }
  function snowFrame(t){
    snowRaf = 0;
    if (state === 'idle' || state === 'closing' || overlay.hidden) return;
    const dt = Math.min(0.05, snowLast ? (t - snowLast) / 1000 : 0.016);
    snowLast = t;
    drawSnow(dt, false);
    snowRaf = requestAnimationFrame(snowFrame);
  }
  function stopSnow(){
    if (snowRaf) cancelAnimationFrame(snowRaf);
    snowRaf = 0;
  }
  function startSnow(){
    stopSnow();
    snowT = 0; snowLast = 0;
    resizeSnow();
    if (reduced) drawSnow(0, true);
    else snowRaf = requestAnimationFrame(snowFrame);
  }
  function resetViews(){
    guessView.hidden = false;
    resultView.hidden = true;
    resultText.textContent = '';
    finalView.hidden = true;
    finalView.classList.remove('is-in');
    panel.hidden = true;
    panel.classList.remove('is-in', 'is-leaving');
    xBtn.hidden = true;
    exitBtn.disabled = false;
    submit.disabled = false;
    input.disabled = false;
    input.value = '';
    hint.textContent = '';
    overlay.classList.remove('is-open', 'is-closing');
    overlay.dataset.state = 'idle';
  }

  function open(){
    if (state !== 'idle') return;
    prevFocus = document.activeElement;
    scrollY0 = window.scrollY;
    prevOverflow = document.body.style.overflow;
    window.scrollTo({ top: scrollY0, left: 0, behavior: 'instant' }); // stop any ongoing smooth scroll
    clearTimers();
    resetViews();
    overlay.hidden = false;
    void overlay.offsetWidth;                         // commit the transparent start
    overlay.classList.add('is-open');
    setState('opening');
    startSnow();
    document.body.style.overflow = 'hidden';
    addEventListener('keydown', onKey);
    addEventListener('resize', onResize);
    transitionT = setTimeout(() => {
      if (state !== 'opening') return;
      setState('guessing');
      panel.hidden = false;
      requestAnimationFrame(() => panel.classList.add('is-in'));
      focusT = setTimeout(() => {
        if (state === 'guessing') input.focus({ preventScroll: true });
      }, reduced ? 0 : 220);
    }, D.open);
  }

  function renderResult(correct){
    resultText.textContent = '';
    if (!correct){ resultText.textContent = WRONG_TEXT; return; }
    const at = CORRECT_TEXT.lastIndexOf('منننن');
    if (at < 0){ resultText.textContent = CORRECT_TEXT; return; }
    resultText.appendChild(document.createTextNode(CORRECT_TEXT.slice(0, at)));
    const em = document.createElement('span');
    em.className = 'gg-em';
    em.textContent = CORRECT_TEXT.slice(at);
    resultText.appendChild(em);
  }
  function showResult(correct){
    renderResult(correct);
    resultView.classList.toggle('is-correct', correct);
    resultView.classList.toggle('is-incorrect', !correct);
    guessView.hidden = true;
    resultView.hidden = false;
    setState(correct ? 'correct' : 'incorrect');
    focusT = setTimeout(() => {
      if (state === 'correct' || state === 'incorrect') exitBtn.focus({ preventScroll: true });
    }, reduced ? 0 : 450);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (state !== 'guessing') return;                 // no second submission
    const norm = normalize(input.value);
    if (!norm){
      hint.textContent = 'یه حدس بنویس تا ببینیم...';
      input.focus({ preventScroll: true });
      return;
    }
    hint.textContent = '';
    input.disabled = true;
    submit.disabled = true;
    showResult(isCorrect(norm));
  });

  function beginExit(){
    if (state !== 'correct' && state !== 'incorrect') return;
    setState('exitTransition');
    exitBtn.disabled = true;
    panel.classList.add('is-leaving');
    transitionT = setTimeout(() => {
      if (state !== 'exitTransition') return;
      panel.hidden = true;
      panel.classList.remove('is-in', 'is-leaving');
      finalView.hidden = false;
      requestAnimationFrame(() => finalView.classList.add('is-in'));
      xBtn.hidden = false;
      setState('finalMessage');
      finalView.focus({ preventScroll: true });
      finalT = setTimeout(close, 10000);              // one 10s timer, from first paint
    }, D.exit);
  }
  exitBtn.addEventListener('click', beginExit);
  xBtn.addEventListener('click', () => { if (state === 'finalMessage') close(); });

  function onKey(e){
    if (e.key !== 'Escape') return;
    if (state === 'guessing' || state === 'finalMessage'){
      e.preventDefault();
      close();
    }
  }
  function onResize(){
    if (state !== 'idle') resizeSnow();
  }

  function close(){
    if (state === 'idle' || state === 'closing') return;
    clearTimers();
    stopSnow();
    setState('closing');
    overlay.classList.add('is-closing');
    overlay.classList.remove('is-open');
    transitionT = setTimeout(() => {
      overlay.hidden = true;
      document.body.style.overflow = prevOverflow;
      window.scrollTo({ top: scrollY0, left: 0, behavior: 'instant' });
      resetViews();
      setState('idle');
      removeEventListener('keydown', onKey);
      removeEventListener('resize', onResize);
      if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
    }, D.close);
  }

  trigger.addEventListener('click', open);
  return { open, close, get state(){ return state; } };
})();
window.AStoryGiftGuess = GiftGuess;

/* ---------------- ROUTER — home <-> playlist, no reload ----------------
   The audio element lives outside both views, so navigation never
   remounts or resets it. Home scroll position is preserved.
   Route changes run through a time-travel warp (reduced motion skips it). */
(() => {
  let homeScroll = 0, booted = false, traveling = false, pending = null;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setRoute(pl){
    if (pl){
      if (booted) LetterUI.cancel(); // letter not yet created at initial load
      homeScroll = window.scrollY;
      document.body.classList.add('route-playlist');
      window.scrollTo(0, 0);
      StoryScroll.refresh();
    } else {
      document.body.classList.remove('route-playlist');
      window.scrollTo(0, homeScroll);
      StoryScroll.refresh();
    }
  }

  function applyRoute(){
    const pl = location.hash === '#playlist';
    const was = document.body.classList.contains('route-playlist');
    if (!booted){ setRoute(pl); return; }
    if (traveling){ pending = pl; return; }
    if (pl === was) return;
    if (reduced){ setRoute(pl); return; }

    traveling = true;
    document.body.classList.add('time-traveling');
    setTimeout(() => {
      setRoute(pl);
      document.body.classList.remove('time-traveling');
      const view = pl ? document.getElementById('playlistView') : document.querySelector('main');
      view.classList.remove('tw-entering');
      void view.offsetWidth;
      view.classList.add('tw-entering');
      setTimeout(() => {
        view.classList.remove('tw-entering');
        traveling = false;
        if (pending !== null){
          const want = pending; pending = null;
          if (want !== document.body.classList.contains('route-playlist')){
            applyRoute();
          }
        }
      }, 640);
    }, 440);
  }
  addEventListener('hashchange', applyRoute);
  applyRoute();
  booted = true;
})();

/* ---------------- AUDIO UI SYNC REGISTRY ---------------- */
const AudioUI = {
  fns: [],
  subscribe(f){ this.fns.push(f); f(); },
  sync(){ this.fns.forEach(f => f()); },
};

/* ---------------- GLOBAL AUDIO MANAGER ----------------
   ONE <audio> instance for the whole site. Survives route changes,
   theme switches and the letter animation. Track + position persisted. */
const AudioManager = (() => {
  const el = new Audio();
  el.preload = 'metadata';
  const LS = 'asay-audio';
  const st = { idx: -1, playing: false, shuffle: false, repeat: 'off', vol: .8, available: TRACKS.map(() => true) };
  let saveT = 0;

  const fmt = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0'); };
  const title = t => t.title[state.lang] || t.title.en;
  const artist = t => t.artist[state.lang] || t.artist.en;

  function save(){
    try { localStorage.setItem(LS, JSON.stringify({ idx: st.idx, time: el.currentTime || 0, shuffle: st.shuffle, repeat: st.repeat, vol: st.vol })); } catch(e){}
  }
  function restore(){
    let s = null;
    try { s = JSON.parse(localStorage.getItem(LS)); } catch(e){}
    el.volume = st.vol;
    if (s && Number.isInteger(s.idx) && s.idx >= 0 && s.idx < TRACKS.length){
      st.idx = s.idx;
      st.shuffle = !!s.shuffle;
      st.repeat = (s.repeat === 'one' || s.repeat === 'all') ? s.repeat : 'off';
      if (typeof s.vol === 'number'){ st.vol = s.vol; el.volume = s.vol; }
      el.src = TRACKS[st.idx].src;
      // restore paused at last position; playback only on user action
      el.addEventListener('loadedmetadata', () => {
        if (s.time > 0 && s.time < el.duration - 1) el.currentTime = s.time;
        AudioUI.sync();
      }, { once: true });
    }
  }
  function setMeta(){
    if (!('mediaSession' in navigator) || st.idx < 0) return;
    const t = TRACKS[st.idx];
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: title(t), artist: artist(t), album: 'A Story About You',
        artwork: t.art ? [{ src: t.art, sizes: '512x512', type: 'image/jpeg' }] : [],
      });
    } catch(e){}
  }
  function load(i, autoplay){
    if (!TRACKS.length) return;
    st.idx = ((i % TRACKS.length) + TRACKS.length) % TRACKS.length;
    el.src = TRACKS[st.idx].src;
    st.playing = false;
    setMeta();
    if (autoplay) play(); else AudioUI.sync();
    save();
  }
  function play(){
    if (st.idx < 0){ load(0, true); return; }
    el.play().then(() => { st.playing = true; AudioUI.sync(); setMeta(); })
             .catch(() => { st.playing = false; AudioUI.sync(); });
  }
  function pause(){ el.pause(); st.playing = false; AudioUI.sync(); save(); }
  function toggle(){ st.playing ? pause() : play(); }
  function nextIdx(dir){
    if (TRACKS.length < 2) return st.idx;
    if (st.shuffle){ let n; do { n = Math.floor(Math.random()*TRACKS.length); } while (n === st.idx); return n; }
    return st.idx + dir;
  }
  function next(autoplay = true){ load(nextIdx(1), autoplay); }
  function prev(){
    if (el.currentTime > 3){ el.currentTime = 0; AudioUI.sync(); return; }
    load(nextIdx(-1), st.playing);
  }
  function setVolume(v){ st.vol = Math.min(1, Math.max(0, v)); el.volume = st.vol; save(); AudioUI.sync(); }
  function toggleShuffle(){ st.shuffle = !st.shuffle; save(); AudioUI.sync(); }
  function cycleRepeat(){ st.repeat = st.repeat === 'off' ? 'all' : st.repeat === 'all' ? 'one' : 'off'; save(); AudioUI.sync(); }

  el.addEventListener('play', () => {
    st.playing = true;
    document.body.classList.add('music-on');   // first real playback reveals the mini player
    AudioUI.sync();
  });
  el.addEventListener('pause', () => { st.playing = false; AudioUI.sync(); });
  el.addEventListener('ended', () => {
    if (st.repeat === 'one'){ el.currentTime = 0; play(); return; }
    const n = nextIdx(1);
    if (st.repeat === 'off' && !st.shuffle && n >= TRACKS.length){
      st.playing = false; el.currentTime = 0; AudioUI.sync(); save(); return;
    }
    load(n, true);
  });
  el.addEventListener('error', () => {
    if (st.idx >= 0){ st.available[st.idx] = false; st.playing = false; }
    const m = document.getElementById('plMsg');
    if (m) m.textContent = I18N[state.lang || 'en'].plUnavailable;
    AudioUI.sync();
  });
  el.addEventListener('timeupdate', () => {
    AudioUI.sync();
    if (Date.now() - saveT > 3000){ saveT = Date.now(); save(); }
  });
  el.addEventListener('loadedmetadata', () => { const m = document.getElementById('plMsg'); if (m) m.textContent = ''; AudioUI.sync(); });
  addEventListener('pagehide', save);

  if ('mediaSession' in navigator){
    try {
      navigator.mediaSession.setActionHandler('play', play);
      navigator.mediaSession.setActionHandler('pause', pause);
      navigator.mediaSession.setActionHandler('previoustrack', prev);
      navigator.mediaSession.setActionHandler('nexttrack', () => next(true));
    } catch(e){}
  }

  restore();
  AudioUI.sync();
  return { el, st, load, play, pause, toggle, next, prev, setVolume, toggleShuffle, cycleRepeat, title, artist, fmt };
})();

/* ---------------- GLOBAL MINI PLAYER ---------------- */
(() => {
  const title = document.getElementById('miniTitle'),
        artist = document.getElementById('miniArtist'),
        fill = document.getElementById('miniBarFill'),
        playBtn = document.getElementById('miniPlay');
  document.getElementById('miniPrev').addEventListener('click', AudioManager.prev);
  document.getElementById('miniNext').addEventListener('click', () => AudioManager.next(true));
  playBtn.addEventListener('click', AudioManager.toggle);
  AudioUI.subscribe(() => {
    const st = AudioManager.st, t = TRACKS[st.idx];
    if (t){ title.textContent = AudioManager.title(t); artist.textContent = AudioManager.artist(t); }
    else { title.textContent = '—'; artist.textContent = '—'; }
    title.classList.toggle('dim', st.idx >= 0 && st.available[st.idx] === false);
    playBtn.classList.toggle('playing', st.playing);
    const d = AudioManager.el.duration;
    fill.style.width = (st.idx >= 0 && isFinite(d) && d > 0)
      ? (AudioManager.el.currentTime / d * 100) + '%' : '0%';
  });
})();

/* ---------------- PLAYLIST PAGE ---------------- */
const PlaylistUI = (() => {
  const list = document.getElementById('plList'),
        playBtn = document.getElementById('plPlay'),
        shuf = document.getElementById('plShuffle'),
        rep = document.getElementById('plRepeat'),
        seek = document.getElementById('plSeek'),
        vol = document.getElementById('plVol'),
        cur = document.getElementById('plCur'),
        dur = document.getElementById('plDur');
  playBtn.addEventListener('click', AudioManager.toggle);
  document.getElementById('plPrev').addEventListener('click', AudioManager.prev);
  document.getElementById('plNext').addEventListener('click', () => AudioManager.next(true));
  shuf.addEventListener('click', AudioManager.toggleShuffle);
  rep.addEventListener('click', AudioManager.cycleRepeat);
  vol.value = AudioManager.st.vol;
  vol.addEventListener('input', () => AudioManager.setVolume(parseFloat(vol.value)));
  let seeking = false;
  seek.addEventListener('input', () => {
    seeking = true;
    const d = AudioManager.el.duration;
    if (isFinite(d)) cur.textContent = AudioManager.fmt(seek.value / 100 * d);
  });
  seek.addEventListener('change', () => {
    const d = AudioManager.el.duration;
    if (isFinite(d)) AudioManager.el.currentTime = seek.value / 100 * d;
    seeking = false;
  });

  function renderList(){
    const L = state.lang || 'en';
    list.innerHTML = '';
    TRACKS.forEach((t, i) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      const num = document.createElement('span');
      num.style.cssText = 'display:flex;align-items:center;justify-content:center;height:16px';
      const idx = document.createElement('span'); idx.className = 'pl-idx'; idx.textContent = String(i + 1);
      const eq = document.createElement('span'); eq.className = 'pl-eq';
      eq.innerHTML = '<span></span><span></span><span></span>';
      num.append(idx, eq);
      const name = document.createElement('span'); name.className = 'pl-name';
      const b = document.createElement('b'); b.textContent = t.title[L] || t.title.en;
      const a = document.createElement('i'); a.textContent = t.artist[L] || t.artist.en;
      name.append(b, a);
      const d = document.createElement('span'); d.className = 'pl-dur'; d.textContent = t.duration;
      btn.append(num, name, d);
      btn.addEventListener('click', () => {
        if (AudioManager.st.idx === i) AudioManager.toggle();
        else AudioManager.load(i, true);
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
    AudioUI.sync();
  }
  AudioUI.subscribe(() => {
    const st = AudioManager.st, el = AudioManager.el;
    playBtn.classList.toggle('playing', st.playing);
    shuf.setAttribute('aria-pressed', st.shuffle);
    rep.setAttribute('aria-pressed', st.repeat !== 'off');
    if (!seeking){
      if (isFinite(el.duration) && el.duration > 0){
        seek.value = (el.currentTime / el.duration * 100).toFixed(1);
        cur.textContent = AudioManager.fmt(el.currentTime);
        dur.textContent = AudioManager.fmt(el.duration);
      } else {
        seek.value = 0; cur.textContent = '0:00';
        dur.textContent = st.idx >= 0 ? TRACKS[st.idx].duration : '0:00';
      }
    }
    [...list.children].forEach((li, i) => {
      li.classList.toggle('current', i === st.idx);
      li.classList.toggle('playing', i === st.idx && st.playing);
      li.classList.toggle('unavailable', st.available[i] === false);
    });
  });
  renderList();
  return { renderList };
})();

/* ---------------- LETTER — live typing, sound, scroll lock ---------------- */
const LetterUI = (() => {
  const card = document.getElementById('letterCard');
  const flow = document.getElementById('letterFlow');
  const skipBtn = document.getElementById('letterSkip');
  const soundBtn = document.getElementById('typeSoundBtn');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let started = false, done = false, timer = 0;
  let soundOn = (typeof state.typeSound === 'boolean') ? state.typeSound : LETTER.soundOnByDefault;

  /* typing sound: a soft BLUE MECHANICAL SWITCH, fully synthesized.
     One "keystroke" = sharp short noise transient (the crisp blue-switch
     click) + a warm low sine body (tactile thock) +, on some keys only,
     a quieter slightly-higher key-up release click ~60ms later.
     Pitch, intensity and timing vary per press; presses are throttled so
     some characters intentionally share one click (no mechanical noise).
     A dedicated AudioContext keeps it independent from the music; volume
     stays far below the playlist. stopAll() suspends the context so every
     scheduled click dies instantly on skip / completion / pause / destroy. */
  const TypeSound = (() => {
    let ctx = null, last = 0;
    function ensure(){
      if (!ctx){ try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return null; } }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx.state === 'running' ? ctx : null;
    }
    // browsers only allow audio after a user gesture — unlock on first interaction
    addEventListener('pointerdown', () => { if (soundOn) ensure(); }, { once: true, capture: true });
    function burst(c, freq, q, gain, dur, when){
      const n = Math.max(8, Math.ceil(c.sampleRate * dur));
      const buf = c.createBuffer(1, n, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random()*2 - 1) * Math.pow(1 - i/n, 2.6);
      const src = c.createBufferSource(); src.buffer = buf;
      const bp = c.createBiquadFilter(); bp.type = 'bandpass';
      bp.frequency.value = freq; bp.Q.value = q;
      const g = c.createGain();
      g.gain.setValueAtTime(gain, when);
      g.gain.exponentialRampToValueAtTime(.0001, when + dur);
      src.connect(bp); bp.connect(g); g.connect(c.destination);
      src.start(when); src.stop(when + dur + .02);
      src.onended = () => { try { src.disconnect(); bp.disconnect(); g.disconnect(); } catch(e){} }; // no leaked nodes
    }
    function body(c, freq, gain, dur, when){
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = freq;
      const g = c.createGain();
      g.gain.setValueAtTime(gain, when);
      g.gain.exponentialRampToValueAtTime(.0001, when + dur);
      o.connect(g); g.connect(c.destination);
      o.start(when); o.stop(when + dur + .02);
      o.onended = () => { try { o.disconnect(); g.disconnect(); } catch(e){} };
    }
    function press(){
      if (!soundOn) return;
      const now = performance.now();
      if (now - last < 70) return;          // group characters — never accumulate clicks
      last = now;
      const c = ensure(); if (!c) return;
      const t = c.currentTime + .001;
      const v = .8 + Math.random() * .4;    // natural intensity variation
      burst(c, 2700 + Math.random()*1500, 2.4, .062 * v, .045, t);   // crisp down-click
      body(c, 150 + Math.random()*45, .018 * v, .06, t);             // warm tactile body
      if (Math.random() < .35)                                       // subtle key-up release, only sometimes
        burst(c, 3400 + Math.random()*1200, 3, .026, .03, t + .06);
    }
    function stopAll(){
      last = 0;
      if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
    }
    function wake(){ if (ctx && soundOn) ctx.resume().catch(() => {}); }
    return { press, stopAll, wake, ensure };
  })();

  function syncSoundBtn(){ soundBtn.setAttribute('aria-pressed', soundOn); }
  soundBtn.addEventListener('click', () => {
    soundOn = !soundOn;
    state.typeSound = soundOn;
    savePrefs();
    syncSoundBtn();
    if (soundOn) TypeSound.ensure(); else TypeSound.stopAll();
  });
  syncSoundBtn();

  const paragraphs = () => LETTER.content[state.lang] || LETTER.content.en;
  const sign = () => LETTER.sign[state.lang] || LETTER.sign.en;

  function renderStatic(){
    done = true; started = true;
    clearTimeout(timer); timer = 0;
    TypeSound.stopAll();               // kill any scheduled clicks on every exit path
    card.classList.remove('typing');
    skipBtn.hidden = true;
    flow.textContent = '';
    paragraphs().forEach(t => { const p = document.createElement('p'); p.textContent = t; flow.appendChild(p); });
    const s = document.createElement('p'); s.className = 'salut'; s.textContent = '— ' + sign(); flow.appendChild(s);
  }

  /* --- temporary scroll lock (fully released on every exit path) --- */
  let locked = false;
  const block = e => e.preventDefault();
  const blockKeys = e => { if (['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)) e.preventDefault(); };
  function lockScroll(){
    if (locked) return; locked = true;
    document.body.style.overflow = 'hidden';
    addEventListener('wheel', block, { passive: false });
    addEventListener('touchmove', block, { passive: false });
    addEventListener('keydown', blockKeys, true);
  }
  function unlockScroll(){
    if (!locked) return; locked = false;
    document.body.style.overflow = '';
    removeEventListener('wheel', block);
    removeEventListener('touchmove', block);
    removeEventListener('keydown', blockKeys, true);
  }

  function startTyping(){
    started = true;
    card.classList.add('typing');
    skipBtn.hidden = false;
    flow.textContent = '';
    const ps = paragraphs();
    const els = ps.map(() => { const p = document.createElement('p'); flow.appendChild(p); return p; });
    const s = document.createElement('p'); s.className = 'salut'; s.textContent = '— ' + sign(); s.style.opacity = 0; flow.appendChild(s);
    let pi = 0, ci = 0;
    const base = 1000 / LETTER.typing.cps;
    lockScroll();
    TypeSound.wake();
    (function step(){
      if (done) return;
      if (document.hidden){ timer = setTimeout(step, 300); return; } // tab hidden: just wait
      const txt = ps[pi];
      if (ci === 0) els[pi].classList.add('cur');
      const ch = txt[ci];
      els[pi].textContent = txt.slice(0, ++ci);
      if (Math.random() < .62) TypeSound.press();   // grouped, varied blue-switch clicks
      if (ci >= txt.length){
        els[pi].classList.remove('cur');
        pi++; ci = 0;
        if (pi >= ps.length){ finish(); return; }
        timer = setTimeout(step, LETTER.typing.paragraphPause * (.85 + Math.random()*.4)); // meaningful pause between paragraphs
        return;
      }
      const pause = /[.!?…،؛:]/.test(ch) ? LETTER.typing.punctuationPause * (.7 + Math.random()*.7) : 0;
      const hesitation = Math.random() < .06 ? 220 + Math.random()*180 : 0; // occasional natural hesitation
      timer = setTimeout(step, base * (1 + (Math.random() - .5) * 2 * LETTER.typing.variance) + pause + hesitation);
    })();
  }

  function finish(){ renderStatic(); unlockScroll(); }
  skipBtn.addEventListener('click', finish);

  /* trigger once, when the letter becomes the active section */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !started){
      io.disconnect();
      if (reduced){ renderStatic(); return; }
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => { if (!done && !started) startTyping(); }, 600);
    }
  }), { threshold: .35 });
  io.observe(card);

  function onLangChange(){ if (started) finish(); }   // re-render / abort with new language
  if (reduced) renderStatic();                        // no animation, no lock, no sound

  return { onLangChange, finish, cancel(){ if (started && !done) finish(); } };
})();

/* ---------------- BIRTHDAY COUNTDOWN GATE ----------------
   First screen, locked until Jalali 1 Dey in Asia/Tehran (the original
   countdown target). Reuses the same calendar helpers and unit order.
   No skip/bypass; on zero it hands over to bootApp() unchanged. */
(() => {
  const tz = 'Asia/Tehran';
  const FA_DIGITS = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  const partsOf = (ts, cal) => {
    const f = new Intl.DateTimeFormat('en-US-u-ca-'+cal, { timeZone:tz, year:'numeric', month:'numeric', day:'numeric' });
    const p = {};
    for (const {type,value} of f.formatToParts(ts)) p[type] = value;
    return p;
  };
  const tehranPartsToUTC = p => Date.UTC(+p.year, +p.month-1, +p.day) - 3.5*3600e3;
  function startOfDey(jy){
    const guess = Date.UTC(jy+621, 11, 21, 12);
    for (let i=-16; i<=16; i++){
      const t = guess + i*864e5;
      const j = partsOf(t, 'persian');
      if (+j.month === 10 && +j.day === 1){
        const g = partsOf(t, 'gregory');
        return tehranPartsToUTC(g);
      }
    }
    return guess;
  }
  function targetTime(){
    const p = partsOf(Date.now(), 'persian');
    const jy = +p.year, jm = +p.month, jd = +p.day;
    if (jm === 10 && jd === 1) return startOfDey(jy);   // the day itself: already reached
    return jm < 10 ? startOfDey(jy) : startOfDey(jy+1);
  }

  const gate = document.getElementById('gate');
  if (!gate) return;
  if (!GATE.enabled){
    gate.remove();
    document.body.classList.remove('gate-locked');
    bootApp();
    return;
  }
  const nums = ['d','h','m','s'].map(k => document.getElementById('gate-'+k));
  const target = targetTime();
  const digitsOf = str => str.replace(/\d/g, d => FA_DIGITS[+d]);
  let prev = ['', '', '', ''], unlocked = false, timer = 0;

  function render(msLeft){
    msLeft = Math.max(0, msLeft);
    const vals = [
      Math.floor(msLeft / 864e5),
      Math.floor(msLeft / 36e5) % 24,
      Math.floor(msLeft / 6e4) % 60,
      Math.floor(msLeft / 1e3) % 60,
    ].map((v, i) => digitsOf(i === 0 ? String(v) : String(v).padStart(2, '0')));
    vals.forEach((v, i) => {
      if (prev[i] === v) return;
      nums[i].textContent = v;
      prev[i] = v;
    });
  }

  function unlock(){
    if (unlocked) return;
    unlocked = true;
    clearInterval(timer);
    render(0);
    gate.classList.add('gate-leaving');
    document.body.classList.remove('gate-locked');
    bootApp();
    setTimeout(() => { gate.hidden = true; gate.remove(); }, 1200);
  }

  function tick(){
    if (unlocked) return;
    const left = target - Date.now();
    if (left <= 0){ unlock(); return; }
    render(left);
  }

  tick();
  if (!unlocked){
    timer = setInterval(tick, 250);
    addEventListener('visibilitychange', tick);
    addEventListener('pageshow', tick);
  }
})();
