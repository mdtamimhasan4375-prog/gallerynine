'use strict';
/* GalleryNine — Gulshan, Dhaka. All data lives in the visitor's browser (localStorage). */

/* ---------------- Catalogue data ---------------- */
const ARTISTS = [
  {id:'a1',name:'Farhana Rahman',medium:'Oil',base:'Dhaka',img:'images/artist-1.jpg',followers:4820,shows:14,since:2016,bio:'Farhana paints the river light of the Buriganga at dawn, building thin oil glazes over charcoal drawings until the water seems to hold its breath. Her canvases hang in private collections in Dhaka, Chattogram and London.'},
  {id:'a2',name:'Tanvir Chowdhury',medium:'Acrylic',base:'Dhaka',img:'images/artist-2.jpg',followers:3910,shows:11,since:2018,bio:'Tanvir works in bold acrylic geometry drawn from rickshaw art and old Dhaka signboards. He calls his style "street modernism" — hard edges, festival colour, and the rhythm of a crowded crossing.'},
  {id:'a3',name:'Sharmin Akter',medium:'Watercolor',base:'Rajshahi',img:'images/artist-3.jpg',followers:5265,shows:17,since:2014,bio:'Sharmin is known for luminous watercolours of Padma chars, monsoon fields and village ponds. She paints outdoors in a single sitting, letting the weather finish the picture with her.'},
  {id:'a4',name:'Nusrat Jahan',medium:'Mixed Media',base:'Dhaka',img:'images/artist-4.jpg',followers:3105,shows:9,since:2019,bio:'Nusrat layers jute, recycled paper, brass leaf and pigment into textured panels about memory and repair. Every surface carries a stitched seam — her signature mark of mending.'},
  {id:'a5',name:'Priya Das',medium:'Photography',base:'Khulna',img:'images/artist-5.jpg',followers:6140,shows:19,since:2013,bio:'Priya photographs the Sundarbans edge and the people who live by its tides. Her prints are made in small editions on cotton paper, signed and numbered by hand.'},
  {id:'a6',name:'Anika Tabassum',medium:'Print',base:'Dhaka',img:'images/artist-6.jpg',followers:2740,shows:8,since:2020,bio:'Anika is a printmaker working in woodcut and screen print. Her series on Dhaka rooftops — water tanks, pigeons, laundry lines — has become a quiet portrait of the city.'},
  {id:'a7',name:'Arif Hossain',medium:'Oil',base:'Sylhet',img:'images/artist-7.jpg',followers:4385,shows:13,since:2015,bio:'Arif paints the haor wetlands and tea-garden hills of Sylhet in deep greens and silver greys. He works large, often finishing a canvas across an entire season.'},
  {id:'a8',name:'Imran Sheikh',medium:'Photography',base:'Dhaka',img:'images/artist-8.jpg',followers:7025,shows:16,since:2017,bio:'Imran shoots the city after midnight — flyovers, night markets, empty platforms. His long-exposure prints turn Dhaka traffic into rivers of light.'},
  {id:'a9',name:'Dev Barua',medium:'Sculpture',base:'Chattogram',img:'images/artist-9.jpg',followers:2980,shows:10,since:2016,bio:'Dev carves and casts figures from river clay, bronze and reclaimed teak. His seated figures, half-finished on purpose, ask what a person owes to the place that shaped them.'},
  {id:'a10',name:'Kamal Uddin',medium:'Acrylic',base:'Barishal',img:'images/artist-10.jpg',followers:2415,shows:7,since:2021,bio:'Kamal paints boats — the launch ghats, fishing trawlers and narrow canals of Barishal — in flat acrylic shapes with a poster-maker\'s confidence.'},
  {id:'a11',name:'Rafiqul Islam',medium:'Mixed Media',base:'Dhaka',img:'images/artist-11.jpg',followers:3650,shows:12,since:2015,bio:'Rafiqul builds relief panels from old book pages, indigo dye and thread, tracing how stories travel through a family. His work rewards slow looking.'},
  {id:'a12',name:'Mitu Rani',medium:'Watercolor',base:'Mymensingh',img:'images/artist-12.jpg',followers:4330,shows:11,since:2018,bio:'Mitu paints flowers and gardens in transparent watercolour, one petal at a time. Her still lifes are studies in patience — and in the brief season of every bloom.'}
];

const ARTWORKS = [
  {id:'w1',title:'Crimson Current',artist:'a1',medium:'Oil',category:'Abstract',price:185000,oldPrice:220000,year:2025,dim:'122 × 91 cm',img:'images/art-abstract-crimson.jpg',status:'Available',featured:true,edition:'Original, signed',desc:'A surge of crimson and indigo oil, painted in one long sitting after a storm over the Buriganga. Farhana dragged a dry brush through wet paint to leave the white water-lines that cut across the canvas.'},
  {id:'w2',title:'Crossing Geometry',artist:'a2',medium:'Acrylic',category:'Abstract',price:96000,year:2025,dim:'100 × 100 cm',img:'images/art-geometric.jpg',status:'Available',featured:true,edition:'Original, signed',desc:'Orange, teal and ochre blocks lock together like rickshaws at a Gulshan crossing. Tanvir masked each edge by hand, so every line stays razor sharp.'},
  {id:'w3',title:'Festival Field',artist:'a2',medium:'Acrylic',category:'Abstract',price:118000,year:2024,dim:'140 × 90 cm',img:'images/art-chromatic.jpg',status:'Available',featured:false,edition:'Original, signed',desc:'A chromatic field of festival colour — marigold, vermilion and leaf green — built up in twelve thin acrylic layers. From across the room it hums; up close it crackles.'},
  {id:'w4',title:'Monsoon Silence',artist:'a4',medium:'Mixed Media',category:'Abstract',price:142000,year:2025,dim:'110 × 140 cm',img:'images/art-monochrome.jpg',status:'Available',featured:true,edition:'Original, signed',desc:'Black, white and grey pigment over jute and paper, stitched along one seam. Nusrat made it during the heaviest rain week of 2025, listening to water on a tin roof.'},
  {id:'w5',title:'Indigo Depths',artist:'a11',medium:'Mixed Media',category:'Abstract',price:88000,year:2024,dim:'90 × 90 cm',img:'images/art-indigo.jpg',status:'Reserved',featured:false,edition:'Original, signed',desc:'Indigo dye, book pages and thread under deep blue pigment. The buried text surfaces only when light falls across the panel at an angle.'},
  {id:'w6',title:'First Pigment',artist:'a6',medium:'Print',category:'Abstract',price:18500,year:2025,dim:'50 × 70 cm',img:'images/art-pigment.jpg',status:'Available',featured:false,edition:'Edition of 60, numbered',desc:'A burst of magenta, ochre and ultramarine — Anika\'s screen print about the moment colour first hits blank paper. Each print is numbered and signed in pencil.'},
  {id:'w7',title:'River Plain, Late Light',artist:'a7',medium:'Oil',category:'Landscape',price:210000,year:2024,dim:'150 × 100 cm',img:'images/art-river-plain.jpg',status:'Available',featured:true,edition:'Original, signed',desc:'A wide river plain under snow-lit hills, painted across a whole winter. Arif\'s silver-grey water carries the last light of the day toward the viewer.'},
  {id:'w8',title:'Lake of Embers',artist:'a7',medium:'Oil',category:'Landscape',price:168000,year:2025,dim:'120 × 90 cm',img:'images/art-mountain-lake.jpg',status:'Available',featured:false,edition:'Original, signed',desc:'Peaks catch fire above a still lake. The reflection is painted wet-into-wet, so mountain and mirror share the same breath of paint.'},
  {id:'w9',title:'Terraces After Rain',artist:'a3',medium:'Watercolor',category:'Landscape',price:64000,year:2025,dim:'76 × 56 cm',img:'images/art-terraces.jpg',status:'Available',featured:true,edition:'Original, signed',desc:'Green terraces step down through morning mist. Sharmin painted this in one sitting outdoors, and the damp air softened every edge for her.'},
  {id:'w10',title:'The City From Above',artist:'a8',medium:'Photography',category:'Cityscape',price:45000,year:2025,dim:'90 × 60 cm',img:'images/art-city-skyline.jpg',status:'Available',featured:false,edition:'Edition of 25, signed',desc:'A skyline at noon, shot from a rooftop with a tilt-shift lens so the towers stand like a model city. Printed on cotton paper, edition of twenty-five.'},
  {id:'w11',title:'Dusk Tower',artist:'a8',medium:'Photography',category:'Cityscape',price:52000,year:2024,dim:'90 × 60 cm',img:'images/art-city-dusk.jpg',status:'Available',featured:false,edition:'Edition of 25, signed',desc:'The tower holds the last pink of the sky while the streets below switch on. Imran waited eleven evenings for this exact balance of light.'},
  {id:'w12',title:'The Old Tree',artist:'a1',medium:'Oil',category:'Nature',price:154000,year:2023,dim:'130 × 97 cm',img:'images/art-ancient-tree.jpg',status:'Sold',featured:false,edition:'Original, signed',desc:'A centuries-old tree in deep forest shade, its trunk twisted like rope. This canvas found its home with a collector in Banani in spring 2026.'},
  {id:'w13',title:'Path Through Green',artist:'a5',medium:'Photography',category:'Nature',price:38000,year:2025,dim:'80 × 60 cm',img:'images/art-forest-path.jpg',status:'Available',featured:false,edition:'Edition of 30, signed',desc:'A path vanishes into a tunnel of trees toward a single opening of light. Priya made this print for walkers who believe every forest keeps one door open.'},
  {id:'w14',title:'Roses, Second Week',artist:'a12',medium:'Watercolor',category:'Still Life',price:47000,year:2025,dim:'56 × 76 cm',img:'images/art-roses.jpg',status:'Available',featured:true,edition:'Original, signed',desc:'Garden roses past their first perfection — edges browning, colours deepening. Mitu paints flowers in their second week, when they become honest.'},
  {id:'w15',title:'Lagoon Morning',artist:'a10',medium:'Acrylic',category:'Landscape',price:72000,year:2024,dim:'100 × 70 cm',img:'images/art-lagoon.jpg',status:'Available',featured:false,edition:'Original, signed',desc:'Turquoise water, a green island, two empty chairs. Kamal\'s flat acrylic shapes turn a beach morning into a poster you can step into.'},
  {id:'w16',title:'Elephant at Dusk',artist:'a5',medium:'Photography',category:'Nature',price:69000,year:2024,dim:'100 × 67 cm',img:'images/art-elephant.jpg',status:'Available',featured:true,edition:'Edition of 20, signed',desc:'An elephant crosses a dry pan as the sun touches the horizon. Priya waited three days in a hide for this single, quiet frame.'},
  {id:'w17',title:'High Peaks, Clear Day',artist:'a7',medium:'Oil',category:'Landscape',price:196000,oldPrice:240000,year:2023,dim:'150 × 100 cm',img:'images/art-peaks.jpg',status:'Available',featured:false,edition:'Original, signed',desc:'Granite peaks under a hard blue sky, autumn grass in the foreground. Arif scraped the paint back with a knife to let the rock show through.'},
  {id:'w18',title:'Peaks in Mist',artist:'a6',medium:'Print',category:'Landscape',price:24000,year:2025,dim:'70 × 50 cm',img:'images/art-mist-peaks.jpg',status:'Available',featured:false,edition:'Edition of 80, numbered',desc:'A monochrome print of summits dissolving into cloud. Anika carved the block so the mist is literally the paper left untouched.'},
  {id:'w19',title:'Falls in the Green',artist:'a5',medium:'Photography',category:'Nature',price:56000,year:2025,dim:'60 × 90 cm',img:'images/art-waterfall.jpg',status:'Available',featured:false,edition:'Edition of 30, signed',desc:'A waterfall threads down a jungle cliff, a small bridge crossing above it. Shot at dawn before the mist burned off.'},
  {id:'w20',title:'Coast From the Sky',artist:'a8',medium:'Photography',category:'Landscape',price:61000,year:2025,dim:'60 × 90 cm',img:'images/art-aerial-coast.jpg',status:'Available',featured:false,edition:'Edition of 25, signed',desc:'Turquoise shallows meet dark forest in a line of white surf. From the air, the coast becomes pure pattern — Imran\'s favourite kind of map.'},
  {id:'w21',title:'Butterfly, Held Light',artist:'a4',medium:'Mixed Media',category:'Nature',price:43000,year:2024,dim:'60 × 60 cm',img:'images/art-butterfly.jpg',status:'Available',featured:false,edition:'Original, signed',desc:'A black-and-white butterfly rests on layered green leaves, brass leaf catching light on one wing. A small panel with a long afterglow.'},
  {id:'w22',title:'Garden Visitor',artist:'a12',medium:'Watercolor',category:'Nature',price:39000,year:2025,dim:'56 × 42 cm',img:'images/art-butterfly-flowers.jpg',status:'Available',featured:false,edition:'Original, signed',desc:'An orange butterfly over zinnia blooms, painted petal by petal across nine mornings in Mitu\'s Mymensingh garden.'},
  {id:'w23',title:'Circle of Sky',artist:'a8',medium:'Photography',category:'Cityscape',price:58000,year:2024,dim:'80 × 80 cm',img:'images/art-circle-architecture.jpg',status:'Reserved',featured:false,edition:'Edition of 15, signed',desc:'Looking straight up through a circular tower to a disc of cloud. Architecture becomes an eye, and the sky looks back.'},
  {id:'w24',title:'Fortress on Still Water',artist:'a1',medium:'Oil',category:'Landscape',price:175000,year:2024,dim:'140 × 100 cm',img:'images/art-desert-fortress.jpg',status:'Available',featured:false,edition:'Original, signed',desc:'An earthen fortress doubled in mirror-still water at dusk. Farhana painted the reflection first, then the building — so the copy leads and the original follows.'},
  {id:'w25',title:'River of Stars',artist:'a5',medium:'Photography',category:'Nature',price:74000,year:2025,dim:'100 × 70 cm',img:'images/art-milky-way.jpg',status:'Available',featured:true,edition:'Edition of 20, signed',desc:'The Milky Way arcs over a dark ridge, far from city light. Priya stacked forty exposures to hold both the stars and the land in one frame.'},
  {id:'w26',title:'The Gallery Cat',artist:'a6',medium:'Print',category:'Still Life',price:15500,year:2025,dim:'42 × 60 cm',img:'images/art-cat.jpg',status:'Available',featured:false,edition:'Edition of 100, numbered',desc:'Every gallery has a cat; ours has a portrait. Anika\'s affectionate print of a kitten held up for inspection has become a GalleryNine favourite.'},
  {id:'w27',title:'Seated Figure, Unfinished',artist:'a9',medium:'Sculpture',category:'Sculpture',price:320000,year:2025,dim:'68 × 42 × 40 cm',img:'images/sculptor.jpg',status:'Available',featured:true,edition:'Bronze, edition of 8',desc:'Dev shapes a seated figure in clay before casting in bronze — the tool marks stay in the final cast. Half the face is left rough, on purpose: a person still becoming.'},
  {id:'w28',title:'Hall of Ancestors',artist:'a9',medium:'Sculpture',category:'Sculpture',price:485000,year:2023,dim:'Installation, 4 figures',img:'images/gallery-classical.jpg',status:'Available',featured:false,edition:'Bronze and teak, unique',desc:'Four standing figures in bronze and reclaimed teak, installed as a small hall of ancestors. Shown here in our classical room; the set is sold complete with plinths.'}
];

