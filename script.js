// Copy for the four languages: key: [English, 简体, 繁體, Français]
const COPY = {
  'meta.title': ['BiLink CCCES | Canada-China Culture & Education Society', 'BiLink 比邻加中文化教育协会', 'BiLink 比鄰加中文化教育協會', 'BiLink CCCES | Canada-China Culture & Education Society'],
  'skip': ['Skip to content', '跳到正文', '跳到正文', 'Aller au contenu'],
  'nav.about': ['About', '关于', '關於', 'À propos'],
  'nav.programs': ['Programs', '项目', '項目', 'Programmes'],
  'nav.join': ['Get involved', '参与', '參與', 'Participer'],
  'nav.contact': ['Contact', '联系', '聯絡', 'Contact'],
  'nav.menu': ['Menu', '菜单', '選單', 'Menu'],
  'nav.lang': ['Language', '语言', '語言', 'Langue'],
  'nav.mode': ['Switch between light and dark', '切换明暗', '切換明暗', 'Passer du mode clair au mode sombre'],
  'nav.top': ['Home', '首页', '首頁', 'Accueil'],
  'nav.net': ['Network', '连接网络', '連接網絡', 'Réseau'],
  'nav.rail': ['Chapters', '章节', '章節', 'Chapitres'],
  'nav.next': ['Scroll down', '向下看', '向下看', 'Faire défiler'],
  'wx.clear': ['Clear', '晴', '晴', 'Dégagé'],
  'wx.partly': ['Partly cloudy', '多云', '多雲', 'Partiellement nuageux'],
  'wx.cloudy': ['Overcast', '阴', '陰', 'Couvert'],
  'wx.fog': ['Fog', '雾', '霧', 'Brouillard'],
  'wx.drizzle': ['Light rain', '小雨', '小雨', 'Pluie légère'],
  'wx.rain': ['Rain', '雨', '雨', 'Pluie'],
  'wx.heavy': ['Heavy rain', '大雨', '大雨', 'Forte pluie'],
  'wx.snow': ['Snow', '雪', '雪', 'Neige'],
  'wx.storm': ['Thunderstorm', '雷雨', '雷雨', 'Orage'],
  'wx.near': ['Near you', '您附近', '您附近', 'Près de vous'],
  'wx.locate': ['Use my exact location', '使用我的准确位置', '使用我的準確位置', 'Utiliser ma position exacte'],
  'wx.off': ['No location yet. Allow it for this site in your browser settings.', '没有取得位置，请在浏览器设置里允许本站使用定位。', '沒有取得位置，請在瀏覽器設定裡允許本站使用定位。', 'Position introuvable. Autorisez-la pour ce site dans les réglages du navigateur.'],
  'wx.credit': ['Weather data: Open-Meteo', '天气数据：Open-Meteo', '天氣資料：Open-Meteo', 'Météo : Open-Meteo'],
  'nav.up': ['Back to top', '回到顶部', '回到頂部', 'Retour en haut'],
  'map.prev': ['Previous province or territory', '上一个省或地区', '上一個省或地區', 'Province ou territoire précédent'],
  'map.next': ['Next province or territory', '下一个省或地区', '下一個省或地區', 'Province ou territoire suivant'],
  'map.skip': ['Skip', '跳过', '跳過', 'Passer'],
  'copy': ['Copy the email address', '复制邮箱', '複製郵箱', 'Copier l’adresse courriel'],
  'copied': ['Email address copied', '邮箱已复制', '郵箱已複製', 'Adresse copiée'],
  'o.book': ['Learning', '教育机构', '教育機構', 'Éducation'],
  'o.home': ['Family services', '家庭服务', '家庭服務', 'Services aux familles'],
  'o.music': ['Arts groups', '艺术团体', '藝術團體', 'Groupes artistiques'],
  'o.heart': ['Community care', '公益关怀', '公益關懷', 'Entraide'],
  'o.build': ['Community centres', '社区中心', '社區中心', 'Centres communautaires'],
  'o.flag': ['Youth groups', '青年组织', '青年組織', 'Groupes de jeunes'],
  'sheet.prev': ['Previous program', '上一个项目', '上一個項目', 'Programme précédent'],
  'sheet.next': ['Next program', '下一个项目', '下一個項目', 'Programme suivant'],
  'sheet.close': ['Close', '关闭', '關閉', 'Fermer'],
  'more': ['More', '详情', '詳情', 'En savoir plus'],
  'brand': ['Canada-China Culture<br>& Education Society', '比邻加中<br>文化教育协会', '比鄰加中<br>文化教育協會', 'Canada-China Culture<br>& Education Society'],

  'hero.title': ['Connecting people,<br>building community', '连接彼此，<br>共建社区', '連接彼此，<br>共建社區', 'Relier les gens,<br>bâtir la communauté'],
  'hero.text': [
    'A non-profit society linking residents, educators and community organizations. Based in Greater Vancouver, here for all of Canada.',
    '立足大温哥华、服务全加拿大的非营利组织，连接居民、教育工作者与社区机构。',
    '立足大溫哥華、服務全加拿大的非營利組織，連接居民、教育工作者與社區機構。',
    'Un organisme sans but lucratif qui relie résidents, éducateurs et organismes communautaires. Établi dans le Grand Vancouver, au service de tout le Canada.'],
  'hero.programs': ['Our programs', '了解项目', '了解項目', 'Nos programmes'],
  'hero.join': ['Get involved', '参与我们', '參與我們', 'Participer'],

  'about.label': ['Our mandate', '我们的使命', '我們的使命', 'Notre mandat'],
  'about.title': [
    'We link people and organizations, so communities support one another and everyone belongs.',
    '连接社区里的人与机构，<br>彼此支持，人人都有归属感。',
    '連接社區裡的人與機構，<br>彼此支持，人人都有歸屬感。',
    'Nous relions les personnes et les organismes pour que les communautés s’entraident et que chacun y ait sa place.'],
  'about.i': [
    'We connect people: education, exchange and volunteering help neighbours meet and learn about one another\'s cultures. We connect organizations: practical digital tools, partnerships and long-term support help community groups work together. Our vision is to become a trusted platform connecting culture, education, technology and community.',
    '连接人：通过教育、交流和志愿服务，让邻里相互认识，也了解彼此的文化。连接机构：用务实的数字化工具、合作网络和长期支持，帮助社区机构协同合作。我们的愿景，是成为值得信赖的平台，连接文化、教育、技术与社区。',
    '連接人：透過教育、交流和志願服務，讓鄰里相互認識，也了解彼此的文化。連接機構：用務實的數位化工具、合作網絡和長期支持，幫助社區機構協同合作。我們的願景，是成為值得信賴的平台，連接文化、教育、技術與社區。',
    'Nous relions les personnes : l’éducation, les échanges et le bénévolat aident les voisins à se rencontrer et à découvrir leurs cultures. Nous relions les organismes : des outils numériques pratiques, des partenariats et un soutien à long terme aident les groupes communautaires à travailler ensemble. Notre vision est de devenir une plateforme de confiance qui relie culture, éducation, technologie et communauté.'],
  'map.t': ['Coast to coast', '从太平洋到大西洋', '從太平洋到大西洋', 'D’un océan à l’autre'],
  'map.from': ['Pacific', '太平洋', '太平洋', 'Pacifique'],
  'map.to': ['Atlantic', '大西洋', '大西洋', 'Atlantique'],
  'bc.c': ['British Columbia', '卑诗省', '卑詩省', 'Colombie-Britannique'],
  'ab.c': ['Alberta', '阿尔伯塔省', '亞伯達省', 'Alberta'],
  'sk.c': ['Saskatchewan', '萨斯喀彻温省', '薩斯喀徹溫省', 'Saskatchewan'],
  'mb.c': ['Manitoba', '曼尼托巴省', '曼尼托巴省', 'Manitoba'],
  'on.c': ['Ontario', '安大略省', '安大略省', 'Ontario'],
  'qc.c': ['Quebec', '魁北克省', '魁北克省', 'Québec'],
  'nb.c': ['New Brunswick', '新不伦瑞克省', '新不倫瑞克省', 'Nouveau-Brunswick'],
  'pe.c': ['Prince Edward Island', '爱德华王子岛省', '愛德華王子島省', 'Île-du-Prince-Édouard'],
  'ns.c': ['Nova Scotia', '新斯科舍省', '新斯科舍省', 'Nouvelle-Écosse'],
  'nl.c': ['Newfoundland and Labrador', '纽芬兰与拉布拉多省', '紐芬蘭與拉布拉多省', 'Terre-Neuve-et-Labrador'],
  'yt.c': ['Yukon', '育空地区', '育空地區', 'Yukon'],
  'nt.c': ['Northwest Territories', '西北地区', '西北地區', 'Territoires du Nord-Ouest'],
  'nu.c': ['Nunavut', '努纳武特地区', '努納武特地區', 'Nunavut'],
  'net.t': [
    'Through BiLink, people reach<br>organizations across communities.',
    '人们通过 BiLink，<br>连接到不同社区里的机构。',
    '人們透過 BiLink，<br>連接到不同社區裡的機構。',
    'Grâce à BiLink, les gens rejoignent<br>des organismes d’une communauté à l’autre.'],
  'net.i': ['Illustration only, not office locations', '示意图，不代表办公地点', '示意圖，不代表辦公地點', 'Illustration seulement, sans lien avec des bureaux réels'],
  'net.p': ['People', '人', '人', 'Personnes'],
  'net.o': ['Organizations', '机构', '機構', 'Organismes'],
  'c2.g': ['Education|Exchange|Collaboration', '教育|交流|协作', '教育|交流|協作', 'Éducation|Échanges|Collaboration'],

  'prog.title': ['Program areas', '项目方向', '項目方向', 'Nos programmes'],
  'p1.t': ['Multicultural education', '多元文化教育', '多元文化教育', 'Éducation multiculturelle'],
  'p1.d': ['Understand a culture by trying it first-hand.', '从动手体验开始，读懂一种文化。', '從動手體驗開始，讀懂一種文化。', 'Comprendre une culture en la vivant.'],
  'p1.g': ['Classes|Workshops', '文化课程|工作坊', '文化課程|工作坊', 'Cours|Ateliers'],
  'p1.i': [
    'Non-formal classes, workshops and activities where children, youth and adults experience and learn about different cultures.',
    '面向儿童、青少年和成人的非学历课程、工作坊与活动，体验并了解不同的文化。',
    '面向兒童、青少年和成人的非學歷課程、工作坊與活動，體驗並了解不同的文化。',
    'Des cours, des ateliers et des activités non formels où enfants, jeunes et adultes découvrent différentes cultures.'],
  'p2.t': ['Cultural exchange', '文化交流', '文化交流', 'Échanges culturels'],
  'p2.d': ['Get to know other cultures through shared experience.', '在活动与交流中，增进相互了解。', '在活動與交流中，增進相互了解。', 'Découvrir d’autres cultures en partageant des expériences.'],
  'p2.g': ['Public events|Camps', '公共活动|教育营会', '公共活動|教育營會', 'Activités publiques|Camps'],
  'p2.i': [
    'Public events, exchange activities, study programs and educational camps that deepen understanding between cultures. The Society is not a travel service provider and does not arrange transportation, accommodation or travel.',
    '通过公共活动、交流活动、研学项目和教育营会，增进不同文化之间的理解。协会不是旅行服务机构，不安排交通、住宿或旅行服务。',
    '透過公共活動、交流活動、研學項目和教育營會，增進不同文化之間的理解。協會不是旅行服務機構，不安排交通、住宿或旅行服務。',
    'Des activités publiques, des échanges, des programmes d’études et des camps éducatifs qui favorisent la compréhension entre les cultures. La Société n’est pas un fournisseur de services de voyage et n’organise ni transport, ni hébergement, ni voyage.'],
  'p3.t': ['Community collaboration', '社区协作', '社區協作', 'Collaboration communautaire'],
  'p3.d': ['Many organizations, one shared effort.', '汇聚各方力量，共同服务社区。', '匯聚各方力量，共同服務社區。', 'Plusieurs organismes, un effort commun.'],
  'p3.g': ['Shared resources|Joint projects', '资源共享|联合项目', '資源共享|聯合項目', 'Ressources partagées|Projets communs'],
  'p3.i': [
    'We bring community cultural and educational organizations together through shared resources, joint initiatives and partnerships.',
    '通过资源共享、联合项目与跨机构合作，促进社区文化与教育机构之间的联动。',
    '透過資源共享、聯合項目與跨機構合作，促進社區文化與教育機構之間的聯動。',
    'Nous rassemblons les organismes culturels et éducatifs communautaires grâce au partage de ressources, à des initiatives communes et à des partenariats.'],
  'p4.t': ['Youth leadership', '青年领导力', '青年領導力', 'Leadership des jeunes'],
  'p4.d': ['Learn to lead by serving.', '在服务社区中，培养责任感与领导力。', '在服務社區中，培養責任感與領導力。', 'Apprendre à diriger en servant les autres.'],
  'p4.g': ['Volunteering|Projects', '志愿服务|项目实践', '志願服務|項目實踐', 'Bénévolat|Projets'],
  'p4.i': [
    'Young people build responsibility, leadership and service skills through volunteering, project-based learning and community participation.',
    '通过志愿服务、项目实践与社区参与，支持青年培养责任感、领导力与服务能力。',
    '透過志願服務、項目實踐與社區參與，支持青年培養責任感、領導力與服務能力。',
    'Les jeunes développent leur sens des responsabilités, leur leadership et leur esprit de service par le bénévolat, l’apprentissage par projets et la participation communautaire.'],
  'p5.t': ['Digital capacity', '数字化支持', '數位化支持', 'Capacité numérique'],
  'p5.d': ['Less paperwork, more time for people.', '减轻行政负担，把时间留给服务。', '減輕行政負擔，把時間留給服務。', 'Moins de paperasse, plus de temps pour les gens.'],
  'p5.g': ['Affordable tools|Riseya', '可负担的工具|Riseya', '可負擔的工具|Riseya', 'Outils abordables|Riseya'],
  'p5.i': [
    'Affordable information services and SaaS support for educational and cultural organizations. Riseya, operated by BiLink, is a platform for courses, activities and events that connects culture, education, technology and community.',
    '为教育与文化机构提供可负担的信息化服务与 SaaS 平台支持。Riseya 由协会运营，是面向课程与活动的平台，连接文化、教育、技术与社区。',
    '為教育與文化機構提供可負擔的資訊化服務與 SaaS 平台支持。Riseya 由協會營運，是面向課程與活動的平台，連接文化、教育、技術與社區。',
    'Des services d’information et un soutien SaaS abordables pour les organismes éducatifs et culturels. Riseya, exploitée par BiLink, est une plateforme de cours, d’activités et d’événements qui relie culture, éducation, technologie et communauté.'],

  'join.title': ['Get involved', '参与我们', '參與我們', 'Participer'],
  'a1.t': ['Families', '家庭', '家庭', 'Familles'],
  'a1.d': ['Learn and take part together', '一起学习，一起参加', '一起學習，一起參加', 'Apprendre et participer ensemble'],
  'a2.t': ['Youth', '青年', '青年', 'Jeunes'],
  'a2.d': ['Volunteer and join projects', '做志愿者，参与项目', '做志願者，參與項目', 'Faire du bénévolat et se joindre aux projets'],
  'a3.t': ['Educators', '教育工作者', '教育工作者', 'Éducateurs'],
  'a3.d': ['Share teaching and ideas', '分享教学与想法', '分享教學與想法', 'Partager son enseignement et ses idées'],
  'a4.t': ['Organizations', '社区机构', '社區機構', 'Organismes'],
  'a4.d': ['Partner on a program', '合作办项目', '合作辦項目', 'Devenir partenaire d’un programme'],
  's1.t': ['Write to us', '写信联系', '寫信聯絡', 'Nous écrire'],
  's2.t': ['Talk it over', '沟通想法', '溝通想法', 'En discuter'],
  's3.t': ['Start together', '开始合作', '開始合作', 'Commencer'],
  'join.cta': ['Email us', '写信给我们', '寫信給我們', 'Écrivez-nous'],

  'land': [
    'We respectfully acknowledge that we live and work on the unceded traditional territories of the xʷməθkʷəy̓əm (Musqueam), Sḵwx̱wú7mesh (Squamish) and səlilwətaɬ (Tsleil-Waututh) Nations.',
    '我们敬意承认，我们生活和工作的地方，位于 xʷməθkʷəy̓əm（Musqueam）、Sḵwx̱wú7mesh（Squamish）和 səlilwətaɬ（Tsleil-Waututh）三个原住民族从未割让的传统领地。',
    '我們敬意承認，我們生活和工作的地方，位於 xʷməθkʷəy̓əm（Musqueam）、Sḵwx̱wú7mesh（Squamish）和 səlilwətaɬ（Tsleil-Waututh）三個原住民族從未割讓的傳統領地。',
    'Nous reconnaissons respectueusement que nous vivons et travaillons sur les territoires traditionnels non cédés des Nations xʷməθkʷəy̓əm (Musqueam), Sḵwx̱wú7mesh (Squamish) et səlilwətaɬ (Tsleil-Waututh).'],
  'contact.title': ['Contact', '联系我们', '聯絡我們', 'Contact'],
  'contact.mail': ['Email', '邮箱', '郵箱', 'Courriel'],
  'contact.place': ['Location', '所在地', '所在地', 'Lieu'],
  'contact.place.v': ['Greater Vancouver, BC', '卑诗省大温哥华', '卑詩省大溫哥華', 'Grand Vancouver, C.‑B.'],
  'contact.video': ['Riseya on YouTube', 'Riseya 官方 YouTube', 'Riseya 官方 YouTube', 'Riseya sur YouTube'],
  'foot.type': ['A non-profit society in British Columbia', '卑诗省非营利组织', '卑詩省非營利組織', 'Un organisme sans but lucratif de la Colombie-Britannique'],
  'foot.rights': ['All rights reserved.', '版权所有。', '版權所有。', 'Tous droits réservés.'],
};
const LANGS = ['en', 'zh-Hans', 'zh-Hant', 'fr-CA'];
const $$ = (s) => document.querySelectorAll(s);