const EXHIBITIONS = [
  {id:'e1',title:'Nine Rivers: New Painting from Bangladesh',status:'Current',start:'2026-12-05',end:'2027-01-24',img:'images/hero-gallery.jpg',hall:'Main Hall, Ground Floor',ticket:300,artists:'Farhana Rahman, Arif Hossain, Sharmin Akter and six more',desc:'Our winter exhibition gathers nine painters who work by rivers — the Buriganga, Padma, haors of Sylhet and the canals of Barishal. Forty-two canvases trace how water light changes a palette, from Farhana Rahman\'s crimson currents to Sharmin Akter\'s single-sitting watercolours. Guided walks run every Saturday at 4 pm.'},
  {id:'e2',title:'Clay & Bronze: Dev Barua',status:'Current',start:'2026-11-14',end:'2027-01-10',img:'images/sculptor.jpg',hall:'Sculpture Court, First Floor',ticket:250,artists:'Dev Barua',desc:'Dev Barua\'s seated figures, half-finished on purpose, fill the Sculpture Court alongside the clay studies and tools that made them. A short film in the court shows the bronze pour at his Chattogram foundry.'},
  {id:'e3',title:'Night City: Photography After Midnight',status:'Upcoming',start:'2027-02-06',end:'2027-03-21',img:'images/art-city-dusk.jpg',hall:'Main Hall, Ground Floor',ticket:300,artists:'Imran Sheikh, Priya Das',desc:'Imran Sheikh and Priya Das photograph the hours most of us sleep through — empty platforms, night markets, the Milky Way beyond the city glow. Sixty prints, one darkened room, and a listening bench of recorded night sounds.'},
  {id:'e4',title:'Paper Gardens: Watercolour & Print',status:'Upcoming',start:'2027-04-03',end:'2027-05-16',img:'images/watercolor-work.jpg',hall:'Paper Room, First Floor',ticket:200,artists:'Mitu Rani, Anika Tabassum, Sharmin Akter',desc:'Flowers, rooftops and river chars on paper. Three artists who work small and slow show watercolours and prints alongside their sketchbooks, blocks and palettes — a spring exhibition about patience.'},
  {id:'e5',title:'Colour Fields: Abstract Now',status:'Past',start:'2026-08-08',end:'2026-09-27',img:'images/art-chromatic.jpg',hall:'Main Hall, Ground Floor',ticket:300,artists:'Tanvir Chowdhury, Nusrat Jahan, Rafiqul Islam',desc:'Our autumn abstract show paired Tanvir Chowdhury\'s hard geometry with Nusrat Jahan\'s stitched panels and Rafiqul Islam\'s indigo reliefs. The catalogue essay, "The Seam and the Edge", is available at the front desk.'},
  {id:'e6',title:'First Light: Emerging Artists 2026',status:'Past',start:'2026-05-02',end:'2026-06-14',img:'images/gallery-teal.jpg',hall:'Paper Room, First Floor',ticket:150,artists:'Twelve artists under thirty',desc:'Twelve artists under thirty, chosen from 340 submissions, showed first bodies of work across painting, print and photography. Three were signed to the GalleryNine roster from this exhibition.'}
];

const REVIEWS = [
  {name:'Rashedul Karim',role:'Collector, Banani',img:'images/artist-7.jpg',stars:5,text:'I bought Crimson Current after seeing it in the winter show. The gallery framed it, delivered it, and hung it in my study the same week. It changes colour through the day — I still stop in front of it every morning.'},
  {name:'Shirin Sultana',role:'Member since 2023',img:'images/artist-5.jpg',stars:5,text:'The Saturday guided walks are the best hour of my week. Curators actually know the artists, and the members\' previews let you talk to painters before the crowds arrive.'},
  {name:'Mahmudul Hasan',role:'First-time buyer',img:'images/artist-9.jpg',stars:5,text:'I knew nothing about buying art. The team explained editions, framing and care without any pressure, and my print arrived with a signed certificate. Already saving for a second piece.'},
  {name:'Farida Yasmin',role:'Art teacher, Uttara',img:'images/artist-3.jpg',stars:5,text:'I bring my students every term. GalleryNine staff run a looking exercise with them in front of one painting — twenty minutes on a single canvas. The children remember it all year.'},
  {name:'Arman Chowdhury',role:'Patron member',img:'images/artist-11.jpg',stars:5,text:'As a Patron I get studio visits and first refusal on new work. Watching Dev Barua pour bronze in Chattogram was worth the membership on its own.'},
  {name:'Nabila Islam',role:'Visitor from Chattogram',img:'images/artist-12.jpg',stars:4,text:'A calm, beautiful space in the middle of Gulshan. The sculpture court in late afternoon light is something special. Book the timed entry on weekends — it fills up.'}
];

const TIERS = [
  {id:'friend',name:'Friend',price:2500,tagline:'For regular visitors',perks:['Free entry to all exhibitions for one year','Members\' preview evenings','10% off in the gallery shop','Monthly collectors\' letter']},
  {id:'patron',name:'Patron',price:7500,tagline:'For growing collectors',featured:true,perks:['Everything in Friend','Guest passes — bring two friends free','Studio visits with roster artists','First refusal on new works','15% off framing services']},
  {id:'collector',name:'Collector Circle',price:18000,tagline:'For serious collections',perks:['Everything in Patron','Private curator consultations','Home hanging and lighting advice','Invitations to art-fair trips','Annual catalogue, signed by the artists']}
];

const SLOTS = ['10:30 AM','12:00 PM','2:00 PM','3:30 PM','5:00 PM','6:30 PM'];

/* ---------------- Storage helpers ---------------- */
const store = {
  get(k, fallback){ try{ const v = localStorage.getItem('gn_' + k); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; } },
  set(k, v){ try{ localStorage.setItem('gn_' + k, JSON.stringify(v)); }catch(e){} }
};
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const money = n => '৳' + Number(n).toLocaleString('en-IN');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const artistById = id => ARTISTS.find(a => a.id === id);
const artworkById = id => ARTWORKS.find(w => w.id === id);
const exhibitionById = id => EXHIBITIONS.find(e => e.id === id);
const params = new URLSearchParams(location.search);
const fmtDate = iso => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const todayISO = () => new Date().toISOString().slice(0,10);
const uid = prefix => prefix + '-' + Date.now().toString(36).toUpperCase() + Math.floor(Math.random()*900 + 100);

function toast(msg, isError){
  let wrap = $('.toast-wrap');
  if(!wrap){ wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
  const t = document.createElement('div');
  t.className = 'toast' + (isError ? ' error' : '');
  t.textContent = msg;
  wrap.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 350); }, 3400);
}

/* ---------------- Accounts (salted hash only) ---------------- */
async function hashPassword(password, salt){
  const text = salt + '::' + password;
  if(window.crypto && crypto.subtle && crypto.subtle.digest){
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,'0')).join('');
  }
  /* Fallback iterated hash for contexts without SubtleCrypto — still never plain text. */
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for(let round = 0; round < 4000; round++){
    for(let i = 0; i < text.length; i++){
      h1 = Math.imul(h1 ^ text.charCodeAt(i), 0x01000193) >>> 0;
      h2 = Math.imul(h2 + text.charCodeAt(i) + round, 0x85ebca6b) >>> 0;
    }
  }
  return h1.toString(16).padStart(8,'0') + h2.toString(16).padStart(8,'0');
}
const makeSalt = () => Array.from(crypto.getRandomValues(new Uint8Array(12))).map(b => b.toString(16).padStart(2,'0')).join('');
const users = () => store.get('users', []);
const sessionEmail = () => store.get('session', null);
const currentUser = () => users().find(u => u.email === sessionEmail()) || null;
function saveUser(user){
  const list = users();
  const i = list.findIndex(u => u.email === user.email);
  if(i >= 0) list[i] = user; else list.push(user);
  store.set('users', list);
}

/* ---------------- Cart / favourites / follows ---------------- */
const cart = () => store.get('cart', []);
function setCart(c){ store.set('cart', c); paintCartCount(); }
function addToCart(id){
  const w = artworkById(id);
  if(!w) return;
  if(w.status !== 'Available'){ toast('"' + w.title + '" is ' + w.status.toLowerCase() + ' and cannot be added to the cart.', true); return; }
  const c = cart();
  const line = c.find(l => l.id === id);
  if(line) line.qty += 1; else c.push({id, qty:1});
  setCart(c);
  toast('Added "' + w.title + '" to your cart.');
}
const favs = () => store.get('favs', []);
function toggleFav(id, btn){
  let f = favs();
  const on = f.includes(id);
  f = on ? f.filter(x => x !== id) : f.concat(id);
  store.set('favs', f);
  if(btn){ btn.classList.toggle('on', !on); btn.textContent = !on ? '♥' : '♡'; btn.title = !on ? 'Remove from favourites' : 'Save to favourites'; }
  toast(on ? 'Removed from favourites.' : 'Saved to your favourites.');
  return !on;
}
const follows = () => store.get('follows', []);
function toggleFollow(id, btn){
  let f = follows();
  const on = f.includes(id);
  f = on ? f.filter(x => x !== id) : f.concat(id);
  store.set('follows', f);
  const a = artistById(id);
  if(btn){ btn.textContent = on ? 'Follow artist' : 'Following ✓'; btn.classList.toggle('brass', !on); }
  toast(on ? 'You unfollowed ' + a.name + '.' : 'You are now following ' + a.name + '. New works will appear in your dashboard.');
}
function paintCartCount(){
  const n = cart().reduce((s,l) => s + l.qty, 0);
  $$('.cart-count').forEach(el => { el.textContent = n; el.style.display = n ? 'flex' : 'none'; });
}

/* ---------------- Shared chrome ---------------- */
function initChrome(){
  const savedTheme = store.get('theme', 'light');
  document.documentElement.dataset.theme = savedTheme;
  $$('[data-theme-toggle]').forEach(btn => {
    btn.textContent = savedTheme === 'dark' ? '☀' : '☾';
    btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      store.set('theme', next);
      $$('[data-theme-toggle]').forEach(b => b.textContent = next === 'dark' ? '☀' : '☾');
      toast(next === 'dark' ? 'Evening gallery lighting on.' : 'Daylight gallery lighting on.');
    });
  });
  const burger = $('.hamburger'), nav = $('nav.main');
  if(burger && nav) burger.addEventListener('click', () => nav.classList.toggle('open'));
  const page = location.pathname.split('/').pop() || 'index.html';
  $$('nav.main a').forEach(a => { if(a.getAttribute('href') === page) a.classList.add('active'); });
  const user = currentUser();
  $$('[data-auth-link]').forEach(a => {
    if(user){ a.textContent = 'My Gallery'; a.href = 'dashboard.html'; }
  });
  paintCartCount();
  $$('[data-newsletter]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if(!validEmail(input.value)){ markInvalid(input, true); toast('Please enter a valid email address.', true); return; }
    markInvalid(input, false);
    const list = store.get('newsletter', []);
    if(!list.includes(input.value.trim().toLowerCase())) list.push(input.value.trim().toLowerCase());
    store.set('newsletter', list);
    form.reset();
    toast('Welcome to the collectors\' letter. The next edition arrives on the first Sunday of the month.');
  }));
}

/* ---------------- Validation ---------------- */
const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());
const validPhone = v => /^[+0-9][0-9\s-]{7,17}$/.test(String(v || '').trim());
function markInvalid(input, bad){
  const field = input.closest('.field');
  if(field) field.classList.toggle('invalid', !!bad);
  return !bad;
}
function requireField(input, test){
  const ok = test(input.value);
  markInvalid(input, !ok);
  return ok;
}

/* ---------------- Cards ---------------- */
function artworkCard(w){
  const a = artistById(w.artist);
  const fav = favs().includes(w.id);
  const tag = w.status !== 'Available' ? '<span class="tag ' + w.status.toLowerCase() + '">' + w.status + '</span>' : '<span class="tag">' + esc(w.medium) + '</span>';
  return '<article class="card">' +
    '<div class="ph"><a href="artwork.html?id=' + w.id + '"><img src="' + w.img + '" alt="' + esc(w.title) + ' by ' + esc(a.name) + '" loading="lazy"></a></div>' +
    '<div class="body">' + tag +
    '<h3><a href="artwork.html?id=' + w.id + '">' + esc(w.title) + '</a></h3>' +
    '<p class="meta"><a href="artist.html?id=' + a.id + '">' + esc(a.name) + '</a> · ' + w.year + ' · ' + esc(w.dim) + '</p>' +
    '<div class="row"><span class="price">' + (w.oldPrice ? '<s>' + money(w.oldPrice) + '</s>' : '') + money(w.price) + '</span>' +
    '<span style="display:flex;gap:8px;align-items:center">' +
    '<button class="fav-btn' + (fav ? ' on' : '') + '" data-fav="' + w.id + '" title="' + (fav ? 'Remove from favourites' : 'Save to favourites') + '">' + (fav ? '♥' : '♡') + '</button>' +
    '<button class="btn small" data-add-cart="' + w.id + '"' + (w.status !== 'Available' ? ' disabled' : '') + '>' + (w.status === 'Available' ? 'Add to cart' : w.status) + '</button>' +
    '</span></div></div></article>';
}
function artistCard(a){
  const works = ARTWORKS.filter(w => w.artist === a.id).length;
  const following = follows().includes(a.id);
  return '<article class="card artist-card">' +
    '<div class="ph"><a href="artist.html?id=' + a.id + '"><img src="' + a.img + '" alt="Portrait of ' + esc(a.name) + '" loading="lazy"></a></div>' +
    '<div class="body"><span class="tag">' + esc(a.medium) + '</span>' +
    '<h3><a href="artist.html?id=' + a.id + '">' + esc(a.name) + '</a></h3>' +
    '<p class="meta">' + esc(a.base) + ' · ' + works + ' works at GalleryNine · ' + a.shows + ' exhibitions</p>' +
    '<div class="row"><button class="btn small' + (following ? ' brass' : ' ghost') + '" data-follow="' + a.id + '">' + (following ? 'Following ✓' : 'Follow artist') + '</button>' +
    '<a class="btn small ghost" href="artist.html?id=' + a.id + '">View works</a></div></div></article>';
}
function exhibitionCard(e){
  return '<article class="card">' +
    '<div class="ph"><a href="exhibition.html?id=' + e.id + '"><img src="' + e.img + '" alt="' + esc(e.title) + '" loading="lazy" style="height:250px"></a></div>' +
    '<div class="body"><span class="tag">' + esc(e.status) + ' exhibition</span>' +
    '<h3><a href="exhibition.html?id=' + e.id + '">' + esc(e.title) + '</a></h3>' +
    '<p class="meta">' + fmtDate(e.start) + ' — ' + fmtDate(e.end) + '<br>' + esc(e.hall) + '</p>' +
    '<p class="meta" style="margin-top:8px">' + esc(e.desc.slice(0, 130)) + '…</p>' +
    '<div class="row"><span class="price">' + (e.status === 'Past' ? 'Closed' : money(e.ticket) + ' <small style="font-size:.8rem;color:var(--muted)">/ ticket</small>') + '</span>' +
    '<a class="btn small" href="exhibition.html?id=' + e.id + '">' + (e.status === 'Past' ? 'View archive' : 'Book tickets') + '</a></div></div></article>';
}
function bindCardButtons(root){
  $$('[data-add-cart]', root).forEach(b => b.addEventListener('click', () => addToCart(b.dataset.addCart)));
  $$('[data-fav]', root).forEach(b => b.addEventListener('click', () => toggleFav(b.dataset.fav, b)));
  $$('[data-follow]', root).forEach(b => b.addEventListener('click', () => toggleFollow(b.dataset.follow, b)));
}