// The visitor's own choice first, then the language of their system or browser
function pickLanguage() {
  let saved = null;
  try { saved = localStorage.getItem('bilink-language'); } catch { /* storage can be blocked */ }
  if (LANGS.includes(saved)) return saved;
  for (const l of navigator.languages || [navigator.language || 'en']) {
    if (/^zh\b.*(hant|tw|hk|mo)/i.test(l)) return 'zh-Hant';
    if (/^zh\b/i.test(l)) return 'zh-Hans';
    if (/^fr\b/i.test(l)) return 'fr-CA';
    if (/^en\b/i.test(l)) return 'en';
  }
  return 'en';
}

function applyLanguage(lang) {
  const n = LANGS.indexOf(lang);
  document.documentElement.lang = lang;
  document.title = COPY['meta.title'][n];
  $$('[data-t]').forEach((el) => { el.innerHTML = COPY[el.dataset.t][n]; });
  $$('[data-tags]').forEach((el) => { el.innerHTML = COPY[el.dataset.tags][n].split('|').map((t) => `<li>${t}</li>`).join(''); });
  $$('[data-label]').forEach((el) => el.setAttribute('aria-label', COPY[el.dataset.label][n]));
  $$('[data-ask]').forEach((a) => { a.href = `${a.href.split('?')[0]}?subject=${encodeURIComponent(`BiLink | ${COPY[a.dataset.ask][n]}`)}`; });
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
}

applyLanguage(pickLanguage());

// Language and light change with a soft cross-fade where the browser can do it
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const swap = (change) => { if (!calm.matches && document.startViewTransition) document.startViewTransition(change); else change(); };