/* ---------------- Home ---------------- */
function initHome(){
  const featured = $('#featured-grid');
  if(featured){
    featured.innerHTML = ARTWORKS.filter(w => w.featured).slice(0, 6).map(artworkCard).join('');
    bindCardButtons(featured);
  }
  const artistsEl = $('#home-artists');
  if(artistsEl){
    artistsEl.innerHTML = ARTISTS.slice(0, 4).map(artistCard).join('');
    bindCardButtons(artistsEl);
  }
  const reviewsEl = $('#home-reviews');
  if(reviewsEl){
    reviewsEl.innerHTML = REVIEWS.slice(0, 3).map(r =>
      '<article class="review"><div class="stars">' + '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars) + '</div>' +
      '<p>“' + esc(r.text) + '”</p><div class="who"><img src="' + r.img + '" alt="' + esc(r.name) + '"><div><b>' + esc(r.name) + '</b><span>' + esc(r.role) + '</span></div></div></article>').join('');
  }
  const visitForm = $('#quick-visit');
  if(visitForm) visitForm.addEventListener('submit', e => {
    e.preventDefault();
    const ex = $('#qv-exhibition'), date = $('#qv-date'), slot = $('#qv-slot'), guests = $('#qv-guests');
    let ok = true;
    ok = requireField(date, v => v && v >= todayISO()) && ok;
    if(!ok){ toast('Please choose a visit date from today onwards.', true); return; }
    location.href = 'exhibition.html?id=' + ex.value + '&date=' + date.value + '&slot=' + encodeURIComponent(slot.value) + '&guests=' + guests.value;
  });
  const qvDate = $('#qv-date');
  if(qvDate) qvDate.min = todayISO();
}

/* ---------------- Artworks listing ---------------- */
function initArtworks(){
  const grid = $('#artworks-grid');
  if(!grid) return;
  const search = $('#f-search'), medium = $('#f-medium'), category = $('#f-category'),
        price = $('#f-price'), sort = $('#f-sort'), count = $('#result-count');
  const priceRanges = {all:[0,Infinity], under50:[0,50000], '50to100':[50000,100000], '100to200':[100000,200000], over200:[200000,Infinity]};
  function render(){
    const q = search.value.trim().toLowerCase();
    const [lo, hi] = priceRanges[price.value] || priceRanges.all;
    let list = ARTWORKS.filter(w => {
      const a = artistById(w.artist);
      return (!q || (w.title + ' ' + a.name + ' ' + w.medium + ' ' + w.category).toLowerCase().includes(q)) &&
        (medium.value === 'all' || w.medium === medium.value) &&
        (category.value === 'all' || w.category === category.value) &&
        w.price >= lo && w.price < hi;
    });
    const by = {
      featured:(x,y) => (y.featured - x.featured) || y.price - x.price,
      'price-asc':(x,y) => x.price - y.price,
      'price-desc':(x,y) => y.price - x.price,
      title:(x,y) => x.title.localeCompare(y.title),
      'year-desc':(x,y) => y.year - x.year,
      'year-asc':(x,y) => x.year - y.year
    };
    list.sort(by[sort.value] || by.featured);
    count.textContent = list.length + (list.length === 1 ? ' artwork' : ' artworks') + ' on view';
    grid.innerHTML = list.length ? list.map(artworkCard).join('') :
      '<div class="empty" style="column-span:all"><h3>No works match those filters</h3><p>Try a wider price range, or clear the search to see the full collection.</p><br><button class="btn" id="clear-filters">Clear all filters</button></div>';
    bindCardButtons(grid);
    const clear = $('#clear-filters');
    if(clear) clear.addEventListener('click', () => {
      search.value = ''; medium.value = 'all'; category.value = 'all'; price.value = 'all'; sort.value = 'featured'; render();
    });
  }
  [search, medium, category, price, sort].forEach(el => el.addEventListener('input', render));
  const presetMedium = params.get('medium'), presetQ = params.get('q');
  if(presetMedium && $$('option', medium).some(o => o.value === presetMedium)) medium.value = presetMedium;
  if(presetQ) search.value = presetQ;
  render();
}

/* ---------------- Artwork detail ---------------- */
function initArtwork(){
  const root = $('#artwork-detail');
  if(!root) return;
  const w = artworkById(params.get('id')) || ARTWORKS[0];
  const a = artistById(w.artist);
  document.title = w.title + ' — GalleryNine';
  const fav = favs().includes(w.id);
  root.innerHTML =
    '<div><div class="art-frame" id="zoom-frame" title="Click to view large"><img src="' + w.img + '" alt="' + esc(w.title) + ' by ' + esc(a.name) + '"></div>' +
    '<p class="hint" style="margin-top:12px;text-align:center">Click the artwork to view it large and zoom in.</p></div>' +
    '<div><span class="tag">' + esc(w.medium) + ' · ' + esc(w.category) + '</span>' +
    (w.status !== 'Available' ? ' <span class="tag ' + w.status.toLowerCase() + '">' + w.status + '</span>' : '') +
    '<h1>' + esc(w.title) + '</h1>' +
    '<p class="artist-line">by <a href="artist.html?id=' + a.id + '"><strong>' + esc(a.name) + '</strong></a> · ' + esc(a.base) + '</p>' +
    '<p class="big-price">' + (w.oldPrice ? '<s style="color:var(--muted);font-size:1.2rem;margin-right:10px">' + money(w.oldPrice) + '</s>' : '') + money(w.price) + '</p>' +
    '<p class="hint">Framing, insured delivery inside Dhaka and a signed certificate of authenticity are included.</p>' +
    '<table class="spec">' +
    '<tr><td>Medium</td><td>' + esc(w.medium) + '</td></tr>' +
    '<tr><td>Year</td><td>' + w.year + '</td></tr>' +
    '<tr><td>Dimensions</td><td>' + esc(w.dim) + '</td></tr>' +
    '<tr><td>Edition</td><td>' + esc(w.edition) + '</td></tr>' +
    '<tr><td>Status</td><td>' + w.status + '</td></tr>' +
    '<tr><td>On view</td><td>GalleryNine, Gulshan-1 — ask at the front desk</td></tr></table>' +
    '<p style="color:var(--muted)">' + esc(w.desc) + '</p>' +
    '<div class="btn-row">' +
    '<button class="btn brass" id="detail-add"' + (w.status !== 'Available' ? ' disabled' : '') + '>' + (w.status === 'Available' ? 'Add to cart — ' + money(w.price) : w.status) + '</button>' +
    '<button class="btn ghost" id="detail-fav">' + (fav ? '♥ Saved to favourites' : '♡ Save to favourites') + '</button>' +
    '<a class="btn ghost" href="cart.html">View cart</a></div>' +
    '<div class="panel" style="margin-top:10px"><h2 style="font-size:1.3rem">Enquire about this work</h2>' +
    '<form id="enquiry-form" novalidate>' +
    '<div class="field"><label for="enq-name">Your name</label><input id="enq-name" autocomplete="name"><p class="err">Please tell us your name.</p></div>' +
    '<div class="field"><label for="enq-email">Email</label><input id="enq-email" type="email" autocomplete="email"><p class="err">Please enter a valid email address.</p></div>' +
    '<div class="field"><label for="enq-msg">Message</label><textarea id="enq-msg" rows="3">I would like to know more about “' + esc(w.title) + '” — is a private viewing possible this week?</textarea><p class="err">Please write a short message.</p></div>' +
    '<button class="btn block" type="submit">Send enquiry</button></form></div></div>';
  const user = currentUser();
  if(user){ $('#enq-name').value = user.name; $('#enq-email').value = user.email; }
  $('#detail-add').addEventListener('click', () => addToCart(w.id));
  $('#detail-fav').addEventListener('click', e => {
    const on = toggleFav(w.id, null);
    e.currentTarget.textContent = on ? '♥ Saved to favourites' : '♡ Save to favourites';
  });
  $('#enquiry-form').addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    ok = requireField($('#enq-name'), v => v.trim().length >= 2) && ok;
    ok = requireField($('#enq-email'), validEmail) && ok;
    ok = requireField($('#enq-msg'), v => v.trim().length >= 10) && ok;
    if(!ok){ toast('Please complete the enquiry form.', true); return; }
    const list = store.get('enquiries', []);
    list.push({id:uid('ENQ'), artwork:w.id, title:w.title, name:$('#enq-name').value.trim(), email:$('#enq-email').value.trim().toLowerCase(), message:$('#enq-msg').value.trim(), at:new Date().toISOString()});
    store.set('enquiries', list);
    e.target.reset();
    toast('Enquiry sent. Our team will reply within one working day.');
  });
  /* Lightbox with zoom */
  const lb = $('#lightbox'), lbImg = $('#lightbox-img'), lbCap = $('#lightbox-cap');
  let zoomW = 900;
  function setZoom(px){ zoomW = Math.min(2200, Math.max(420, px)); lbImg.style.width = zoomW + 'px'; }
  $('#zoom-frame').addEventListener('click', () => {
    lbImg.src = w.img; lbImg.alt = w.title;
    lbCap.textContent = w.title + ' — ' + a.name + ', ' + w.year + ' · ' + w.dim;
    setZoom(Math.min(1000, window.innerWidth * 0.92));
    lb.classList.add('open');
  });
  $('#lb-close').addEventListener('click', () => lb.classList.remove('open'));
  $('#lb-in').addEventListener('click', () => setZoom(zoomW * 1.35));
  $('#lb-out').addEventListener('click', () => setZoom(zoomW / 1.35));
  lbImg.addEventListener('click', () => setZoom(zoomW < 1400 ? zoomW * 1.5 : 900));
  lb.addEventListener('click', e => { if(e.target === lb) lb.classList.remove('open'); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') lb.classList.remove('open'); });
  /* Similar works */
  const similar = ARTWORKS.filter(x => x.id !== w.id && (x.medium === w.medium || x.category === w.category || x.artist === w.artist)).slice(0, 3);
  const simEl = $('#similar-grid');
  if(simEl){ simEl.innerHTML = similar.map(artworkCard).join(''); bindCardButtons(simEl); }
}

/* ---------------- Exhibitions ---------------- */
function initExhibitions(){
  const grid = $('#exhibitions-grid');
  if(!grid) return;
  const tabs = $$('[data-ex-tab]');
  function render(status){
    const list = EXHIBITIONS.filter(e => status === 'All' || e.status === status);
    grid.innerHTML = list.length ? list.map(exhibitionCard).join('') :
      '<div class="empty"><h3>Nothing here right now</h3><p>Please check another tab for our programme.</p></div>';
  }
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('on')); t.classList.add('on'); render(t.dataset.exTab);
  }));
  const preset = params.get('tab');
  const start = tabs.find(t => t.dataset.exTab === preset) || tabs[0];
  tabs.forEach(x => x.classList.remove('on')); start.classList.add('on');
  render(start.dataset.exTab);
  const visitForm = $('#visit-form');
  if(visitForm){
    const date = $('#v-date'); date.min = todayISO();
    visitForm.addEventListener('submit', e => {
      e.preventDefault();
      if(!requireField(date, v => v && v >= todayISO())){ toast('Please choose a visit date from today onwards.', true); return; }
      location.href = 'exhibition.html?id=' + $('#v-exhibition').value + '&date=' + date.value +
        '&slot=' + encodeURIComponent($('#v-slot').value) + '&guests=' + $('#v-guests').value;
    });
  }
}

function initExhibition(){
  const root = $('#exhibition-detail');
  if(!root) return;
  const e = exhibitionById(params.get('id')) || EXHIBITIONS[0];
  document.title = e.title + ' — GalleryNine';
  const bookable = e.status !== 'Past';
  root.innerHTML =
    '<div class="split" style="padding-top:10px"><img class="tall" src="' + e.img + '" alt="' + esc(e.title) + '">' +
    '<div><span class="tag">' + esc(e.status) + ' exhibition</span>' +
    '<h2 style="font-size:2.5rem">' + esc(e.title) + '</h2>' +
    '<p><strong>' + fmtDate(e.start) + ' — ' + fmtDate(e.end) + '</strong><br>' + esc(e.hall) + '<br>Artists: ' + esc(e.artists) + '</p>' +
    '<p>' + esc(e.desc) + '</p>' +
    '<ul class="tick-list"><li>Timed entry — your slot is held for 30 minutes</li><li>Children under 12 enter free with an adult</li><li>Members enter free with their membership card</li><li>Photography without flash is welcome</li></ul>' +
    '</div></div>';
  const formWrap = $('#booking-wrap');
  if(!bookable){
    formWrap.innerHTML = '<div class="empty"><h3>This exhibition has closed</h3><p>The works have returned to the artists and collectors. See what is on now, or browse the collection online.</p><br><a class="btn brass" href="exhibitions.html?tab=Current">Current exhibitions</a> <a class="btn ghost" href="artworks.html">Browse artworks</a></div>';
    return;
  }
  const user = currentUser();
  formWrap.innerHTML =
    '<div class="form-card"><h2 class="serif" style="font-size:1.7rem;margin-bottom:6px">Book your visit</h2>' +
    '<p class="hint" style="margin-bottom:22px">Tickets are ' + money(e.ticket) + ' per guest. Pay at the desk or by bKash when you arrive — booking holds your slot.</p>' +
    '<form id="booking-form" novalidate><div class="grid cols2" style="gap:0 20px">' +
    '<div class="field"><label for="b-date">Visit date</label><input id="b-date" type="date"><p class="err">Choose a date from today onwards, within the exhibition run.</p></div>' +
    '<div class="field"><label for="b-slot">Entry slot</label><select id="b-slot">' + SLOTS.map(s => '<option>' + s + '</option>').join('') + '</select></div>' +
    '<div class="field"><label for="b-guests">Guests</label><select id="b-guests">' + [1,2,3,4,5,6,8,10].map(n => '<option value="' + n + '">' + n + (n === 1 ? ' guest' : ' guests') + '</option>').join('') + '</select></div>' +
    '<div class="field"><label for="b-name">Name for the booking</label><input id="b-name" autocomplete="name"><p class="err">Please tell us whose name the booking is in.</p></div>' +
    '<div class="field"><label for="b-email">Email</label><input id="b-email" type="email" autocomplete="email"><p class="err">Please enter a valid email address.</p></div>' +
    '<div class="field"><label for="b-phone">Mobile</label><input id="b-phone" type="tel" autocomplete="tel" placeholder="+880 1XXX-XXXXXX"><p class="err">Please enter a valid mobile number.</p></div>' +
    '</div>' +
    '<div class="sum-row total"><span>Total to pay at the gallery</span><span id="b-total"></span></div>' +
    '<button class="btn brass block" type="submit" style="margin-top:14px">Confirm booking</button></form>' +
    '<div id="booking-done"></div></div>';
  const dateEl = $('#b-date'), slotEl = $('#b-slot'), guestsEl = $('#b-guests');
  dateEl.min = todayISO() > e.start ? todayISO() : e.start;
  dateEl.max = e.end;
  if(params.get('date')) dateEl.value = params.get('date');
  if(params.get('slot') && SLOTS.includes(params.get('slot'))) slotEl.value = params.get('slot');
  if(params.get('guests')) guestsEl.value = params.get('guests');
  if(user){ $('#b-name').value = user.name; $('#b-email').value = user.email; if(user.phone) $('#b-phone').value = user.phone; }
  function paintTotal(){ $('#b-total').textContent = money(e.ticket * Number(guestsEl.value)); }
  guestsEl.addEventListener('input', paintTotal); paintTotal();
  $('#booking-form').addEventListener('submit', ev => {
    ev.preventDefault();
    let ok = true;
    ok = requireField(dateEl, v => v && v >= todayISO() && v >= e.start && v <= e.end) && ok;
    ok = requireField($('#b-name'), v => v.trim().length >= 2) && ok;
    ok = requireField($('#b-email'), validEmail) && ok;
    ok = requireField($('#b-phone'), validPhone) && ok;
    if(!ok){ toast('Please complete the booking form — check the highlighted fields.', true); return; }
    const booking = {
      id: uid('GN-TKT'), exhibition: e.id, title: e.title, date: dateEl.value, slot: slotEl.value,
      guests: Number(guestsEl.value), total: e.ticket * Number(guestsEl.value),
      name: $('#b-name').value.trim(), email: $('#b-email').value.trim().toLowerCase(),
      phone: $('#b-phone').value.trim(), status: 'Confirmed', at: new Date().toISOString()
    };
    const list = store.get('bookings', []); list.unshift(booking); store.set('bookings', list);
    $('#booking-done').innerHTML =
      '<div class="confirm-box" style="padding:34px 10px 6px"><div class="big-check">✓</div>' +
      '<h3 class="serif" style="font-size:1.5rem">Your visit is booked</h3>' +
      '<p style="color:var(--muted);margin:10px 0">Booking <strong>' + booking.id + '</strong> · ' + esc(e.title) + '<br>' +
      fmtDate(booking.date) + ' at ' + booking.slot + ' · ' + booking.guests + (booking.guests === 1 ? ' guest' : ' guests') + ' · ' + money(booking.total) + ' at the desk</p>' +
      '<p class="hint">Show this booking number at the front desk. It is also saved under Tickets in your dashboard.</p>' +
      '<div class="btn-row" style="justify-content:center"><a class="btn" href="dashboard.html">View my tickets</a><a class="btn ghost" href="artworks.html">Browse artworks</a></div></div>';
    toast('Booking confirmed — see you at GalleryNine.');
    const doneEl = $('#booking-done'); if(doneEl.scrollIntoView) doneEl.scrollIntoView({behavior:'smooth'});
  });
}

/* ---------------- Artists ---------------- */
function initArtists(){
  const grid = $('#artists-grid');
  if(!grid) return;
  const search = $('#a-search'), medium = $('#a-medium'), count = $('#a-count');
  function render(){
    const q = search.value.trim().toLowerCase();
    const list = ARTISTS.filter(a =>
      (!q || (a.name + ' ' + a.base + ' ' + a.medium).toLowerCase().includes(q)) &&
      (medium.value === 'all' || a.medium === medium.value));
    count.textContent = list.length + (list.length === 1 ? ' artist' : ' artists') + ' on the GalleryNine roster';
    grid.innerHTML = list.length ? list.map(artistCard).join('') :
      '<div class="empty"><h3>No artists match</h3><p>Try another name, city or medium.</p></div>';
    bindCardButtons(grid);
  }
  [search, medium].forEach(el => el.addEventListener('input', render));
  render();
}