// A program opens in a window with its picture, the full text and a way to write about it
const sheet = document.querySelector('.sheet');
let shown = 0;
// A phone's address bar comes and goes while scrolling: only a real change of size counts
const resized = (fn) => {
  let w = innerWidth, h = innerHeight;
  const touch = matchMedia('(pointer: coarse)');
  addEventListener('resize', () => {
    if (touch.matches && innerWidth === w && Math.abs(innerHeight - h) < 160) return;
    w = innerWidth; h = innerHeight; fn();
  });
};
// On a phone the programs are a row to swipe through; the dots under it show which one is in front
const row = document.querySelector('.cards'), pips = [...$$('.pips i')], arrows = [...$$('.pips button')];
let front = 0;
const spotOf = (n) => row.children[n].offsetLeft - row.children[0].offsetLeft;
const pip = () => {
  const end = row.scrollWidth - row.clientWidth, at = row.scrollLeft;
  const n = end > 4 && at > end - 4 ? pips.length - 1 : pips.reduce((best, _, i) => (Math.abs(spotOf(i) - at) < Math.abs(spotOf(best) - at) ? i : best), 0);
  front = n;
  pips.forEach((el, i) => el.classList.toggle('here', i === n));
  arrows.forEach((el) => { el.disabled = !pips[n + +el.dataset.step]; });
};
row.addEventListener('scroll', pip, { passive: true });
addEventListener('resize', pip);
pip();
const bring = (n) => row.scrollTo({ left: spotOf(Math.max(0, Math.min(pips.length - 1, n))), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
arrows.forEach((el) => el.addEventListener('click', () => bring(front + +el.dataset.step)));
pips.forEach((el, i) => el.addEventListener('click', () => bring(i)));
// A mouse can pull the row along too; letting go moves on to the next card that way
let pull = null, pulled = false;
row.addEventListener('pointerdown', (e) => { pulled = false; if (e.pointerType === 'mouse' && e.button === 0 && row.scrollWidth > row.clientWidth + 4) pull = [e.clientX, row.scrollLeft, front]; });
addEventListener('pointermove', (e) => {
  if (!pull) return;
  const dx = e.clientX - pull[0];
  if (!pulled && Math.abs(dx) < 6) return;
  pulled = true; row.classList.add('held'); row.scrollLeft = pull[1] - dx;
});
const letGo = (e) => {
  if (!pull) return;
  const dx = e.clientX - pull[0], from = pull[2];
  pull = null;
  if (!pulled) return;
  bring(Math.abs(dx) > 40 && front === from ? from - Math.sign(dx) : front);
  setTimeout(() => row.classList.remove('held'), 450);
};
addEventListener('pointerup', letGo); addEventListener('pointercancel', letGo);
row.addEventListener('click', (e) => { if (pulled) { pulled = false; e.preventDefault(); e.stopPropagation(); } }, true);
const said = (one) => { // the words of one program
  const get = (s) => sheet.querySelector(s);
  get('h2').textContent = one.querySelector('h3').textContent;
  get('.body > p').innerHTML = one.querySelector('[hidden]').innerHTML;
  get('.tags').innerHTML = one.querySelector('.tags').innerHTML;
};
// Every program opens at the same size: the one that the longest text needs, in this language and at this width
const even = () => {
  const all = [...$$('.cards article')], body = sheet.querySelector('.body');
  sheet.style.height = ''; sheet.classList.add('gauge');
  const tall = Math.max(...all.map((one) => { said(one); return body.offsetHeight + 2; })); // 2: a rounded-down height would bring a scrollbar
  sheet.classList.remove('gauge');
  const figure = sheet.querySelector('figure'), stacked = getComputedStyle(sheet).flexDirection === 'column';
  sheet.style.height = `${Math.ceil(stacked ? tall + figure.offsetHeight : Math.max(460, tall))}px`;
  said(all[shown]);
};
const again = () => { if (sheet.open) even(); };
resized(again);
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', again); // a font that arrives late changes the lines
function openSheet(n) {
  const all = [...$$('.cards article')], one = all[shown = (n + all.length) % all.length], get = (s) => sheet.querySelector(s), title = one.querySelector('h3').textContent;
  const art = one.querySelector('.art').cloneNode(true);
  art.querySelectorAll('[transform]').forEach((g) => { if (g.dataset.x || g.dataset.y) g.style.transform = 'none'; });
  get('figure').className = ''; get('figure').replaceChildren(art);
  said(one);
  get('.turn span').textContent = `${shown + 1} / ${all.length}`;
  get('.btn').href = `${get('.btn').href.split('?')[0]}?subject=${encodeURIComponent(`BiLink | ${title}`)}`;
  if (!sheet.open) {
    const root = document.documentElement;
    root.style.paddingRight = `${Math.max(0, innerWidth - root.clientWidth)}px`; root.style.overflow = 'hidden';
    sheet.showModal();
    even();
    get('h2').focus();
  }
  get('.body').scrollTop = 0;
  requestAnimationFrame(() => { get('figure').className = 'on'; });
}
sheet.addEventListener('click', (e) => {
  const t = e.target.closest('[data-turn]');
  if (t) openSheet(shown + +t.dataset.turn); else if (e.target === sheet || e.target.closest('.shut')) sheet.close();
});
let grip = null; // a sideways swipe turns the page of the window
sheet.addEventListener('touchstart', (e) => { grip = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
sheet.addEventListener('touchend', (e) => {
  if (!grip) return;
  const dx = e.changedTouches[0].clientX - grip[0], dy = e.changedTouches[0].clientY - grip[1];
  grip = null;
  if (Math.abs(dx) > 56 && Math.abs(dx) > 1.8 * Math.abs(dy)) openSheet(shown + (dx < 0 ? 1 : -1));
}, { passive: true });
sheet.addEventListener('keydown', (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) openSheet(shown + d); });
sheet.addEventListener('close', () => { if (row.scrollWidth > row.clientWidth + 4) row.scrollTo({ left: spotOf(shown), behavior: 'instant' }); const root = document.documentElement; root.style.overflow = ''; root.style.paddingRight = ''; $$('.cards .info')[shown].focus({ preventScroll: true }); });

// Copy the address; where the browser refuses, show it so it can be selected
const toast = document.querySelector('.toast');
let fade = 0;
async function copy(text) {
  let ok = true;
  try { await navigator.clipboard.writeText(text); } catch {
    const box = Object.assign(document.createElement('textarea'), { value: text });
    const back = document.activeElement;
    document.body.append(box); box.select();
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    box.remove(); if (back) back.focus({ preventScroll: true });
  }
  tell(ok ? COPY.copied[LANGS.indexOf(document.documentElement.lang)] : text, ok ? 2200 : 6000);
}
function tell(text, time) {
  toast.textContent = text;
  toast.classList.add('up');
  clearTimeout(fade); fade = setTimeout(() => toast.classList.remove('up'), time);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('.lang button');
  if (b) {
    swap(() => { applyLanguage(b.dataset.lang); dispatchEvent(new Event('language')); });
    try { localStorage.setItem('bilink-language', b.dataset.lang); } catch { /* storage can be blocked */ }
  }
  const card = e.target.closest('.cards article');
  if (card) openSheet([...$$('.cards article')].indexOf(card));
  // An open note or menu closes on a click elsewhere, or once something in it is chosen
  $$('details[open]').forEach((d) => { if (!d.contains(e.target) || e.target.closest('.menu a, .lang button')) d.open = false; });
  const c = e.target.closest('.copy');
  if (c) copy(c.dataset.copy);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  $$('details[open]').forEach((d) => { d.open = false; d.querySelector('summary').focus(); });
});

// Light and dark follow the time of day; the button switches for this visit
const root = document.documentElement;
let chosen = false;
function setSky(sky) {
  root.dataset.sky = sky;
  if (window.wxReady) nameWeather();
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--bg').trim() || '#ffffff';
}
setSky(window.skyNow());
setInterval(() => { if (!chosen) setSky(window.skyNow()); }, 60000);
document.querySelector('.mode').addEventListener('click', () => {
  chosen = true;
  swap(() => setSky(/dusk|night/.test(root.dataset.sky) ? 'day' : 'night'));
});

// The weather outside the visitor's window, drawn into the opening picture.
// The place is the city of their time zone; their exact one is used only after they press the button. Without an answer the picture stays as it is.
const skyBox = document.querySelector('.hero'), rainBox = document.querySelector('.fall'), wxBar = document.querySelector('.wx');
const CITY = { Montreal: ['Montréal', '蒙特利尔', '蒙特婁'], Vancouver: ['Vancouver', '温哥华', '溫哥華'], Whitehorse: ['Whitehorse', '白马市', '白馬市'], Edmonton: ['Edmonton', '埃德蒙顿', '愛民頓'], Regina: ['Regina', '里贾纳', '里賈納'], Winnipeg: ['Winnipeg', '温尼伯', '溫尼伯'], Toronto: ['Toronto', '多伦多', '多倫多'], Halifax: ['Halifax', '哈利法克斯', '哈利法克斯'], Moncton: ['Moncton', '蒙克顿', '蒙克頓'], St_Johns: ["St. John's", '圣约翰斯', '聖約翰斯'], Iqaluit: ['Iqaluit', '伊魁特', '伊魁特'] };
const CLOUD = '<path d="M7 17.5a4 4 0 0 1-.4-8 5.5 5.5 0 0 1 10.6-1.2A4.6 4.6 0 0 1 17 17.5Z"/>', LOW = '<path d="M7 14.5a3.7 3.7 0 0 1-.4-7.4 5.2 5.2 0 0 1 10-1.100A4.300 4.300 0 0 1 17 14.5Z"/>';
const SIGN = {
  clear: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.300 5.300 7 7M17 17l1.7 1.7M5.300 18.7 7 17M17 7l1.7-1.7"/>', moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
  partly: `<path d="M9 3.5V2M4.5 5.5l-1-1M3 10H1.5M13.5 5.5l1-1"/><path d="M5.5 9.5a3.800 3.800 0 0 1 6.300-3"/><g transform="translate(1.5 2.5)">${CLOUD}</g>`, cloudy: CLOUD,
  fog: `${LOW}<path d="M5 18h14M8 21h8"/>`, rain: `${LOW}<path d="M8.5 17.5l-1 3M13 17.5l-1 3M17.5 17.5l-1 3"/>`, snow: `${LOW}<path d="M8 18.5h.01M12 20.5h.01M16 18.5h.01" stroke-width="2.6"/>`, storm: `${LOW}<path d="M12.5 15.5 10 19h3.5L11.5 22.5"/>`,
};
let sky = null, exact = null; // the weather on show, and the visitor's own position once they gave it
const readCode = (c) => (c <= 1 ? ['clear', 0] : c === 2 ? ['partly', 0] : c === 3 ? ['cloudy', 0] : c <= 48 ? ['fog', 0]
  : c <= 57 ? ['rain', 0.28] : c === 61 || c === 66 || c === 80 ? ['rain', 0.42] : c === 63 || c === 81 ? ['rain', 0.7] : c <= 67 || c === 82 ? ['rain', 1]
    : c === 71 || c === 77 || c === 85 ? ['snow', 0.4] : c === 73 ? ['snow', 0.7] : c <= 86 ? ['snow', 1] : ['storm', 1]);
function nameWeather() {
  if (!sky) return;
  const n = LANGS.indexOf(document.documentElement.lang), get = (s) => wxBar.querySelector(s), city = CITY[sky.city];
  const word = sky.kind === 'rain' ? (sky.wet < 0.5 ? 'drizzle' : sky.wet > 0.9 ? 'heavy' : 'rain') : sky.kind;
  get('.sign').innerHTML = `<svg class="ic" viewBox="0 0 24 24">${SIGN[sky.kind === 'clear' && /night/.test(root.dataset.sky) ? 'moon' : sky.kind]}</svg>`;
  get('b').textContent = Number.isFinite(sky.temp) ? `${Math.round(sky.temp)}°` : '';
  get('.what').textContent = COPY[`wx.${word}`][n];
  get('.where').textContent = sky.city === 'near' ? COPY['wx.near'][n] : city ? city[n % 3] : (sky.city || '').replace(/_/g, ' ');
  wxBar.hidden = false;
}
function showWeather(next) {
  sky = next;
  skyBox.dataset.wx = sky.kind;
  skyBox.style.setProperty('--wet', sky.wet);
  nameWeather();
  if (skyBox.getAnimations) skyBox.getAnimations({ subtree: true }).forEach((a) => { if (a.effect.target.matches('.cloud, .haze i')) a.playbackRate = Math.min(4, 0.6 + (sky.wind || 0) / 14); });
  fall.start();
}
const ask = async (url) => { const stop = new AbortController(), t = setTimeout(() => stop.abort(), 6000); try { const r = await fetch(url, { signal: stop.signal, referrerPolicy: 'no-referrer' }); return r.ok ? await r.json() : null; } catch { return null; } finally { clearTimeout(t); } };
async function lookOutside() {
  const city = window.skyCity;
  let at = exact || window.skyZones[city];
  if (!at && city && !/^(UTC|GMT)/.test(city)) { // elsewhere in the world: look the city of the time zone up
    const found = await ask(`https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(city.replace(/_/g, ' '))}`), hit = found && found.results && found.results[0];
    if (hit) { at = [hit.latitude, hit.longitude]; window.skyZones[city] = at; if (!chosen) setSky(window.skyNow()); }
  }
  if (!at) return;
  const answer = await ask(`https://api.open-meteo.com/v1/forecast?latitude=${at[0].toFixed(1)}&longitude=${at[1].toFixed(1)}&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m`), c = answer && answer.current;
  if (!c || !Number.isFinite(c.weather_code)) return;
  const [kind, wet] = readCode(c.weather_code);
  showWeather({ kind, wet, temp: c.temperature_2m, wind: c.wind_speed_10m, city: exact ? 'near' : city });
}
const locator = wxBar.querySelector('[data-label="wx.locate"]');
const pinpoint = (asked) => {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    exact = [coords.latitude, coords.longitude]; window.skyAt = exact;
    if (!chosen) setSky(window.skyNow());
    locator.hidden = true;
    lookOutside();
  }, () => { if (asked) tell(COPY['wx.off'][LANGS.indexOf(document.documentElement.lang)], 6000); }, { maximumAge: 6e5, timeout: 15e3 });
};
locator.addEventListener('click', () => pinpoint(true));
if (navigator.permissions && navigator.permissions.query) navigator.permissions.query({ name: 'geolocation' }).then((p) => { if (p.state === 'granted') pinpoint(false); }).catch(() => {}); // allowed on an earlier visit
const source = document.querySelector('.src');
document.addEventListener('click', (e) => source.classList.toggle('open', !!e.target.closest('.src button') && !source.classList.contains('open')));
addEventListener('language', nameWeather);