function initArtist(){
  const root = $('#artist-detail');
  if(!root) return;
  const a = artistById(params.get('id')) || ARTISTS[0];
  document.title = a.name + ' — GalleryNine';
  const works = ARTWORKS.filter(w => w.artist === a.id);
  const following = follows().includes(a.id);
  root.innerHTML =
    '<div class="detail" style="padding-top:6px"><div class="art-frame" style="cursor:default"><img src="' + a.img + '" alt="Portrait of ' + esc(a.name) + '"></div>' +
    '<div><span class="tag">' + esc(a.medium) + '</span><h1>' + esc(a.name) + '</h1>' +
    '<p class="artist-line">' + esc(a.base) + ' · With GalleryNine since ' + a.since + '</p>' +
    '<div class="stats" style="grid-template-columns:repeat(3,1fr);margin:24px 0">' +
    '<div class="stat"><b>' + works.length + '</b><span>Works here</span></div>' +
    '<div class="stat"><b>' + a.shows + '</b><span>Exhibitions</span></div>' +
    '<div class="stat"><b>' + a.followers.toLocaleString('en-IN') + '</b><span>Followers</span></div></div>' +
    '<p style="color:var(--muted)">' + esc(a.bio) + '</p>' +
    '<div class="btn-row"><button class="btn' + (following ? ' brass' : '') + '" id="artist-follow">' + (following ? 'Following ✓' : 'Follow artist') + '</button>' +
    '<a class="btn ghost" href="artworks.html?q=' + encodeURIComponent(a.name) + '">All works by ' + esc(a.name.split(' ')[0]) + '</a>' +
    '<a class="btn ghost" href="contact.html">Commission enquiry</a></div>' +
    '<p class="hint">Follow ' + esc(a.name.split(' ')[0]) + ' and new works will be gathered in your dashboard under Followed Artists.</p>' +
    '</div></div>' +
    '<div class="section-head" style="margin-top:36px"><span class="eyebrow">On view &amp; for sale</span><h2>Works by ' + esc(a.name) + '</h2></div>' +
    (works.length ? '<div class="masonry" id="artist-works">' + works.map(artworkCard).join('') + '</div>'
                  : '<div class="empty"><h3>Works are being hung</h3><p>New pieces by ' + esc(a.name) + ' arrive with the next exhibition.</p></div>');
  $('#artist-follow').addEventListener('click', e => toggleFollow(a.id, e.currentTarget));
  const worksEl = $('#artist-works');
  if(worksEl) bindCardButtons(worksEl);
}

/* ---------------- Cart ---------------- */
function cartTotals(promoCode){
  const lines = cart().map(l => ({...l, work: artworkById(l.id)})).filter(l => l.work);
  const subtotal = lines.reduce((s,l) => s + l.work.price * l.qty, 0);
  const discount = promoCode === 'GALLERY10' ? Math.round(subtotal * 0.10) : 0;
  const delivery = subtotal === 0 ? 0 : (subtotal - discount >= 100000 ? 0 : 1500);
  return {lines, subtotal, discount, delivery, total: subtotal - discount + delivery};
}
function initCart(){
  const root = $('#cart-root');
  if(!root) return;
  let promo = store.get('promo', '');
  function render(){
    const t = cartTotals(promo);
    if(!t.lines.length){
      root.innerHTML = '<div class="empty"><h3>Your cart is empty</h3><p>The walls are full, though. Browse the collection and find the piece that stops you.</p><br><a class="btn brass" href="artworks.html">Browse artworks</a> <a class="btn ghost" href="exhibitions.html">Plan a visit</a></div>';
      return;
    }
    root.innerHTML = '<div class="two-col"><div>' + t.lines.map(l => {
      const a = artistById(l.work.artist);
      return '<div class="line-item"><img src="' + l.work.img + '" alt="' + esc(l.work.title) + '">' +
        '<div><h3><a href="artwork.html?id=' + l.work.id + '" style="color:var(--charcoal)">' + esc(l.work.title) + '</a></h3>' +
        '<p class="meta">' + esc(a.name) + ' · ' + esc(l.work.medium) + ' · ' + esc(l.work.dim) + '</p>' +
        '<p class="price">' + money(l.work.price) + '</p></div><div class="spacer"></div>' +
        '<span class="qty"><button data-dec="' + l.id + '" aria-label="Decrease quantity">−</button><span>' + l.qty + '</span><button data-inc="' + l.id + '" aria-label="Increase quantity">+</button></span>' +
        '<strong style="min-width:104px;text-align:right">' + money(l.work.price * l.qty) + '</strong>' +
        '<button class="fav-btn" data-remove="' + l.id + '" title="Remove from cart">✕</button></div>';
    }).join('') +
    '<p class="hint">Every artwork includes framing, a signed certificate of authenticity and insured delivery inside Dhaka on orders of ৳1,00,000 and above.</p></div>' +
    '<aside class="summary"><h3>Order summary</h3>' +
    '<div class="sum-row"><span>Subtotal</span><span>' + money(t.subtotal) + '</span></div>' +
    (t.discount ? '<div class="sum-row"><span>Promo GALLERY10 (−10%)</span><span>−' + money(t.discount) + '</span></div>' : '') +
    '<div class="sum-row"><span>Insured delivery</span><span>' + (t.delivery ? money(t.delivery) : 'Free') + '</span></div>' +
    '<div class="promo"><input id="promo-input" placeholder="Promo code" value="' + esc(promo) + '"><button class="btn ghost" id="promo-apply">Apply</button></div>' +
    '<p class="hint">Collectors\' letter readers: try <strong>GALLERY10</strong> for 10% off.</p>' +
    '<div class="sum-row total"><span>Total</span><span>' + money(t.total) + '</span></div>' +
    '<a class="btn brass block" href="checkout.html" style="margin-top:16px">Proceed to checkout</a>' +
    '<a class="btn ghost block" href="artworks.html" style="margin-top:10px">Continue browsing</a></aside></div>';
    $$('[data-inc]', root).forEach(b => b.addEventListener('click', () => {
      const c = cart(); c.find(l => l.id === b.dataset.inc).qty += 1; setCart(c); render();
    }));
    $$('[data-dec]', root).forEach(b => b.addEventListener('click', () => {
      let c = cart(); const line = c.find(l => l.id === b.dataset.dec);
      line.qty -= 1; if(line.qty < 1) c = c.filter(l => l.id !== line.id);
      setCart(c); render();
    }));
    $$('[data-remove]', root).forEach(b => b.addEventListener('click', () => {
      setCart(cart().filter(l => l.id !== b.dataset.remove));
      toast('Removed from your cart.'); render();
    }));
    $('#promo-apply').addEventListener('click', () => {
      const code = $('#promo-input').value.trim().toUpperCase();
      if(code === 'GALLERY10'){ promo = code; store.set('promo', promo); toast('Promo applied — 10% off your order.'); }
      else { promo = ''; store.set('promo', ''); toast('That code is not recognised. Check the spelling and try again.', true); }
      render();
    });
  }
  render();
}