// Rain, snow and lightning on a canvas between the picture and the words
const fall = (() => {
  const ctx = rainBox.getContext && rainBox.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)');
  if (!ctx) return { start() {}, frame() {} };
  let W = 0, H = 0, bits = [], rings = [], running = false, seen = true, before = 0, flash = 0, next = 0, bolt = null;
  const any = (a, b) => a + Math.random() * (b - a);
  const make = () => {
    const r = Math.min(2, devicePixelRatio || 1), room = Math.min(1.7, Math.max(0.55, (skyBox.clientWidth * skyBox.clientHeight) / 1.1e6));
    W = skyBox.clientWidth; H = skyBox.clientHeight; rainBox.width = W * r; rainBox.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0);
    const snow = sky.kind === 'snow', wet = sky.kind === 'rain' || sky.kind === 'storm' || snow ? sky.wet : 0;
    bits = Array.from({ length: Math.round(wet * room * (snow ? 420 : 640)) }, () => ({ x: any(-80, W + 80), y: any(-40, H), z: Math.random(), s: any(0, 6.3) }));
    rings = snow ? [] : Array.from({ length: Math.round(wet * room * 34) }, () => ({ x: 0, y: 0, t: any(-1, 1), z: 1 }));
    next = 2.5; flash = 0; bolt = null;
  };
  const frame = (dt) => {
    ctx.clearRect(0, 0, W, H);
    const k = Math.max(W / 1440, H / 800), shore = H - 146 * k, wind = Math.min(60, sky.wind || 0), snow = sky.kind === 'snow', dark = /dusk|night/.test(root.dataset.sky);
    if (sky.kind === 'storm') { // one soft flash every several seconds, never a flicker
      next -= dt; flash = Math.max(0, flash - dt * 1.7);
      if (next <= 0) {
        next = any(7, 13); flash = 1; let x = any(W * 0.55, W * 0.92), y = H * 0.08; bolt = [[x, y]];
        while (y < shore - 60 * k) { y += any(16, 42) * k; x += any(-26, 26) * k; bolt.push([x, y]); }
      }
      if (flash) {
        ctx.fillStyle = `rgba(214, 224, 255, ${(0.26 * flash * flash).toFixed(3)})`; ctx.fillRect(0, 0, W, H);
        if (flash > 0.55) { ctx.lineJoin = 'round'; [[9, 0.16], [2.2, 0.95]].forEach(([w, a]) => { ctx.strokeStyle = `rgba(240, 244, 255, ${a * flash})`; ctx.lineWidth = w; ctx.beginPath(); bolt.forEach(([x, y], n) => (n ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }); }
      }
    }
    [0, 1, 2].forEach((band) => { // far, middle, near
      ctx.beginPath();
      bits.forEach((b) => {
        if (Math.min(2, Math.floor(b.z * 3)) !== band) return;
        if (snow) {
          b.s += dt * 1.3; b.y += dt * (34 + 74 * b.z); b.x += dt * (wind * 3.2 * (0.5 + b.z) + 16 * Math.sin(b.s));
          const r = 0.9 + 2.5 * b.z * b.z; ctx.moveTo(b.x + r, b.y); ctx.arc(b.x, b.y, r, 0, 6.3);
        } else {
          const v = 760 + 620 * b.z, side = wind * 6.5 * (0.6 + 0.4 * b.z), len = 0.012 + 0.012 * b.z; b.y += v * dt; b.x += side * dt;
          ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - side * len, b.y - v * len);
        }
        if (b.y > H + 20) { b.y = -30; b.x = any(-80 - wind * 5, W + 80); } if (b.x > W + 90) b.x = -80;
      });
      if (snow) { ctx.fillStyle = `rgba(255, 255, 255, ${[0.5, 0.72, 0.95][band]})`; ctx.fill(); } else { ctx.strokeStyle = `rgba(${dark ? '176, 194, 240' : '226, 236, 250'}, ${[0.24, 0.38, 0.54][band]})`; ctx.lineWidth = [0.8, 1.1, 1.5][band]; ctx.stroke(); }
    });
    rings.forEach((g) => { // drops meeting the water
      g.t += dt * 1.6; if (g.t > 1) { g.t = any(-0.5, 0); const d = Math.random(); g.y = shore + 8 * k + d * 130 * k; g.x = any(0, W); g.z = 0.5 + d; }
      if (g.t <= 0) return;
      ctx.strokeStyle = `rgba(224, 234, 252, ${(0.5 * (1 - g.t)).toFixed(3)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(g.x, g.y, 13 * g.t * g.z * k, 3.4 * g.t * g.z * k, 0, 0, 6.3); ctx.stroke();
    });
  };
  const run = (now) => { if (!running) return; if (!seen) { running = false; return; } frame(Math.min(0.05, (now - before) / 1000 || 0.016)); before = now; requestAnimationFrame(run); };
  const start = () => {
    if (!sky) return;
    make();
    if (still.matches || !(bits.length || sky.kind === 'storm')) { running = false; ctx.clearRect(0, 0, W, H); return; }
    if (!running && seen) { running = true; before = performance.now(); requestAnimationFrame(run); }
  };
  resized(start);
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) start(); }).observe(skyBox);
  return { start, frame, make };
})();
addEventListener('weather', (e) => { if (e.detail.sky) { chosen = true; setSky(e.detail.sky); } showWeather({ city: window.skyCity, ...sky, ...e.detail }); }); // used by the design preview
window.wxReady = true;
lookOutside();
setInterval(() => { if (!document.hidden) lookOutside(); }, 15 * 60000);

// Northern lights over the panorama: three curtains drawn by the graphics card, green below and violet above
function northern(stage) {
  const box = stage.querySelector('.aurora'), gl = box && box.getContext('webgl', { alpha: true, antialias: false, depth: false });
  if (!gl) return;
  const part = (kind, text) => { const s = gl.createShader(kind); gl.shaderSource(s, text); gl.compileShader(s); return s; };
  const kit = gl.createProgram();
  gl.attachShader(kit, part(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(kit, part(gl.FRAGMENT_SHADER, `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float t; uniform vec2 size;
float hash(float n){return fract(sin(n*12.9898)*4375.85);}
float soft(float x){float i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);return mix(hash(i),hash(i+1.),f);}
void main(){
  vec2 p=gl_FragCoord.xy/size; float x=p.x*10.5; vec3 c=vec3(0.);
  for(int i=0;i<3;i++){
    float k=float(i), q=x+.35*sin(x*.8+t*.06+k*2.1)+.12*sin(x*2.1-t*.09+k);
    float foot=.12+.13*k+.09*sin(x*.9+t*.05+k*1.7)+.04*sin(x*2.6-t*.08+k*3.);
    float d=p.y-foot;
    float rays=.48+.38*soft(q*6.+t*(.12+.04*k)+k*17.)+.14*soft(q*13.-t*.16+k*31.);
    float patch_=smoothstep(.3,.72,soft(q*.62+k*7.3+t*.025));
    float tall=.2+.12*soft(q*2.4-t*.07+k*9.);
    float body=smoothstep(-.02,.07,d)*exp(-max(d,0.)/tall);
    vec3 tint=mix(vec3(.30,.90,.66),vec3(.38,.62,1.),smoothstep(.02,.16,d));
    tint=mix(tint,vec3(.66,.34,.98),smoothstep(.1,.34,d));
    if(i==1) tint=mix(tint,vec3(.72,.36,.95),.45);
    c+=tint*body*rays*patch_*.85;
  }
  c*=smoothstep(1.,.72,p.y); c=c/(1.+.35*c); gl_FragColor=vec4(c,clamp(max(c.r,max(c.g,c.b)),0.,1.));
}`));
  gl.linkProgram(kit);
  if (!gl.getProgramParameter(kit, gl.LINK_STATUS)) return;
  gl.useProgram(kit);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(kit, 'a'), clock = gl.getUniformLocation(kit, 't');
  gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.uniform2f(gl.getUniformLocation(kit, 'size'), box.width, box.height);
  let seen = false, busy = false;
  const paint = (now) => {
    busy = seen && document.documentElement.dataset.sky !== 'day';
    if (!busy) return;
    gl.uniform1f(clock, 40 + (now / 1000) % 3600); gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(paint);
  };
  const wake = () => { if (seen && !busy) { busy = true; requestAnimationFrame(paint); } };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(stage);
  new MutationObserver(wake).observe(document.documentElement, { attributeFilter: ['data-sky'] });
}

// Motion: layers at different depths move at different speeds as the page scrolls
// The community map. `lift` moves the camera: 0 hangs right above Greater Vancouver, 1 looks across the whole country.
const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
function chart(box) {
  const M = JSON.parse(box.dataset.map), canvas = box.querySelector('canvas'), ctx = canvas.getContext('2d'), [hx, hy] = M.hub;
  if (!ctx) return { size() {}, draw() {}, changed() {} };
  const ones = [...box.querySelectorAll('.one')], orgs = [...box.querySelectorAll('.org')], hub = box.querySelector('.hub');
  const far = Math.max(...M.towns.map(([x, y]) => Math.hypot(x - hx, y - hy)));
  const towns = M.towns.map(([x, y]) => { const d = Math.hypot(x - hx, y - hy); return { x, y, d, from: 0.16 + 0.42 * d / far }; });
  const dots = [];
  M.rows.split(';').forEach((row, j) => { const n = row ? row.split(',') : []; for (let i = 0; i < n.length; i += 2) for (let q = 0; q < parseInt(n[i + 1], 36); q += 1) { const x = M.x + (parseInt(n[i], 36) + q + (j % 2) / 2) * M.s, y = M.y + j * M.s * 0.866; dots.push([x, y, Math.hypot(x - hx, y - hy), Math.min(...towns.map((t) => Math.hypot(x - t.x, y - t.y)))]); } });
  orgs[orgs.length - 1].classList.add('edge');
  const tours = [2, 7, 0, 9, 4, 11, 6, 1, 8, 3, 10, 5].map((to) => [(to + 5) % 12, to]); // someone in one community, an organization in another
  let W = 0, H = 0, ink = null, sky = '', pick = -1, kin = [], since = 0, told = '-1';
  const api = { size: null, draw: null, changed() {} };
  const choose = (n, group = n < 0 ? [] : [n]) => { if (n === pick && group.length === kin.length) return; pick = n; kin = group; since = 0; box.classList.toggle('picked', n >= 0); api.changed(); };
  // the tiles beside the map: a kind stands for every organization of that kind
  const tiles = [...document.querySelectorAll('.kinds button')], every = (tile) => orgs.flatMap((el, n) => (el.dataset.kind === tile.dataset.kind ? [n] : []));
  let kept = null;
  const keep = (tile) => { kept = tile; tiles.forEach((el) => el.setAttribute('aria-pressed', el === tile)); if (tile) choose(every(tile)[0], every(tile)); else choose(-1); };
  tiles.forEach((tile) => {
    tile.addEventListener('pointerenter', (ev) => { if (ev.pointerType === 'mouse') choose(every(tile)[0], every(tile)); });
    tile.addEventListener('pointerleave', (ev) => { if (ev.pointerType === 'mouse') keep(kept); });
    tile.addEventListener('click', () => keep(kept === tile ? null : tile));
  });
  orgs.forEach((el, n) => {
    el.addEventListener('pointerenter', (ev) => { if (ev.pointerType === 'mouse') choose(n); });
    el.addEventListener('pointerleave', (ev) => { if (ev.pointerType === 'mouse') keep(kept); });
  });
  document.addEventListener('click', (ev) => { const el = ev.target.closest('.org'), n = orgs.indexOf(el); if (ev.target.closest('.kinds')) return; if (n >= 0) { keep(null); choose(n); } else if (pick >= 0) keep(null); });
  const size = () => { const r = Math.min(2, devicePixelRatio || 1); W = box.clientWidth; H = box.clientHeight; canvas.width = W * r; canvas.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0); };
  const colours = () => { const now = document.documentElement.dataset.sky; if (now === sky) return; sky = now; const s = getComputedStyle(document.documentElement), v = (k) => s.getPropertyValue(`--${k}`).trim(); ink = { dots: v('dots'), near: v('dot2'), a: v('arc1'), b: v('arc2') }; };
  const draw = (lift, time) => {
    if (!W) return;
    colours();
    // straight down on the map, so the country keeps its true shape; tall screens centre it, wide ones leave the left for the words
    const phone = W < 641, tall = W < H * 1.15, e = ease(0, 0.8, lift), s = 1, D = 9;
    const wide = tall ? Math.min(W * 0.178, H * 0.15) : Math.min(W * 0.12, H * 0.203), zoom = wide * Math.exp(Math.log(phone ? 4.2 : 4.6) * (1 - e));
    const tx = mix(hx, 0.28, e), ty = mix(hy, -0.36, e), ox = mix(W * 0.5, tall ? W * 0.5 : Math.max(W * 0.5, W - 2.78 * wide - W * 0.045), e), oy = H * mix(0.52, phone ? 0.53 : tall ? 0.48 : 0.5, e);
    const see = (x, y, h) => { const u = x - tx, v = y - ty, k = D / (D - h * 0.2); return [ox + u * k * zoom, oy + (v - h * 0.6) * k * zoom, k]; };
    ctx.clearRect(0, 0, W, H);
    // land: dots brighten as a ring from BiLink passes, and stay brighter around each community
    const ring = lift > 0.05 ? ((time / 5200) % 1) * (far + 1.2) : -9, heaps = [[], [], [], []], r0 = Math.max(1, zoom * 0.0135);
    dots.forEach(([x, y, d, near]) => { const p = see(x, y, 0); if (p[0] < -9 || p[0] > W + 9 || p[1] < -9 || p[1] > H + 9) return; const wave = Math.max(0, 1 - Math.abs(d - ring) / 0.17), lit = near < 0.3 || d < 0.34; heaps[(lit ? 2 : 0) + (wave > 0.35 ? 1 : 0)].push(p); });
    heaps.forEach((h, n) => { ctx.fillStyle = n ? ink.near : ink.dots; ctx.globalAlpha = [0.85, 0.75, 0.62, 1][n]; ctx.beginPath(); h.forEach(([x, y, k]) => { const r = r0 * k * (n % 2 ? 1.45 : n ? 1.15 : 1); ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.3); }); ctx.fill(); });
    // routes: each rises from BiLink and lands in a community
    const top = (t) => 0.16 + 0.2 * t.d, on = (t, q) => see(mix(hx, t.x, q), mix(hy, t.y, q), 4 * top(t) * q * (1 - q));
    const line = (pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); };
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const from = kin.map((n) => tours.find((t) => t[1] === n)[0]);
    const lands = towns.map((t) => ease(t.from + 0.18, t.from + 0.3, lift));
    towns.forEach((t, i) => {
      const go = ease(t.from, t.from + 0.24, lift); if (!go) return;
      const a = see(hx, hy, 0), b = see(t.x, t.y, 0), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]), pts = Array.from({ length: 41 }, (_, n) => on(t, go * n / 40));
      g.addColorStop(0, ink.a); g.addColorStop(1, ink.b);
      const dim = pick < 0 || kin.includes(i) || from.includes(i) ? 1 : 0.18, bold = kin.includes(i) ? 1.6 : 1;
      ctx.strokeStyle = ink.near; ctx.globalAlpha = 0.16 * dim; ctx.lineWidth = 3; line([a, see(mix(hx, t.x, go), mix(hy, t.y, go), 0)]);
      ctx.strokeStyle = g; ctx.globalAlpha = 0.13 * dim; ctx.lineWidth = 7 * bold; line(pts); ctx.globalAlpha = 0.9 * dim; ctx.lineWidth = (phone ? 1.4 : 2) * bold; line(pts);
      const wide2 = Math.max(1, (phone ? 22 : W < 961 ? 40 : 47) / (0.2 * zoom)); // people stand clear of the organization at any size
      M.folk.forEach(([fx, fy], n) => { const f = see(t.x + fx * wide2 * lands[i], t.y + fy * wide2 * lands[i], 0), el = ones[i * M.folk.length + n]; ctx.strokeStyle = ink.near; ctx.globalAlpha = 0.8 * lands[i] * dim; ctx.lineWidth = 1.3; line([b, f]); el.style.transform = `translate(${f[0].toFixed(1)}px, ${f[1].toFixed(1)}px) scale(${(f[2] * lands[i]).toFixed(3)})`; });
      orgs[i].style.transform = `translate(${b[0].toFixed(1)}px, ${b[1].toFixed(1)}px) scale(${(b[2] * lands[i]).toFixed(3)})`;
    });
    const show = (i, also) => (!lands[i] ? 0 : pick < 0 || kin.includes(i) || also ? 1 : 0.28);
    orgs.forEach((el, i) => { el.style.opacity = show(i, false); }); ones.forEach((el, n) => { const i = Math.floor(n / M.folk.length); el.style.opacity = show(i, from.includes(i)); });
    let news = -1; // the community whose name shows: the chosen one, or where a journey has just arrived
    // journeys: a person, through BiLink, to an organization somewhere else
    const live = ease(0.82, 0.95, lift);
    if (pick >= 0 && !since) since = time || 1;
    if (live) (pick < 0 ? [0, 0.5] : kin.map(() => 0)).forEach((shift, nth) => {
      const beat = pick < 0 ? time / 4200 + shift : Math.max(0, time - since) / 2600, [f, t] = pick < 0 ? tours[(Math.floor(beat) * 2 + (shift ? 1 : 0)) % tours.length] : [from[nth], kin[nth]], q = beat % 1, p = ease(0, 0.86, q), A = towns[f], B = towns[t], half = A.d / (A.d + B.d);
      const spot = (v) => (v < half ? on(A, 1 - v / half) : on(B, (v - half) / (1 - half)));
      for (let n = 0; n < 16; n += 1) { const v = p - n * 0.011; if (v <= 0 || q > 0.88) break; const [x, y, k] = spot(v); ctx.globalAlpha = live * (1 - n / 16) ** 1.6; ctx.fillStyle = ink.b; ctx.beginPath(); ctx.arc(x, y, (n ? 3.4 - n * 0.16 : 4.6) * k * (phone ? 0.7 : 1), 0, 6.3); ctx.fill(); }
      const hit = clamp((q - 0.84) / 0.16); if (q > 0.62 && !shift) news = t; if (hit) { const [x, y, k] = see(B.x, B.y, 0); ctx.globalAlpha = live * (1 - hit); ctx.strokeStyle = ink.b; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(x, y, (20 + 34 * hit) * k * (phone ? 0.65 : 1), (20 + 34 * hit) * k * s * (phone ? 0.65 : 1), 0, 0, 6.3); ctx.stroke(); }
    });
    const names = pick >= 0 ? kin : [news];
    if (names.join() !== told) { told = names.join(); orgs.forEach((el, i) => el.classList.toggle('named', names.includes(i))); tiles.forEach((el) => el.classList.toggle('on', names.some((n) => n >= 0 && orgs[n].dataset.kind === el.dataset.kind))); }
    const h = see(hx, hy, 0); // rings around BiLink
    [0, 0.5].forEach((d) => { const q = (time / 3600 + d) % 1; ctx.globalAlpha = 0.5 * (1 - q); ctx.strokeStyle = ink.near; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(h[0], h[1], zoom * 0.42 * q + 10, (zoom * 0.42 * q + 10) * s, 0, 0, 6.3); ctx.stroke(); });
    ctx.globalAlpha = 1;
    hub.style.opacity = 1; hub.style.transform = `translate(${h[0].toFixed(1)}px, ${h[1].toFixed(1)}px) scale(${mix(1.25, 1, e).toFixed(3)})`;
  };
  return Object.assign(api, { size, draw });
}
// Where the visitor is: the menu and the chapter dots mark the current part, a thin line shows how far down the page
const bar = document.querySelector('header'), marks = [...$$('.rail a')].map((a) => [a.hash, document.querySelector(a.hash)]);
const menuOf = { '#network': '#about', '#canada': '#programs' };
let spot = '';
function locate() {
  const end = document.documentElement.scrollHeight - innerHeight;
  root.classList.toggle('down', scrollY > 40);
  bar.style.setProperty('--read', end > 0 ? clamp(scrollY / end).toFixed(4) : 0);
  let now = marks[0][0];
  marks.forEach(([id, el]) => { if (el.getBoundingClientRect().top <= innerHeight * 0.45) now = id; });
  if (scrollY < 40) now = marks[0][0]; else if (end - scrollY < 4) now = marks[marks.length - 1][0];
  if (now === spot) return;
  spot = now;
  $$('.rail a').forEach((a) => (a.hash === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  $$('header nav a, .menu a').forEach((a) => (a.hash === (menuOf[now] || now) ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
}
addEventListener('scroll', locate, { passive: true });
addEventListener('resize', locate);
let sizing = 0;
resized(() => { document.documentElement.classList.add('sized'); clearTimeout(sizing); sizing = setTimeout(() => document.documentElement.classList.remove('sized'), 250); });
locate();

// The panorama: `focus` is the place being looked at for a progress of 0 to 1, so every province can be reached, the first and last too
const pan = document.querySelector('.pan'), world = document.querySelector('.trip'), signs = [...$$('.at')], halts = signs.map((el) => +el.dataset.x);
const hops = [...$$('.hop')], halt = [...$$('.route div button')], line = document.querySelector('.route em');
let here = 0, ride = (n) => { // without motion the picture is a plain sideways scroller
  pan.scrollTo({ left: halts[n] * world.offsetWidth / 4400 - pan.offsetWidth / 2 });
  mark(n);
};
function view() {
  const w = pan.offsetWidth, s = world.offsetWidth / 4400 || 1, far = Math.max(0, world.offsetWidth - w);
  const reach = clamp(1 - 2 * Math.min(halts[0], 4400 - halts[halts.length - 1]) * s / Math.max(1, w)), from = w * (1 - reach) / 2, span = far + w * reach || 1;
  return { focus: (p) => (from + p * span) / s, progress: (x) => clamp((x * s - from) / span) };
}
function mark(n, x = halts[n]) {
  here = n;
  let k = halts.findIndex((h) => h > x); if (k < 0) k = halts.length - 1; if (k === 0) k = 1;
  line.style.transform = `scaleX(${clamp((k - 1 + clamp((x - halts[k - 1]) / (halts[k] - halts[k - 1]))) / (halts.length - 1)).toFixed(4)})`;
  halt.forEach((b, i) => { b.firstChild.classList.toggle('past', i < n); b.firstChild.classList.toggle('here', i === n); });
  signs.forEach((el, i) => el.classList.toggle('here', i === n));
  hops[0].disabled = n === 0; hops[1].disabled = n === halts.length - 1;
}
const nearest = (x) => halts.reduce((best, h, n) => (Math.abs(h - x) < Math.abs(halts[best] - x) ? n : best), 0);
let aim = -1, rest = 0; // quick presses add up while the page is still moving
const step = (d) => {
  aim = Math.min(halts.length - 1, Math.max(0, (aim < 0 ? here : aim) + d));
  clearTimeout(rest); rest = setTimeout(() => { aim = -1; }, 900);
  ride(aim);
};
hops.forEach((b) => b.addEventListener('click', () => step(+b.dataset.hop)));
halt.forEach((b, n) => b.addEventListener('click', () => ride(n)));
document.querySelector('.route').addEventListener('keydown', (e) => {
  const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (d) { e.preventDefault(); step(d); }
});
mark(0);

// "Get involved": the people of the chosen window come to life. Every hand is a target, the elbows are worked out, so hands stay on what they hold.
if (!calm.matches) document.querySelectorAll('.who a').forEach((link, which) => {
  const pic = link.querySelector('.bit'), part = {}, folk = {}, F = (v) => v.toFixed(1), S = Math.sin;
  pic.querySelectorAll('[data-m]').forEach((el) => { part[el.dataset.m] = el; });
  const bend = (sx, sy, tx, ty, a, b, side) => {
    const dx = tx - sx, dy = ty - sy, d = Math.max(0.01, Math.hypot(dx, dy)), m = Math.min(d, (a + b) * 0.998), g = Math.atan2(dy, dx) + side * Math.acos(Math.max(-1, Math.min(1, (a * a + m * m - b * b) / (2 * a * m))));
    return [sx + a * Math.cos(g), sy + a * Math.sin(g), sx + dx * m / d, sy + dy * m / d];
  };
  pic.querySelectorAll('[data-who]').forEach((g) => {
    const [x, y, k, neck] = g.dataset.at.split(',').map(Number), arms = [], legs = [...g.querySelectorAll('[data-leg]')].map((el) => [el.dataset.leg.split(',').map(Number), el.children[0], el.children[1]]), heads = g.querySelectorAll('[data-head]');
    g.querySelectorAll('[data-arm]').forEach((el) => { const v = el.dataset.arm.split(',').map(Number); arms[v[0]] = [v, [...el.querySelectorAll('path')], el.querySelector('circle')]; });
    let mx = 0, my = 0, turn = 0;
    folk[g.dataset.who] = {
      body(dx, dy, r = 0) { [mx, my, turn] = [dx, dy, r * Math.PI / 180]; g.setAttribute('transform', `translate(${F(x + dx)} ${F(y + dy)}) rotate(${F(r)}) scale(${k})`); },
      hand(n, dx, dy) { // how far the hand has moved in the street, whatever the body does
        const [v, paths, palm] = arms[n], [, sx, sy, a, side, rx, ry] = v, X = rx * k + dx - mx, Y = ry * k + dy - my, c = Math.cos(turn), s = S(turn);
        const [ex, ey, hx, hy] = bend(sx, sy, (X * c + Y * s) / k, (Y * c - X * s) / k, a, a * 0.95, side);
        paths[0].setAttribute('d', `M${sx} ${sy}L${F(ex)} ${F(ey)}L${F(hx)} ${F(hy)}`);
        if (paths[1]) paths[1].setAttribute('d', `M${sx} ${sy}L${F(sx + (ex - sx) * 0.62)} ${F(sy + (ey - sy) * 0.62)}`);
        palm.setAttribute('cx', F(hx)); palm.setAttribute('cy', F(hy));
      },
      foot(n, dx, dy, spare = 0) {
        const [[sx, sy, long, side, ax, ay], leg, shoe] = legs[n], [kx, ky, fx, fy] = bend(sx, sy, ax + dx, ay + dy, long + spare, long + spare, side);
        leg.setAttribute('d', `M${sx} ${sy}L${F(kx)} ${F(ky)}L${F(fx)} ${F(fy)}`); shoe.setAttribute('transform', `translate(${F(dx)} ${F(dy)})`);
      },
      head(r) { heads.forEach((h) => h.setAttribute('transform', `rotate(${F(r)} 0 ${neck})`)); }, k,
    };
  });
  const move = (el, dx, dy, r = 0, ox = 0, oy = 0) => el.setAttribute('transform', `translate(${F(dx)} ${F(dy)})${r ? ` rotate(${F(r)} ${ox} ${oy})` : ''}`);
  const keys = (t, list) => { // eased steps between [time, value] pairs
    let n = 1; while (n < list.length - 1 && t > list[n][0]) n += 1;
    const [a, u] = list[n - 1], [b, v] = list[n], p = clamp((t - a) / (b - a));
    return u + (v - u) * p * p * (3 - 2 * p);
  };
  const { dad, mum, kid, flyer, digger, waterer, shooter, reader, pupil, friend, host, guest, giver } = folk;
  const scene = [(t, w) => { // a kite in the wind, a wave to the neighbours
    const dx = w * (9 * S(t * 1.3) + 3 * S(t * 2.9)), dy = w * (6 * S(t * 1.9 + 1) - 4), r = w * (11 * S(t * 1.3 + 0.9)), a = r * Math.PI / 180, tug = w * S(t * 2.6);
    move(part.kite, dx, dy, r, 330, 87);
    const tx = 330 + dx - 29 * S(a), ty = 87 + dy + 29 * Math.cos(a), hx = 281 + 2.5 * tug, hy = 293 - 3 * tug;
    part.string.setAttribute('d', `M${F(hx)} ${F(hy)}Q${F(300 + dx * 0.3 - 5 * tug)} ${F(200 + 5 * tug)} ${F(tx)} ${F(ty)}`);
    const c = 1 + w * (S(t * 6) * 1.4 - 1), e = w * 5 * S(t * 6 - 0.9), f = w * 7 * S(t * 6 - 1.8);
    part.ribbon.setAttribute('d', `M330 116q${F(-8 * c)} 11 ${F(e)} 20t${F(f - 1)} 19`);
    move(part.bow1, -2.56 * (c - 1) + 0.64 * e, 0, w * 14 * S(t * 6 - 0.5), 329, 132); move(part.bow2, 4 * (c - 1) + 1.5 * e + 0.28 * f, 0, w * 18 * S(t * 6 - 1.3), 330, 146);
    flyer.body(0, 0, w * (-3 + 2 * S(t * 1.3))); flyer.hand(0, 2 * tug, 2.5 * tug); flyer.hand(1, hx - 281, hy - 293); flyer.head(w * (-8 + 3 * S(t * 1.3)));
    const hop = w * 4 * Math.abs(S(t * 3)), sw = w * S(t * 3);
    dad.hand(0, w * (4.5 * S(t * 7) - 3), w * (-4 + Math.abs(S(t * 7)))); dad.head(w * -4); dad.hand(1, 0, 0.8 * sw);
    mum.body(0, 0, w * S(t * 1.5)); mum.hand(0, 0, 0.8 * sw); mum.hand(1, 2 * sw, -hop * 0.5); mum.head(w * 4 * S(t * 1.5));
    kid.body(0, -hop, 2.5 * sw); kid.hand(0, 2 * sw, -hop * 0.5); kid.hand(1, 2 * sw, -hop - w * 3);
  }, (t, w) => { // dig, water, and a shot that drops through the hoop and bounces back
    const d = t % 1.9, push = w * keys(d, [[0, 0], [0.65, -8], [0.9, 3], [1.4, 1], [1.9, 0]]), lean = w * keys(d, [[0, 0], [0.65, -3], [0.9, 5], [1.9, 0]]), puff = clamp((d - 0.85) / 0.55);
    move(part.spade, 0.33 * push, 0.94 * push); digger.body(0, 0, lean); digger.hand(0, 0.33 * push, 0.94 * push); digger.hand(1, 0.33 * push, 0.94 * push); digger.head(lean);
    part.soil.setAttribute('opacity', F(w * (puff > 0 && puff < 1 ? 1 : 0)));
    [...part.soil.children].forEach((el, n) => move(el, [6, 11, -4][n] * puff, -4 * [11, 8, 9][n] * puff * (1 - puff) + 6 * puff * puff));
    const tip = w * (3 * S(t * 2.2) - 2);
    move(part.can, 0, 0, tip, 598, 294); waterer.head(w * -4 + tip * 0.5); waterer.body(0, 0, tip * 0.25); waterer.hand(0, 0, 0); waterer.hand(1, w * 1.5 * S(t * 2.2), 0);
    part.water.setAttribute('stroke-dashoffset', F(-t * 16)); move(part.sapling, 0, 0, w * 2.4 * S(t * 1.7), 561, 324);
    const s = t % 3.3, k = shooter.k; let bx, by, inside = false;
    if (s < 0.95) { const u = s / 0.95; bx = 21 * keys(u, [[0, 0], [0.12, 0], [1, 1]]); by = -82 * u - 380 * u * (1 - u); inside = u > 0.8; }
    else if (s < 1.42) { const u = (s - 0.95) / 0.47; bx = 21; by = -82 + 60 * u + 90 * u * u; inside = u < 0.35; }
    else if (s < 2.05) { const u = (s - 1.42) / 0.8; bx = 21 - 21 * u; by = 68 - 4 * 50 * u * (1 - u); }
    else { bx = keys(s, [[2.05, 4.5], [2.4, 3], [2.8, 0]]); by = keys(s, [[2.05, 34], [2.4, 42], [2.8, 0]]); }
    move(part.ball, w * bx, w * by, w * s * 200 * (s < 2.05 ? 1 : 0), 685, 254);
    if (inside !== (part.ball.nextElementSibling === part.ring)) part.ring[inside ? 'before' : 'after'](part.ball);
    const swish = w * keys(s, [[0, 0], [0.9, 0], [1.05, 1], [1.2, -0.4], [1.4, 0]]);
    part.net.setAttribute('transform', `translate(0 ${F(178 * -0.28 * swish)}) scale(1 ${(1 + 0.28 * swish).toFixed(2)})`);
    const air = 1 - w * (1 - keys(s, [[0, 1], [0.3, 0], [2.45, 0], [2.8, 1]])), low = w * keys(s, [[0.2, 0], [0.38, 4], [0.65, 0], [2.05, 0], [2.4, 6], [2.62, 0]]);
    shooter.body(0, 9 * (1 - air) + low); shooter.foot(0, 0, 2 * (1 - air) - low / k, 1); shooter.foot(1, 0, -3 * (1 - air) - low / k, 1);
    const hx = keys(s, [[0, 0], [0.2, 2], [0.6, 3], [1.7, 1], [2.05, 4.5], [2.4, 3], [2.8, 0]]), hy = keys(s, [[0, 0], [0.2, -3], [0.6, 32], [1.7, 30], [2.05, 34], [2.4, 42], [2.8, 0]]);
    shooter.hand(0, w * hx, w * hy); shooter.hand(1, w * hx, w * hy); shooter.head(w * keys(s, [[0, -10], [0.9, -16], [1.5, 6], [2.05, 8], [2.7, -10], [3.3, -10]]));
  }, (t, w) => { // the flag flies, a page turns, two hands go up
    const a = w * 3.8 * S(t * 5), b = w * 3.8 * S(t * 5 - 1.5), c = w * 3.8 * S(t * 5 - 3);
    part.flag.setAttribute('d', `M1001.5 84Q1010 ${F(81 + a)} 1017 ${F(85 + b)}T${F(1032 - w + w * S(t * 5 - 2))} ${F(86 + c)}V${F(99 + c)}Q1024 ${F(101 + 2 * b - a)} 1017 ${F(98 + b)}T1001.5 98Z`);
    const p = clamp((t % 2.4) / 0.75), q = Math.cos(Math.PI * p * p * (3 - 2 * p));
    part.page.setAttribute('opacity', p < 1 && w > 0.3 ? 1 : 0); part.page.setAttribute('transform', `translate(948 ${F(-7 * Math.sqrt(1 - q * q))}) scale(${q.toFixed(3)} 1) translate(-948 0)`);
    reader.head(w * (5 + 5 * S(t * 2.6))); reader.body(0, 0, w * S(t * 1.3)); reader.hand(0, 0, 0); reader.hand(1, 0, 0);
    const hop = w * 5 * Math.max(0, S(t * 5)), jump = w * 5 * Math.max(0, S(t * 5 + 2.4));
    pupil.body(0, -hop); pupil.hand(0, w * -2, w * (-3 + 3 * S(t * 9)) - hop); pupil.hand(1, w * 2, -hop - w * 2 * Math.abs(S(t * 5))); pupil.head(w * 5 * S(t * 2.5));
    friend.body(0, -jump, w * 2 * S(t * 2.5)); friend.hand(0, w * -4, -jump * 1.6 - w * 4); friend.hand(1, w * 4, -jump * 1.6 - w * 4); friend.head(w * -5 * S(t * 2.5 + 1));
  }, (t, w) => { // a warm handshake, and a box full of good will
    const s = t % 2.8, shake = w * 5 * S(s * 11) * keys(s, [[0, 0], [0.2, 1], [1.4, 1], [1.8, 0], [2.8, 0]]), nod = w * keys(s, [[0, 0], [0.4, 6], [0.8, 0], [1.2, 6], [1.7, 0], [2.8, 0]]);
    move(part.clasp, 0, shake); host.body(0, 0, nod * 0.35); guest.body(0, 0, nod * -0.35); host.hand(1, 0, shake); guest.hand(0, 0, shake); host.head(nod); guest.head(-nod); host.hand(0, w * -S(t * 2), 0); guest.hand(1, w * S(t * 2), 0);
    const up = w * (-3 - 3 * S(t * 3));
    move(part.box, 0, up); giver.body(0, w * -0.5 * (1 + S(t * 3))); giver.hand(0, 0, up); giver.hand(1, 0, up); giver.head(w * 5 * S(t * 1.5));
    part.hearts.setAttribute('opacity', w.toFixed(2));
    [...part.hearts.children].forEach((el, n) => { const u = (t / 2.6 + n / 3) % 1; el.setAttribute('transform', `translate(${F(1470 + 9 * S(u * 6 + n * 2) + [-6, 5, 0][n])} ${F(282 - 74 * u)}) scale(${(0.5 + 0.6 * u).toFixed(2)}) translate(-1470 -277)`); el.setAttribute('opacity', F(Math.min(1, 5 * u, 2.6 * (1 - u)))); });
  }][which];
  let want = 0, much = 0, t = 0, before = 0, busy = false;
  const beat = (now) => {
    const dt = Math.min(50, now - before) / 1000;
    before = now; t += dt; much += (want - much) * (1 - Math.exp(-dt / 0.16));
    if (!want && much < 0.01) { much = 0; busy = false; }
    scene(t, much);
    if (busy) requestAnimationFrame(beat); else t = 0;
  };
  const play = (on) => { want = on ? 1 : 0; if (on && !busy) { busy = true; before = performance.now(); requestAnimationFrame(beat); } };
  link.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') play(true); });
  link.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') play(false); });
  link.addEventListener('focus', () => { if (link.matches(':focus-visible')) play(true); });
  link.addEventListener('blur', () => play(false));
  if (matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => play(e.isIntersecting), { rootMargin: '-18% 0px -18% 0px', threshold: 0.6 }).observe(pic); // fingers cannot hover: the picture on screen moves
});

const map = chart(document.querySelector('.map'));
if (calm.matches || !('IntersectionObserver' in window)) { // no motion: the finished map, still
  const still = () => { map.size(); map.draw(1, 0); };
  resized(still);
  map.changed = still;
  new MutationObserver(still).observe(document.documentElement, { attributes: true, attributeFilter: ['data-sky'] });
  still();
  pan.addEventListener('scroll', () => { const x = (pan.scrollLeft + pan.offsetWidth / 2) * 4400 / (world.offsetWidth || 1); mark(nearest(x), x); }, { passive: true });
}
if (!calm.matches && 'IntersectionObserver' in window) {
  root.classList.add('motion');
  const one = (s) => document.querySelector(s);
  const hero = one('.hero'), words = one('.hero .in'), strip = one('.strip'), stage = one('.stage'), trip = one('.trip'), train = one('.train');
  const heroLayers = [...hero.querySelectorAll('.layer')].map((el) => [el, +el.dataset.k]);
  const tripLayers = [...trip.querySelectorAll('.layer')].map((el) => [el, +el.dataset.f, +el.dataset.a]);
  const cards = [...$$('.cards article')].map((el) => [el, [...el.querySelectorAll('[data-x], [data-y]')].map((g) => [g, +g.dataset.x || 0, +g.dataset.y || 0])]);
  const grow = one('.grow'), frame = one('.frame');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  let flow = -1, beat = 0, pulling = false; // with a mouse the panorama glides after the scroll; fingers bring their own momentum
  let lead = 0, tail = 0; // with a mouse the panorama rests at both ends before the page moves on
  let travel = 0, scale = 1, queued = false, lift = 0, looping = false, sight = view();
  pan.removeAttribute('tabindex');

  // The mandate lights up piece by piece as it is read: words in English and French, characters in Chinese
  const creed = one('.say h2');
  let bits = [], lit = -1;
  const split = () => {
    const han = /^zh/.test(root.lang);
    creed.setAttribute('aria-label', creed.innerText || creed.textContent);
    [...creed.childNodes].forEach((node) => {
      if (node.nodeType !== 3) return;
      const line = document.createElement('span');
      line.setAttribute('aria-hidden', 'true');
      (han ? [...node.data] : node.data.split(/(\s+)/)).forEach((s) => { if (!s.trim()) { line.append(s); return; } const w = document.createElement('span'); w.className = 'w'; w.textContent = s; line.append(w); });
      node.replaceWith(line);
    });
    bits = [...creed.querySelectorAll('.w')]; lit = -1;
  };
  split();
  addEventListener('language', () => { split(); measure(); });

  function measure() {
    travel = Math.max(0, trip.offsetWidth - stage.offsetWidth);
    scale = trip.offsetWidth / 4400 || 1;
    [lead, tail] = mouse.matches ? [Math.round(innerHeight * 0.16), Math.round(innerHeight * 0.3)] : [0, 0];
    strip.style.height = `${stage.offsetHeight + lead + tail + Math.min(travel * 0.75, innerHeight * (mouse.matches ? 3 : 2.4))}px`;
    grow.style.height = `${frame.offsetHeight + innerHeight * 1.1}px`;
    map.size();
    sight = view();
    draw();
  }
  function draw() {
    queued = false;
    const vh = innerHeight, y = scrollY;
    if (y < hero.offsetHeight + 100) {
      heroLayers.forEach(([el, k]) => { el.style.transform = `translate3d(0, ${(y * k).toFixed(1)}px, 0)`; });
      words.style.transform = `translate3d(0, ${(y * 0.16).toFixed(1)}px, 0)`;
      words.style.opacity = 1 - clamp((y - 160) / 380);
    }
    const at = creed.getBoundingClientRect();
    if (at.top < vh && at.bottom > 0) {
      const now = Math.round(clamp((vh * 0.88 - at.top) / (vh * 0.42)) * bits.length);
      if (now !== lit) { lit = now; bits.forEach((w, n) => w.classList.toggle('lit', n < now)); }
    }
    const box = strip.getBoundingClientRect();
    if (box.top < vh && box.bottom > 0) {
      const want = clamp((stage.getBoundingClientRect().top - box.top - lead) / Math.max(1, box.height - stage.offsetHeight - lead - tail)), now = performance.now();
      flow = !mouse.matches || flow < 0 ? want : flow + (want - flow) * (1 - Math.exp(-Math.min(50, now - beat) / (pulling ? 45 : 240)));
      if (Math.abs(want - flow) * travel < 0.3) flow = want;
      beat = now;
      const q = flow;
      if (q !== want) queue();
      trip.style.transform = `translate3d(${(-q * travel).toFixed(1)}px, 0, 0)`;
      tripLayers.forEach(([el, f, a]) => { el.style.transform = `translate3d(${((q - a) * travel * f).toFixed(1)}px, 0, 0)`; });
      const middle = (q * travel + stage.offsetWidth / 2) / scale;
      train.setAttribute('transform', `translate(${Math.min(3170, Math.max(340, middle - 640)).toFixed(1)} 0)`);
      const x = sight.focus(q);
      mark(nearest(x), x);
    }
    if (box.top >= vh || box.bottom <= 0) flow = -1;
    const g = grow.getBoundingClientRect();
    if (g.top < vh && g.bottom > 0) lift = clamp(0.04 + (frame.getBoundingClientRect().top - g.top) / Math.max(1, (g.height - frame.offsetHeight) * 0.88));
    if (box.top < vh && box.bottom > 0) { // the panorama opens from a card to the full width, and closes again
      const shut = Math.max(1 - clamp((vh - box.top) / (vh * 0.8)), clamp((vh - box.bottom) / (vh * 0.8)));
      stage.style.clipPath = shut ? `inset(0 ${(shut * 7).toFixed(2)}vw round ${(shut * 44).toFixed(1)}px)` : 'none';
    }
    cards.forEach(([el, parts]) => {
      const b = el.getBoundingClientRect();
      if (b.top > vh || b.bottom < 0) return;
      const p = clamp((vh - b.top) / (vh + b.height));
      parts.forEach(([g, dx, dy]) => { g.style.transform = `translate(${(dx * p).toFixed(1)}px, ${(dy * p).toFixed(1)}px)`; });
    });
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', queue, { passive: true });
  resized(measure);
  addEventListener('load', measure);
  measure();

  northern(stage);

  // Small animations run only while their picture is on screen; blocks rise in once
  const live = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('on', e.isIntersecting)), { threshold: 0.05 });
  [hero, stage, ...$$('.cards article')].forEach((el) => live.observe(el));
  const turn = (time) => { if (!looping) return; map.draw(lift, time); requestAnimationFrame(turn); };
  new IntersectionObserver(([e]) => { const was = looping; looping = e.isIntersecting; if (looping && !was) requestAnimationFrame(turn); }).observe(frame);

  // A light pull towards the start of a chapter once scrolling stops. It never acts inside the two scenes that follow the scroll.
  let last = scrollY, way = 0, wait = 0, held = false, gliding = false;
  const ends = () => { const first = strip.getBoundingClientRect().top + scrollY - bar.offsetHeight; return [first, first + strip.offsetHeight - stage.offsetHeight]; }; // where the panorama locks and lets go
  ride = (n) => { // scroll the page to the moment that shows this province
    letBe(); gliding = true;
    const [first, end] = ends(), spot = sight.progress(halts[n]);
    scrollTo({ top: Math.round(n === 0 && spot === 0 ? first : first + lead + spot * (end - first - lead - tail)), behavior: 'smooth' });
  };
  // The panorama can also be moved sideways: two fingers on a trackpad, or a drag with the mouse that runs on and slows down
  let hand = null, run = 0, exact = -1; // exact: the page keeps whole pixels only, slow moves need the rest
  const halted = () => { cancelAnimationFrame(run); run = 0; if (!hand) pulling = false; };
  const shift = (px) => { // px of the picture, forwards when positive; false once there is nothing left on that side
    letBe();
    const [top, end] = ends(), first = top + lead, length = end - top - lead - tail, y = Math.abs(scrollY - exact) < 1.01 ? exact : scrollY;
    const to = px > 0 ? Math.max(y, Math.min(first + length, y + px * length / travel)) : Math.min(y, Math.max(first, y + px * length / travel));
    if (Math.abs(to - y) < 0.01) return false;
    exact = to;
    scrollTo({ top: to, behavior: 'instant' });
    return true;
  };
  // The wheel around the panorama: however hard the push, it comes to rest inside the scene. The page only moves on with a new push from the edge.
  let goal = -1, seat = 0, tick = 0, then = 0; // goal: where the page is heading, seat: where it is, to the fraction
  const letBe = () => { cancelAnimationFrame(tick); tick = 0; goal = -1; };
  const roll = (now) => {
    if (Math.abs(scrollY - seat) > 3) { letBe(); return; } // someone else moved the page
    seat += (goal - seat) * (1 - Math.exp(-Math.min(50, Math.max(4, now - then)) / 75));
    then = now;
    if (Math.abs(goal - seat) < 0.5) seat = goal;
    scrollTo({ top: seat, behavior: 'instant' });
    if (seat === goal) letBe(); else tick = requestAnimationFrame(roll);
  };
  let wheeled = -1e4, usual = 0, axis = '', mine = false, free = false, stuck = 0, push = 0, gone = 0;
  addEventListener('wheel', (e) => {
    if (!mouse.matches || e.ctrlKey || sheet.open) return;
    const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1, dx = (e.deltaX || (e.shiftKey ? e.deltaY : 0)) * unit, dy = e.shiftKey ? 0 : e.deltaY * unit;
    const now = performance.now(), size = Math.abs(dy), [first, end] = ends(), y = goal < 0 ? scrollY : goal;
    const atEdge = dy > 0 ? y >= end - 1 : y <= first + 1, within = y >= first - 1 && y <= end + 1;
    if (now - wheeled > 200) { // a new push, not the tail of the last one
      axis = Math.abs(dx) > size ? 'x' : 'y'; usual = 0; stuck = 0; gone = 0;
      mine = e.cancelable && y > first - innerHeight * 1.3 && y < end + innerHeight * 1.3; free = within && atEdge;
    }
    wheeled = now;
    if (axis === 'x') { if (e.cancelable && stage.contains(e.target)) { e.preventDefault(); if (dx) shift(dx); } return; }
    if (!mine || !e.cancelable) return;
    e.preventDefault();
    if (!dy) return;
    if (!free && within && atEdge) { // held at the edge; pushing on, or pushing again, lets go
      if (!stuck) { stuck = now; push = 0; }
      if (now - stuck > 350 && size > 2.2 * usual + 14) free = true;
      if (now - stuck > 500 && size > 6 && size >= usual * 0.97) push += size;
      if (push > 320) free = true;
    }
    const soft = (size > 60 ? 60 + (size - 60) * 0.5 : size) * (within && gone > innerHeight * 0.9 && size < usual ? 0.3 : 1); // one flick crosses a few provinces, not the country
    usual = usual * 0.7 + size * 0.3; gone += soft;
    let to = y + Math.sign(dy) * soft;
    if (!free) to = dy > 0 && y <= end + 1 ? Math.min(to, end) : dy < 0 && y >= first - 1 ? Math.max(to, first) : to;
    to = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, to));
    if (Math.abs(to - scrollY) < 0.5 && goal < 0) return;
    if (goal < 0) { seat = scrollY; then = now; tick = requestAnimationFrame(roll); }
    goal = to;
  }, { passive: false });
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button || e.target.closest('a, button')) return;
    halted();
    hand = { id: e.pointerId, x: e.clientX, left: 0, trail: [[e.timeStamp, e.clientX]] };
    held = pulling = true;
    stage.setPointerCapture(e.pointerId); stage.classList.add('held');
  });
  stage.addEventListener('pointermove', (e) => {
    if (!hand || e.pointerId !== hand.id) return;
    const by = hand.x - e.clientX;
    hand.x = e.clientX;
    hand.trail = [...hand.trail.filter(([t]) => e.timeStamp - t < 90), [e.timeStamp, e.clientX]];
    if (by) shift(by);
  });
  const drop = (e) => {
    if (!hand || e.pointerId !== hand.id) return;
    const [t, x] = hand.trail.find(([at]) => e.timeStamp - at < 90) || [e.timeStamp, hand.x], time = e.timeStamp - t;
    let pace = time > 8 ? Math.max(-4, Math.min(4, (x - hand.x) / time)) : 0, before = performance.now(); // px a millisecond
    hand = null; held = false; stage.classList.remove('held');
    const coast = (now) => {
      const dt = Math.min(50, Math.max(0, now - before));
      before = now;
      const on = shift(pace * dt) || dt < 1;
      pace *= Math.exp(-dt / 420);
      if (on && Math.abs(pace) > 0.02) run = requestAnimationFrame(coast); else { run = 0; pulling = false; }
    };
    if (Math.abs(pace) > 0.05) run = requestAnimationFrame(coast); else pulling = false;
  };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((k) => stage.addEventListener(k, drop));
  ['wheel', 'keydown', 'pointerdown'].forEach((k) => addEventListener(k, (e) => { if (!hand || e.type !== 'pointerdown') halted(); if (e.type !== 'wheel') letBe(); }, { passive: true }));
  document.addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) { letBe(); gliding = true; } }); // a jump lands where it was sent
  const chapters = () => { // [position, reach ahead, reach behind], in screens
    const y = scrollY, up = (el) => el.getBoundingClientRect().top + y - bar.offsetHeight, end = (el) => el.getBoundingClientRect().bottom + y - innerHeight;
    return [[0, 0.3, 0.12], [up(one('.about')) + parseFloat(getComputedStyle(one('.about')).paddingTop) - 44, 0.3, 0.12], [up(grow), 0.3, 0, 'in'], [end(grow), 0, 0.3, 'out'], [up(one('.prog')), 0.45, 0.12], [up(strip), 0.45, 0, 'in'], [end(strip), 0, 0.5, 'out'], [up(one('.join')), 0.55, 0.1]];
  };
  const settle = () => {
    if (gliding) { gliding = false; way = 0; return; }
    if (held || !way) return;
    if (goal >= 0 || performance.now() - wheeled < 240) { wait = setTimeout(settle, 120); return; } // still being scrolled
    const y = scrollY, vh = innerHeight;
    const pick = chapters().map(([at, ahead, behind, kind]) => {
      const gap = (at - y) * way / vh; // positive: still ahead of us
      if (way < 0 && kind) [ahead, behind] = kind === 'out' ? [0.55, 0] : [0, 0.5];
      if (kind && mouse.matches) behind = Math.min(behind, 0.12); // leaving a scene on purpose is not pulled back
      return Math.abs(gap) < 0.006 ? [-1, at] : gap > 0 && gap <= ahead ? [gap, at] : gap < 0 && -gap <= behind ? [-gap + 0.2, at] : null;
    }).filter(Boolean).sort((a, b) => a[0] - b[0])[0];
    way = 0;
    if (pick && pick[0] >= 0) { gliding = true; scrollTo({ top: pick[1], behavior: 'smooth' }); }
  };
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - last) > 1) way = Math.sign(y - last); last = y; clearTimeout(wait); wait = setTimeout(settle, 170); }, { passive: true });
  ['wheel', 'keydown', 'pointerdown'].forEach((k) => addEventListener(k, () => { gliding = false; }, { passive: true }));
  addEventListener('touchstart', () => { held = true; gliding = false; }, { passive: true });
  ['touchend', 'touchcancel'].forEach((k) => addEventListener(k, () => { held = false; clearTimeout(wait); wait = setTimeout(settle, 170); }, { passive: true }));
  const rise = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in-view'); rise.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-r]').forEach((el) => rise.observe(el));
}