/* ---------------- Checkout ---------------- */
function initCheckout(){
  const root = $('#checkout-root');
  if(!root) return;
  const plan = TIERS.find(t => t.id === params.get('plan'));
  const orderId = params.get('order');
  if(orderId){
    const order = store.get('orders', []).find(o => o.id === orderId);
    if(order){
      root.innerHTML = '<div class="form-card confirm-box"><div class="big-check">✓</div>' +
        '<h2 class="serif" style="font-size:2rem">Thank you — order confirmed</h2>' +
        '<p style="color:var(--muted);margin:14px auto;max-width:560px">Order <strong>' + order.id + '</strong> for ' + money(order.total) +
        ' is being prepared by our registrar. A confirmation has been noted for <strong>' + esc(order.email) + '</strong>; ' +
        'framing and insured delivery inside Dhaka usually take 3–5 working days.</p>' +
        '<table class="data" style="text-align:left;max-width:560px;margin:0 auto"><tr><th>Item</th><th>Qty</th><th>Amount</th></tr>' +
        order.items.map(i => '<tr><td>' + esc(i.title) + '</td><td>' + i.qty + '</td><td>' + money(i.price * i.qty) + '</td></tr>').join('') +
        '<tr><td colspan="2"><strong>Total (' + esc(order.payment) + ')</strong></td><td><strong>' + money(order.total) + '</strong></td></tr></table>' +
        '<div class="btn-row" style="justify-content:center;margin-top:28px"><a class="btn brass" href="dashboard.html">View in my dashboard</a>' +
        '<a class="btn ghost" href="artworks.html">Keep browsing</a></div></div>';
      return;
    }
  }
  const t = plan
    ? {lines:[{work:{title:'GalleryNine ' + plan.name + ' membership — one year', price:plan.price, img:'images/gallery-corridor.jpg'}, qty:1}], subtotal:plan.price, discount:0, delivery:0, total:plan.price}
    : cartTotals(store.get('promo', ''));
  if(!t.lines.length){
    root.innerHTML = '<div class="empty"><h3>Nothing to check out yet</h3><p>Add an artwork to your cart, or choose a membership, and this page will complete your order.</p><br><a class="btn brass" href="artworks.html">Browse artworks</a> <a class="btn ghost" href="membership.html">Membership</a></div>';
    return;
  }
  const user = currentUser();
  root.innerHTML = '<div class="two-col"><div class="form-card"><h2 class="serif" style="font-size:1.6rem;margin-bottom:20px">Delivery &amp; payment</h2>' +
    '<form id="checkout-form" novalidate><div class="grid cols2" style="gap:0 20px">' +
    '<div class="field"><label for="c-name">Full name</label><input id="c-name" autocomplete="name"><p class="err">Please enter your full name.</p></div>' +
    '<div class="field"><label for="c-email">Email</label><input id="c-email" type="email" autocomplete="email"><p class="err">Please enter a valid email address.</p></div>' +
    '<div class="field"><label for="c-phone">Mobile</label><input id="c-phone" type="tel" autocomplete="tel" placeholder="+880 1XXX-XXXXXX"><p class="err">Please enter a valid mobile number.</p></div>' +
    '<div class="field"><label for="c-city">City</label><input id="c-city" autocomplete="address-level2" placeholder="Dhaka"><p class="err">Please enter your city.</p></div>' +
    '</div><div class="field"><label for="c-address">Delivery address</label><textarea id="c-address" rows="2" placeholder="House, road, area"></textarea><p class="err">Please enter a delivery address.</p></div>' +
    '<label>Payment method</label><div class="radio-cards">' +
    '<label class="radio-card"><input type="radio" name="pay" value="Card" checked><span><b>Debit / credit card</b><span>Visa, Mastercard and Amex accepted at confirmation.</span></span></label>' +
    '<label class="radio-card"><input type="radio" name="pay" value="bKash"><span><b>bKash</b><span>We will send a payment request to your mobile number.</span></span></label>' +
    '<label class="radio-card"><input type="radio" name="pay" value="Bank transfer"><span><b>Bank transfer</b><span>Registrar shares account details by email; artwork is held for 48 hours.</span></span></label>' +
    '<label class="radio-card"><input type="radio" name="pay" value="Pay at gallery"><span><b>Pay at the gallery</b><span>Collect in person from Gulshan-1 and pay at the desk.</span></span></label></div>' +
    '<div id="card-fields"><div class="field"><label for="c-card">Card number</label><input id="c-card" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456"><p class="err">Enter the 16-digit card number.</p></div>' +
    '<div class="grid cols2" style="gap:0 20px"><div class="field"><label for="c-expiry">Expiry (MM/YY)</label><input id="c-expiry" placeholder="08/28"><p class="err">Use MM/YY, in the future.</p></div>' +
    '<div class="field"><label for="c-cvc">CVC</label><input id="c-cvc" inputmode="numeric" placeholder="123"><p class="err">Enter the 3-digit code.</p></div></div>' +
    '<p class="hint">Card details are checked in your browser only and never stored or sent anywhere by this page.</p></div>' +
    '<button class="btn brass block" type="submit" style="margin-top:18px">Place order — ' + money(t.total) + '</button></form></div>' +
    '<aside class="summary"><h3>Your order</h3>' + t.lines.map(l =>
      '<div class="line-item" style="padding:10px"><img src="' + l.work.img + '" alt="" style="width:64px;height:64px">' +
      '<div><strong style="font-size:.95rem">' + esc(l.work.title) + '</strong><p class="meta">Qty ' + l.qty + ' · ' + money(l.work.price * l.qty) + '</p></div></div>').join('') +
    '<div class="sum-row"><span>Subtotal</span><span>' + money(t.subtotal) + '</span></div>' +
    (t.discount ? '<div class="sum-row"><span>Promo GALLERY10</span><span>−' + money(t.discount) + '</span></div>' : '') +
    '<div class="sum-row"><span>Insured delivery</span><span>' + (t.delivery ? money(t.delivery) : 'Free') + '</span></div>' +
    '<div class="sum-row total"><span>Total</span><span>' + money(t.total) + '</span></div></aside></div>';
  if(user){
    $('#c-name').value = user.name; $('#c-email').value = user.email;
    if(user.phone) $('#c-phone').value = user.phone;
    if(user.address) $('#c-address').value = user.address;
    if(user.city) $('#c-city').value = user.city;
  }
  const cardFields = $('#card-fields');
  $$('input[name="pay"]').forEach(r => r.addEventListener('change', () => {
    cardFields.style.display = $('input[name="pay"]:checked').value === 'Card' ? 'block' : 'none';
  }));
  $('#c-card').addEventListener('input', e => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
    e.target.value = digits.replace(/(.{4})/g, '$1 ').trim();
  });
  $('#checkout-form').addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    ok = requireField($('#c-name'), v => v.trim().length >= 2) && ok;
    ok = requireField($('#c-email'), validEmail) && ok;
    ok = requireField($('#c-phone'), validPhone) && ok;
    ok = requireField($('#c-city'), v => v.trim().length >= 2) && ok;
    ok = requireField($('#c-address'), v => v.trim().length >= 8) && ok;
    const payment = $('input[name="pay"]:checked').value;
    if(payment === 'Card'){
      ok = requireField($('#c-card'), v => v.replace(/\D/g, '').length === 16) && ok;
      ok = requireField($('#c-expiry'), v => {
        const m = v.trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
        if(!m) return false;
        const exp = new Date(2000 + Number(m[2]), Number(m[1]), 0);
        return exp >= new Date();
      }) && ok;
      ok = requireField($('#c-cvc'), v => /^\d{3,4}$/.test(v.trim())) && ok;
    }
    if(!ok){ toast('Please complete the highlighted fields.', true); return; }
    const order = {
      id: uid('GN-ORD'), email: $('#c-email').value.trim().toLowerCase(), name: $('#c-name').value.trim(),
      phone: $('#c-phone').value.trim(), city: $('#c-city').value.trim(), address: $('#c-address').value.trim(),
      payment: payment === 'Card' ? 'Card •••• ' + $('#c-card').value.replace(/\D/g, '').slice(-4) : payment,
      items: t.lines.map(l => ({title:l.work.title, qty:l.qty, price:l.work.price})),
      subtotal: t.subtotal, discount: t.discount, delivery: t.delivery, total: t.total,
      kind: plan ? 'Membership' : 'Artwork', status: 'Confirmed', at: new Date().toISOString()
    };
    const orders = store.get('orders', []); orders.unshift(order); store.set('orders', orders);
    if(plan && user){ user.membership = plan.name; user.membershipSince = todayISO(); saveUser(user); }
    if(!plan){ setCart([]); store.set('promo', ''); }
    location.href = 'checkout.html?order=' + order.id;
  });
}

/* ---------------- Auth pages ---------------- */
function initSignup(){
  const form = $('#signup-form');
  if(!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    let ok = true;
    ok = requireField($('#s-name'), v => v.trim().length >= 2) && ok;
    ok = requireField($('#s-email'), validEmail) && ok;
    ok = requireField($('#s-phone'), v => !v.trim() || validPhone(v)) && ok;
    ok = requireField($('#s-password'), v => v.length >= 8) && ok;
    ok = requireField($('#s-confirm'), v => v === $('#s-password').value && v.length >= 8) && ok;
    const terms = $('#s-terms');
    if(!terms.checked){ toast('Please accept the gallery terms to create your account.', true); ok = false; }
    if(!ok){ toast('Please complete the highlighted fields.', true); return; }
    const email = $('#s-email').value.trim().toLowerCase();
    if(users().some(u => u.email === email)){
      toast('An account with this email already exists. Please sign in instead.', true); return;
    }
    const salt = makeSalt();
    const user = {
      name: $('#s-name').value.trim(), email, phone: $('#s-phone').value.trim(),
      city:'', address:'', membership:'', salt,
      hash: await hashPassword($('#s-password').value, salt),
      createdAt: new Date().toISOString()
    };
    saveUser(user);
    store.set('session', email);
    toast('Welcome to GalleryNine, ' + user.name.split(' ')[0] + '. Your account is ready.');
    setTimeout(() => location.href = 'dashboard.html', 700);
  });
}
function initLogin(){
  const form = $('#login-form');
  if(!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    let ok = true;
    ok = requireField($('#l-email'), validEmail) && ok;
    ok = requireField($('#l-password'), v => v.length >= 1) && ok;
    if(!ok) return;
    const email = $('#l-email').value.trim().toLowerCase();
    const user = users().find(u => u.email === email);
    if(!user){ toast('No account found for this email. Create one in a minute — it is free.', true); return; }
    const hash = await hashPassword($('#l-password').value, user.salt);
    if(hash !== user.hash){ toast('That password does not match our records. Try again, or reset it below.', true); return; }
    store.set('session', email);
    toast('Welcome back, ' + user.name.split(' ')[0] + '.');
    const next = params.get('next');
    setTimeout(() => location.href = next && /^[a-z-]+\.html$/.test(next) ? next : 'dashboard.html', 700);
  });
}
function initForgot(){
  const form = $('#forgot-form');
  if(!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    let ok = true;
    ok = requireField($('#f-email'), validEmail) && ok;
    ok = requireField($('#f-password'), v => v.length >= 8) && ok;
    ok = requireField($('#f-confirm'), v => v === $('#f-password').value && v.length >= 8) && ok;
    if(!ok){ toast('Please complete the highlighted fields.', true); return; }
    const email = $('#f-email').value.trim().toLowerCase();
    const user = users().find(u => u.email === email);
    if(!user){ toast('No account found for this email. Check the spelling, or create an account.', true); return; }
    user.salt = makeSalt();
    user.hash = await hashPassword($('#f-password').value, user.salt);
    saveUser(user);
    store.set('session', email);
    toast('Password updated. You are signed in — welcome back.');
    setTimeout(() => location.href = 'dashboard.html', 800);
  });
}

/* ---------------- Dashboard ---------------- */
function initDashboard(){
  const root = $('#dashboard-root');
  if(!root) return;
  const user = currentUser();
  if(!user){
    root.innerHTML = '<div class="empty"><h3>Sign in to your gallery</h3><p>Your orders, tickets, favourites and followed artists live here once you sign in.</p><br>' +
      '<a class="btn brass" href="login.html?next=dashboard.html">Sign in</a> <a class="btn ghost" href="signup.html">Create a free account</a></div>';
    return;
  }
  const orders = store.get('orders', []).filter(o => o.email === user.email);
  const bookings = store.get('bookings', []).filter(b => b.email === user.email);
  const favWorks = favs().map(artworkById).filter(Boolean);
  const followed = follows().map(artistById).filter(Boolean);
  const initials = user.name.split(/\s+/).map(s => s[0]).slice(0, 2).join('').toUpperCase();
  root.innerHTML = '<div class="dash-grid">' +
    '<aside class="dash-side"><div class="avatar">' + esc(initials) + '</div>' +
    '<h2 class="serif" style="font-size:1.45rem">' + esc(user.name) + '</h2>' +
    '<p class="hint">' + esc(user.email) + '</p>' +
    '<p style="margin-top:10px">' + (user.membership
      ? '<span class="pill ok">' + esc(user.membership) + ' member</span>'
      : '<span class="pill">Gallery visitor</span> <a href="membership.html">Become a member</a>') + '</p>' +
    '<nav class="dash-nav">' +
    [['profile','Profile'],['orders','Orders (' + orders.length + ')'],['tickets','Tickets (' + bookings.length + ')'],
     ['favourites','Favourites (' + favWorks.length + ')'],['artists','Followed artists (' + followed.length + ')']]
     .map((n,i) => '<button data-dash-tab="' + n[0] + '"' + (i === 0 ? ' class="on"' : '') + '>' + n[1] + '</button>').join('') +
    '<button id="dash-export">Export my records (CSV)</button>' +
    '<button id="dash-logout">Sign out</button></nav></aside>' +
    '<div id="dash-panels"></div></div>';
  const panels = $('#dash-panels');
  function panel(name){
    if(name === 'profile'){
      panels.innerHTML = '<section class="panel"><h2>Your profile</h2>' +
        '<form id="profile-form" novalidate><div class="grid cols2" style="gap:0 20px">' +
        '<div class="field"><label for="p-name">Full name</label><input id="p-name" value="' + esc(user.name) + '"><p class="err">Please enter your name.</p></div>' +
        '<div class="field"><label for="p-phone">Mobile</label><input id="p-phone" value="' + esc(user.phone || '') + '" placeholder="+880 1XXX-XXXXXX"><p class="err">Enter a valid mobile number.</p></div>' +
        '<div class="field"><label for="p-city">City</label><input id="p-city" value="' + esc(user.city || '') + '"></div>' +
        '<div class="field"><label>Email</label><input value="' + esc(user.email) + '" disabled><p class="hint">Email is your sign-in name and cannot be changed here.</p></div>' +
        '</div><div class="field"><label for="p-address">Delivery address</label><textarea id="p-address" rows="2">' + esc(user.address || '') + '</textarea></div>' +
        '<button class="btn brass" type="submit">Save profile</button></form></section>' +
        '<section class="panel"><h2>At a glance</h2><div class="stats" style="grid-template-columns:repeat(4,1fr)">' +
        '<div class="stat"><b>' + orders.length + '</b><span>Orders</span></div>' +
        '<div class="stat"><b>' + bookings.length + '</b><span>Visit bookings</span></div>' +
        '<div class="stat"><b>' + favWorks.length + '</b><span>Favourite works</span></div>' +
        '<div class="stat"><b>' + followed.length + '</b><span>Artists followed</span></div></div>' +
        '<div class="btn-row"><a class="btn ghost" href="artworks.html">Browse artworks</a><a class="btn ghost" href="exhibitions.html">Book a visit</a><a class="btn ghost" href="membership.html">Membership</a></div></section>';
      $('#profile-form').addEventListener('submit', e => {
        e.preventDefault();
        let ok = true;
        ok = requireField($('#p-name'), v => v.trim().length >= 2) && ok;
        ok = requireField($('#p-phone'), v => !v.trim() || validPhone(v)) && ok;
        if(!ok){ toast('Please check the highlighted fields.', true); return; }
        user.name = $('#p-name').value.trim(); user.phone = $('#p-phone').value.trim();
        user.city = $('#p-city').value.trim(); user.address = $('#p-address').value.trim();
        saveUser(user);
        toast('Profile saved.');
        initDashboard();
      });
    }
    if(name === 'orders'){
      panels.innerHTML = '<section class="panel"><h2>Your orders</h2>' + (orders.length
        ? '<table class="data"><tr><th>Order</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th></tr>' +
          orders.map(o => '<tr><td><strong>' + o.id + '</strong><br><span class="hint">' + new Date(o.at).toLocaleDateString('en-GB') + '</span></td>' +
            '<td>' + o.items.map(i => esc(i.title) + ' × ' + i.qty).join('<br>') + '</td><td>' + money(o.total) + '</td>' +
            '<td>' + esc(o.payment) + '</td><td><span class="pill ok">' + esc(o.status) + '</span></td></tr>').join('') + '</table>'
        : '<p style="color:var(--muted)">No orders yet. When you buy an artwork or a membership, it will be recorded here.</p><br><a class="btn brass" href="artworks.html">Browse artworks</a>') + '</section>';
    }
    if(name === 'tickets'){
      panels.innerHTML = '<section class="panel"><h2>Your visit tickets</h2>' + (bookings.length
        ? '<table class="data"><tr><th>Booking</th><th>Exhibition</th><th>When</th><th>Guests</th><th>Pay at desk</th><th></th></tr>' +
          bookings.map(b => '<tr><td><strong>' + b.id + '</strong></td><td>' + esc(b.title) + '</td>' +
            '<td>' + fmtDate(b.date) + '<br>' + esc(b.slot) + '</td><td>' + b.guests + '</td><td>' + money(b.total) + '</td>' +
            '<td><button class="btn small ghost" data-cancel-booking="' + b.id + '">Cancel</button></td></tr>').join('') + '</table>' +
          '<p class="hint" style="margin-top:12px">Show your booking number at the front desk. Cancelling frees the slot for another visitor.</p>'
        : '<p style="color:var(--muted)">No visit bookings yet.</p><br><a class="btn brass" href="exhibitions.html">See exhibitions</a>') + '</section>';
      $$('[data-cancel-booking]', panels).forEach(btn => btn.addEventListener('click', () => {
        store.set('bookings', store.get('bookings', []).filter(b => b.id !== btn.dataset.cancelBooking));
        toast('Booking cancelled. We hope to see you another day.');
        initDashboard();
      }));
    }
    if(name === 'favourites'){
      panels.innerHTML = '<section class="panel"><h2>Favourite works</h2>' + (favWorks.length
        ? '<div class="grid cols3">' + favWorks.map(artworkCard).join('') + '</div>'
        : '<p style="color:var(--muted)">Tap the heart on any artwork and it will be kept here for you.</p><br><a class="btn brass" href="artworks.html">Find a favourite</a>') + '</section>';
      bindCardButtons(panels);
    }
    if(name === 'artists'){
      panels.innerHTML = '<section class="panel"><h2>Artists you follow</h2>' + (followed.length
        ? '<div class="grid cols3">' + followed.map(artistCard).join('') + '</div>'
        : '<p style="color:var(--muted)">Follow an artist and their newest works will be gathered here.</p><br><a class="btn brass" href="artists.html">Meet the artists</a>') + '</section>';
      bindCardButtons(panels);
    }
  }
  $$('[data-dash-tab]').forEach(btn => btn.addEventListener('click', () => {
    $$('[data-dash-tab]').forEach(b => b.classList.remove('on'));
    btn.classList.add('on'); panel(btn.dataset.dashTab);
  }));
  $('#dash-logout').addEventListener('click', () => {
    store.set('session', null);
    toast('Signed out. The gallery will be here when you return.');
    setTimeout(() => location.href = 'index.html', 700);
  });
  $('#dash-export').addEventListener('click', () => {
    const rows = [['Type','Reference','Detail','Date','Amount (BDT)','Status']];
    orders.forEach(o => rows.push(['Order', o.id, o.items.map(i => i.title + ' x' + i.qty).join('; '), o.at.slice(0,10), o.total, o.status]));
    bookings.forEach(b => rows.push(['Ticket booking', b.id, b.title + ' ' + b.slot + ' x' + b.guests, b.date, b.total, b.status]));
    favWorks.forEach(w => rows.push(['Favourite', w.id, w.title, '', w.price, w.status]));
    const csv = rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], {type:'text/csv'}));
    a.download = 'gallerynine-my-records.csv';
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Your records have been downloaded as a CSV file.');
  });
  panel('profile');
}

/* ---------------- Membership / contact / faq ---------------- */
function initMembership(){
  const grid = $('#tiers-grid');
  if(!grid) return;
  const user = currentUser();
  grid.innerHTML = TIERS.map(t =>
    '<article class="tier' + (t.featured ? ' featured' : '') + '">' +
    (t.featured ? '<span class="tag" style="align-self:flex-start">Most chosen</span>' : '<span class="tag" style="align-self:flex-start">' + esc(t.tagline) + '</span>') +
    '<h3 class="serif" style="font-size:1.6rem;margin-top:12px">' + esc(t.name) + '</h3>' +
    '<p class="amount">' + money(t.price) + '</p><p class="hint">per year</p>' +
    '<ul>' + t.perks.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>' +
    (user && user.membership === t.name
      ? '<button class="btn ghost block" disabled>Your current membership</button>'
      : '<a class="btn ' + (t.featured ? 'brass' : '') + ' block" href="checkout.html?plan=' + t.id + '">Join as ' + esc(t.name) + '</a>') +
    '</article>').join('');
}
function initContact(){
  const form = $('#contact-form');
  if(!form) return;
  const user = currentUser();
  if(user){ $('#ct-name').value = user.name; $('#ct-email').value = user.email; }
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    ok = requireField($('#ct-name'), v => v.trim().length >= 2) && ok;
    ok = requireField($('#ct-email'), validEmail) && ok;
    ok = requireField($('#ct-subject'), v => v.trim().length >= 3) && ok;
    ok = requireField($('#ct-message'), v => v.trim().length >= 10) && ok;
    if(!ok){ toast('Please complete the highlighted fields.', true); return; }
    const list = store.get('messages', []);
    list.push({id:uid('MSG'), name:$('#ct-name').value.trim(), email:$('#ct-email').value.trim().toLowerCase(),
      subject:$('#ct-subject').value.trim(), message:$('#ct-message').value.trim(), at:new Date().toISOString()});
    store.set('messages', list);
    form.reset();
    toast('Message sent. We reply within one working day, Saturday to Thursday.');
  });
}
function initFaq(){
  $$('.faq-item').forEach(item => {
    $('.faq-q', item).addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      $$('.faq-item').forEach(i => { i.classList.remove('open'); $('.faq-q', i).querySelector('span:last-child').textContent = '+'; });
      if(!wasOpen){ item.classList.add('open'); $('.faq-q', item).querySelector('span:last-child').textContent = '−'; }
    });
  });
}

/* ---------------- Boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  if(window.__gnBooted) return;
  window.__gnBooted = true;
  initChrome();
  initHome(); initArtworks(); initArtwork();
  initExhibitions(); initExhibition();
  initArtists(); initArtist();
  initCart(); initCheckout();
  initSignup(); initLogin(); initForgot();
  initDashboard(); initMembership(); initContact(); initFaq();
});
