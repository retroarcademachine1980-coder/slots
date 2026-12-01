// Spin Raiders front page, built to Jamie's approved front-page design (December 2026):
// hero with "Build your day" board and three quick adds, search, category icons, intro,
// this month's highlights, destinations, offers calculator, what do you fancy doing,
// build your day out ticket, before you choose a stop, arcade stops, practical bits, promos, more ways.
import React, { useEffect, useMemo, useState } from 'react';
import type { FC } from 'react';
import clsx from 'clsx';
import styles from './home-landing.module.css';
import type { HomeLandingProps } from './home-landing.props';

const IMG = (id: string, w: number, h: number) =>
  `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_85,enc_auto/${id.split('~')[0]}.jpg`;
const FIT = (id: string, w: number, h: number) =>
  `https://static.wixstatic.com/media/${id}/v1/fit/w_${w},h_${h},q_90,enc_auto/${id.split('~')[0]}.jpg`;

const M = {
  heroLeft: '3a517e_5c2564e6b4d64067bbec42bbab7dcc65~mv2.jpg',
  heroLights: '3a517e_4ad2687feb43427caf7dd400899669cc~mv2.jpg',
  cardLights: '3a517e_1bedf8b218e242a8999ee73d7bb8827a~mv2.jpg',
  cardFish: '3a517e_a767407bd5524f199acdc3b99eafce62~mv2.jpg',
  cardStay: '3a517e_36bdba9f731544faa366978af04c5287~mv2.jpg',
  bSeaside: '3a517e_85619a55a5db4cdb89a526efd34f3ea9~mv2.jpg',
  bZoos: '3a517e_56de4b5188e1420891982fe0e16bedda~mv2.jpg',
  bFishing: '3a517e_33b930d4c5e9480383a0261d2a0f5469~mv2.jpg',
  bTheme: '3a517e_be9dafe8ee1d4e3392ff29758590a5e6~mv2.jpg',
  bFood: '3a517e_18fe9227e8db4309ac3714b9a5637e47~mv2.jpg',
  bHoliday: '3a517e_f3be7416c8074569a1b0b87c97436757~mv2.jpg',
  ticketLights: '3a517e_a72b6f6e75984981bb03c74817c39b00~mv2.jpg',
  pBucket: '3a517e_d46795a53bb84daf9ac8e1833ecb09f9~mv2.jpg',
  pCoaster: '3a517e_20876076aab0435c809f26a92e708890~mv2.jpg',
  pDeck: '3a517e_054591b9c97649608afdc8bf0e449cd4~mv2.jpg',
  masala: '3a517e_809ead30953140cc948d147392fd0498~mv2.jpg',
  circus: '3a517e_d668362d87f04319a8765390e4ded49b~mv2.jpg',
  imperial: '3a517e_7586bf9946f24ea68c33cd71c784dada~mv2.jpg',
  pizza: '3a517e_7312bc3bee4e42b5a836af20596b3f2b~mv2.jpg',
  retro: '3a517e_98f35c1aba72494b8741c7456780983d~mv2.webp',
  skeg: '3a517e_860087263c4a40a0b4ad77cacfef2339~mv2.jpg',
  sport: '3a517e_0ee13679028448f19669a22fdf9cc082~mv2.jpg',
  gy: '3a517e_7aec5b44fb894b3085e44aab6c7927b5~mv2.jpg',
  york: '3a517e_52e848542e574b3aa3a03418dd17ad6e~mv2.jpg',
  scar: '3a517e_a0f2883ca5cb45f08abc6090bb3847ba~mv2.jpg',
  cine: '3a517e_b5bff630b8ac4e5d8e226cc740e772d9~mv2.jpg',
  gs1: '3a517e_407ff834b8884746ada80d0674cd53dc~mv2.jpg',
  gs2: '3a517e_c7fb6003ff1b4379a4beeb89026d7361~mv2.webp',
  cc: '3a517e_b8302628a14b4aa8aeb3a6b126c6b387~mv2.webp',
};

const ICONS: Array<[string, string, string]> = [
  ['Attractions', '/attractions', '3a517e_656602c065184755876f2d59164bffd3~mv2.png'],
  ['Seaside', '/seaside', '3a517e_2a9d7d0910744bd3967372341bdeeddc~mv2.png'],
  ['Places to stay', '/places-to-stay', '3a517e_cefcf263cde84efd82e734a2524aa216~mv2.png'],
  ['Food & drink', '/where-to-eat', '3a517e_da879da84c7e49e19d36d01b284e3db5~mv2.png'],
  ['Arcades', '/arcade', '3a517e_52e74eea1aca4bdfba687daca57c3ace~mv2.png'],
  ['Hidden gems', '/hidden-gems', '3a517e_aef4f08148bc43178b8e3daec3b4e870~mv2.png'],
  ['Plan a trip', '/plan-a-trip', '3a517e_02f30be442be4db7966280daca028da3~mv2.png'],
  ['Fruit machines', '/classic-fruit-machines', '3a517e_e9a2cc320b1b4a8ab6077d177ac9e3f2~mv2.png'],
];

type Stop = { key: string; title: string; town: string; link: string };

const TOWNS: Record<string, { slug: string; label: string; img: string; caption: string; stops: Array<{ title: string; text: string; link: string }> }> = {
  Blackpool: {
    slug: 'blackpool', label: 'Blackpool', img: M.ticketLights, caption: 'An evening at the lights',
    stops: [
      { title: 'Get fish & chips', text: 'Eat on the prom before the evening walk.', link: '/where-to-eat' },
      { title: 'See the lights', text: 'Check display dates when picking your evening.', link: '/destination/blackpool' },
      { title: 'Stay overnight', text: 'Explore the Imperial Hotel guide for rooms and parking.', link: '/hotel/the-imperial-hotel-blackpool-blackpool' },
    ],
  },
  Southport: {
    slug: 'southport', label: 'Southport', img: M.sport, caption: 'An afternoon by the pier',
    stops: [
      { title: 'Walk Marine Lake', text: 'Loop the lake and King’s Gardens first.', link: '/destination/southport' },
      { title: 'Lunch on Lord Street', text: 'Find somewhere to eat on the boulevard.', link: '/where-to-eat' },
      { title: 'Walk the pier', text: 'Finish with the sea air and an arcade stop.', link: '/piers' },
    ],
  },
  Grimsby: {
    slug: 'grimsby', label: 'Grimsby', img: M.masala, caption: 'A Grimsby food stop',
    stops: [
      { title: 'Masala n Malt', text: 'Curries and freshly cooked Peshwari naan.', link: '/food-and-drink/masala-malt-grimsby' },
      { title: 'Pizza Parlour', text: 'Pick up tea on the way home.', link: '/food-and-drink/pizza-parlour-grimsby' },
      { title: 'Cleethorpes seafront', text: 'Walk it off along the prom next door.', link: '/destination/cleethorpes' },
    ],
  },
};
const WHERE = ['Blackpool', 'Southport', 'Grimsby', 'Skegness', 'Great Yarmouth', 'Scarborough', 'York'];
const slugOf = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const STORE = 'sr-home-day-v1';
function readStore(): { stops: Stop[] } { try { const v = window.localStorage.getItem(STORE); return v ? JSON.parse(v) : { stops: [] }; } catch { return { stops: [] }; } }
function writeStore(v: unknown) { try { window.localStorage.setItem(STORE, JSON.stringify(v)); } catch { /* storage unavailable */ } }

const Script: FC<{ children: React.ReactNode }> = ({ children }) => <span className={styles.script}>{children}</span>;

const HomeLanding: FC<HomeLandingProps> = ({ id, className, direction }) => {
  const [where, setWhere] = useState('Blackpool');
  const [length, setLength] = useState('All day');
  const [hotel, setHotel] = useState(false);
  const [tab, setTab] = useState('Blackpool');
  const [stops, setStops] = useState<Stop[]>([]);
  const [q, setQ] = useState('');
  const [sep, setSep] = useState('');
  const [off, setOff] = useState('');
  const [extra, setExtra] = useState('0');
  const [verdict, setVerdict] = useState('');

  useEffect(() => { setStops(readStore().stops || []); }, []);
  const save = (next: Stop[]) => { setStops(next); writeStore({ stops: next }); };
  const has = (key: string) => stops.some((s) => s.key === key);
  const add = (s: Stop) => { if (!has(s.key)) save([...stops, s]); };
  const remove = (key: string) => save(stops.filter((s) => s.key !== key));
  const tabStops = useMemo(() => stops.filter((s) => s.town === tab), [stops, tab]);

  const scrollTo = (elId: string) => { try { document.getElementById(elId)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch { /* no-op */ } };

  const buildDay = (e: React.FormEvent) => {
    e.preventDefault();
    if (TOWNS[where]) {
      setTab(where);
      if (hotel) add(where === 'Blackpool' ? { key: 'Blackpool-stay-overnight', title: 'Stay overnight', town: 'Blackpool', link: '/hotel/the-imperial-hotel-blackpool-blackpool' } : { key: `${where}-place-to-stay`, title: 'Find a place to stay', town: where, link: '/places-to-stay' });
      scrollTo('build-your-day-out');
    } else {
      window.location.href = `/destination/${slugOf(where)}`;
    }
  };
  const AddBtn: FC<{ stop: Stop; label?: string; small?: boolean }> = ({ stop, label = 'Add to my day', small }) => (
    <button type="button" className={clsx(styles.addBtn, small && styles.addSmall, has(stop.key) && styles.added)} onClick={() => (has(stop.key) ? remove(stop.key) : add(stop))} aria-pressed={has(stop.key)}>
      {has(stop.key) ? '✓ Added' : `+ ${label}`}
    </button>
  );

  const compare = (e: React.FormEvent) => {
    e.preventDefault();
    const a = parseFloat(sep); const b = parseFloat(off); const x = parseFloat(extra) || 0;
    if (!(a > 0) || !(b > 0)) { setVerdict('Enter both group totals to compare.'); return; }
    const diff = a - (b + x);
    setVerdict(diff > 0 ? `The offer saves your group £${diff.toFixed(2)}.` : diff < 0 ? `Booking separately is £${Math.abs(diff).toFixed(2)} cheaper.` : 'Both options cost the same.');
  };

  const highlights = [
    { key: 'imperial', label: 'Stay of the month', title: 'The Imperial Hotel', town: 'Blackpool', img: M.imperial, link: '/hotel/the-imperial-hotel-blackpool-blackpool', alt: 'The Imperial Hotel on Blackpool North Promenade from the air',
      text: 'If you want the evening on the prom as well as the daytime attractions, look at a North Promenade base. The Imperial Hotel guide lets you compare family rooms, sea views, parking and package inclusions. Check which details apply to the room you would actually book.' },
    { key: 'masala', label: 'Indian restaurant of the month', title: 'Masala n Malt', town: 'Grimsby', img: M.masala, link: '/food-and-drink/masala-malt-grimsby', alt: 'Masala n Malt Indian restaurant in Grimsby',
      text: 'Make the meal the main event in Grimsby. The Masala n Malt guide takes you inside the Abbeygate restaurant for curries and freshly cooked Peshwari naan, with photographs from the visit. The restaurant provided a complimentary drink. You can read the account behind its 4.9 out of 5 Raider Score.' },
    { key: 'pizza', label: 'Takeaway of the month', title: 'Pizza Parlour', town: 'Grimsby', img: M.pizza, link: '/food-and-drink/pizza-parlour-grimsby', alt: 'Pizza Parlour takeaway on Carr Lane, Grimsby',
      text: 'Sometimes the right end to a day out is picking up tea on the way home. The Pizza Parlour guide describes a kebab calzone with a cream base, red onion and mushrooms, plus spiced chips and coleslaw. It gives you a specific order to judge against your own appetite.' },
    { key: 'retro', label: 'Arcade of the month', title: 'Retro Slots', town: 'Blackpool', img: M.retro, link: '/venue/retro-slots-blackpool', alt: 'Retro Slots retro arcade near Central Pier, Blackpool',
      text: 'Retro Slots near Central Pier is a stop for anyone interested in classic fruit machines and seaside arcade history. If your group includes children, check the venue guide before choosing where to go inside. The family floor and the separate adult gaming area have different age rules.' },
  ];

  const fancy = [
    { img: M.bSeaside, title: 'Seaside towns, beaches & piers', alt: 'Seaside days out in the UK: towns, beaches and piers',
      text: 'Choose the part of the coast that suits the day you have in mind. A beach afternoon leaves room to wander, while a pier visit gives everyone a meeting point and a choice of things to do. Look at the surrounding town for lunch, indoor stops and somewhere to sit down when the weather turns.',
      links: [['Seaside towns', '/seaside'], ['Beaches', '/beaches'], ['Piers', '/piers']] },
    { img: M.bZoos, title: 'Zoos, wildlife & aquariums', alt: 'Zoos, wildlife parks and aquariums for UK family days out',
      text: 'An aquarium gives you an indoor option; a wildlife park makes being outdoors part of the outing. Start with the animals your group wants to see. Then use the individual venue guide to check facilities and the operator’s visitor information for the day you plan to go.',
      links: [['Zoos & wildlife', '/zoos'], ['Aquariums', '/sea-life']] },
    { img: M.bFishing, title: 'Fishing lakes & the outdoors', alt: 'UK fishing lakes, fisheries and outdoor days out',
      text: 'For a fishing trip, the important choice is the water itself. Compare the type of fishing with the experience of the people coming along. Before you travel, check the fishery’s ticket arrangements, tackle rules and facilities. If someone in your group would rather walk, open the map and see what else is close by.',
      links: [['Find a fishery', '/fishing-lakes'], ['Nature & outdoors', '/outdoors']] },
    { img: M.bTheme, title: 'Theme parks, castles & museums', alt: 'UK theme parks, castles and museums for a big day out',
      text: 'Make the big attraction the anchor of the day. Give the rides their own time, or choose a museum or historic place when you want a slower pace. For a mixed-age group, find out which parts everyone wants to do together before filling the afternoon with extra stops.',
      links: [['Theme parks', '/theme-parks'], ['Historic places', '/historical-sites'], ['Museums', '/museums']] },
    { img: M.bFood, title: 'Food & drink', alt: 'Places to eat and drink on a UK day out',
      text: 'A food guide is most useful when you know what the meal needs to be. A quick takeaway suits the journey home; a sit-down meal can be the reason for the trip. The Grimsby guides include actual orders and visit details, so you can choose on more than a photograph of the front door.',
      links: [['Food & drink', '/where-to-eat'], ['Grimsby food guides', '/destination/grimsby']] },
    { img: M.bHoliday, title: 'Hotels & holiday parks', alt: 'UK hotels and holiday parks near days out',
      text: 'Start the accommodation search near the place where your evening finishes. Compare access, room arrangements and parking, then check the provider’s booking details for your dates. If a holiday park appeals more than a town hotel, open the park guide and consider how much of the following day you want to spend on site.',
      links: [['Hotels & stays', '/places-to-stay'], ['Holiday parks', '/holiday-parks']] },
  ];

  const dests: Array<[string, string, string, string]> = [
    ['Skegness', '/destination/skegness', M.skeg, 'Skegness beach and dunes'],
    ['Southport', '/destination/southport', M.sport, 'Southport Pier over the sands'],
    ['Great Yarmouth', '/destination/great-yarmouth', M.gy, 'Great Yarmouth seafront and beach'],
    ['York', '/destination/york', M.york, 'York Minster towers'],
    ['Scarborough', '/destination/scarborough', M.scar, 'Scarborough South Bay beach'],
  ];

  const stopsBefore = [
    { kicker: 'Grimsby · Takeaway', title: 'What comes with the calzone?', img: M.pizza, alt: 'Pizza Parlour takeaway, Grimsby', link: '/food-and-drink/pizza-parlour-grimsby', more: 'Read the food guide',
      text: 'Cream base, red onion and mushrooms, with spiced chips and coleslaw on the side. Raider Score 4.8/5, based on regular orders recorded 25 September 2026. The four-pizza offer was £20.95 at the time.' },
    { kicker: 'Grimsby · Restaurant', title: 'What’s worth ordering?', img: M.masala, alt: 'Masala n Malt restaurant, Grimsby', link: '/food-and-drink/masala-malt-grimsby', more: 'See the meal guide',
      text: 'Curries and freshly cooked Peshwari naan. Raider Score 4.9/5. Visit account and photographs supplied 24 September 2026. The restaurant provided a complimentary drink.' },
    { kicker: 'Hull · Indoor option', title: 'Budget for a ScreenX visit', img: M.cine, alt: 'Cineworld Hull with ScreenX and 4DX', link: '/attraction/cineworld-hull', more: 'See the cinema guide',
      text: 'On the recorded visit, drinks, popcorn and chocolate came to £50 before tickets. The side-screen colours were uneven. Raider Score 4.7/5, confirmed 27 October 2026.' },
  ];

  const arcades: Array<[string, string, string, string]> = [
    ['Golden Sands Amusements', 'Seaton Carew', '/venue/golden-sands-amusements-seaton-carew', M.gs1],
    ['Golden Sands Amusements', 'Hunstanton', '/venue/golden-sands-amusements', M.gs2],
    ['Circus Circus Amusements', 'Southend-on-Sea', '/venue/circus-circus-amusements-southend-on-sea', M.cc],
  ];

  const more: Array<[string, string]> = [
    ['Theme parks', '/theme-parks'], ['Beaches', '/beaches'], ['Cinema', '/cinemas'], ['Retro games', '/retro-arcades'], ['Offers', '/offers'],
    ['Zoos & wildlife', '/zoos'], ['Piers', '/piers'], ['Bowling', '/bowling'], ['Arcade bars', '/arcade-bars'], ['Plan a trip', '/plan-a-trip'],
    ['Museums', '/museums'], ['Outdoors', '/outdoors'], ['Fishing', '/fishing-lakes'], ['Adult gaming centres · 18+', '/agc'], ['Fuel prices', '/plan-a-trip'],
    ['Historic places', '/historical-sites'], ['Hidden gems', '/hidden-gems'], ['Holiday parks', '/holiday-parks'], ['Fruit Machine Archive', '/classic-fruit-machines'],
  ];

  const town = TOWNS[tab];

  return (
    <div id={id} dir={direction} className={clsx(styles.root, className, 'home-landing')}>
      {/* HERO */}
      <section className={styles.hero} aria-label="Build your day out">
        <div className={styles.heroLeft} style={{ backgroundImage: `url(${FIT(M.heroLeft, 1124, 1022)})` }}>
          <form className={styles.board} onSubmit={buildDay}>
            <p className={styles.boardTitle}>Build your day</p>
            <label className={styles.lbl} htmlFor="sr-where">Where to?</label>
            <select id="sr-where" className={styles.select} value={where} onChange={(e) => setWhere(e.target.value)}>
              {WHERE.map((w) => <option key={w}>{w}</option>)}
            </select>
            <span className={styles.lbl}>How long?</span>
            <div className={styles.radios} role="radiogroup" aria-label="How long?">
              {['Morning', 'Afternoon', 'All day'].map((l) => (
                <label key={l} className={styles.radio}><input type="radio" name="sr-len" checked={length === l} onChange={() => setLength(l)} /> {l}</label>
              ))}
            </div>
            <label className={styles.check}><input type="checkbox" checked={hotel} onChange={(e) => setHotel(e.target.checked)} /> Add a hotel stay</label>
            <button type="submit" className={styles.buildBtn}>Build my day →</button>
          </form>
        </div>
        <div className={styles.heroRight}>
          <img className={styles.heroLights} src={FIT(M.heroLights, 1756, 536)} alt="Blackpool Illuminations and Blackpool Tower lit up at night" />
          <div className={styles.cards}>
            {[
              ['lights', 'See the lights', M.cardLights, '/destination/blackpool', 'Families walking under the Blackpool Illuminations'],
              ['fish', 'Get fish & chips', M.cardFish, '/where-to-eat', 'Fish and chips with mushy peas on the seafront'],
              ['stay', 'Stay overnight', M.cardStay, '/hotel/the-imperial-hotel-blackpool-blackpool', 'Seafront hotel lit up on Blackpool promenade'],
            ].map(([k, t, img, link, alt]) => (
              <div key={k} className={styles.card}>
                <a href={link} className={styles.cardImg}><img src={FIT(img, 552, 380)} alt={alt} /></a>
                <AddBtn stop={{ key: `Blackpool-${slugOf(t)}`, title: t, town: 'Blackpool', link }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <form className={styles.search} action="/search" method="get" role="search">
        <label htmlFor="sr-q" className={styles.searchLbl}>Search days out</label>
        <input id="sr-q" name="q" className={styles.searchInput} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for a town, attraction or place to stay" />
        <button type="submit" className={styles.searchBtn}>Let’s explore →</button>
      </form>

      {/* ICONS */}
      <nav className={styles.icons} aria-label="Browse by type">
        {ICONS.map(([l, h, i]) => (
          <a key={l} href={h} className={styles.icon}><img src={FIT(i, 132, 132)} alt="" width={56} height={56} /><span>{l}</span></a>
        ))}
      </nav>

      {/* MAKE A DAY OF IT */}
      <section className={clsx(styles.band, styles.intro)}>
        <div className={styles.wrap}>
          <div className={styles.introGrid}>
            <div>
              <h1 className={styles.h}>Make a <Script>day of it.</Script></h1>
              <p>A ride on the pier might be the reason you go to Blackpool. The bit you remember might be eating chips under the lights when everyone was supposed to be heading home. Spin Raiders helps you put those parts together: something to do, somewhere to eat and, if the day deserves another morning, somewhere to stay.</p>
              <p>If you already have a town in mind, start with its destination guide. If the outing matters more than the location, start with what you fancy doing. You can follow a fishery guide to a quiet afternoon just as easily as you can follow a theme park guide to a day of rides.</p>
            </div>
            <aside className={styles.startAside}>
              <p className={styles.serif}>Where shall we start?</p>
              <a href="#this-months-highlights">See this month’s picks →</a>
              <a href="#explore-by-destination">Choose a destination →</a>
              <a href="#amazing-offers">Find offers for my trip →</a>
            </aside>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section id="this-months-highlights" className={clsx(styles.band, styles.ivory)}>
        <div className={styles.wrap}>
          <h2 className={styles.h}>This month’s <Script>highlights</Script></h2>
          <p className={styles.lead}>November’s five picks give you five different starting points. Pick the one you would make the journey for, then build the rest of the day around it. Each guide tells you what makes the stop worth considering and where it fits into your plans.</p>
          <div className={styles.hlGrid}>
            <article className={clsx(styles.hl, styles.hlBig)}>
              <img src={IMG(M.circus, 940, 760)} alt="The Blackpool Tower Circus 2026 show poster" />
              <div className={styles.hlBody}>
                <span className={styles.badge}>2026 season finished</span>
                <p className={styles.kicker}>Day out of the month</p>
                <h3>The Blackpool Tower Circus</h3>
                <p className={styles.town}>Blackpool</p>
                <p>A circus afternoon gives a Blackpool trip a fixed point: once you know the performance time, you can decide whether lunch comes before the show or supper afterwards. The Tower Circus guide covers the aerial acts, comedy and water finale. Its 2026 season finished on 1 November, so use the guide to plan ahead and check the next season’s dates before setting off.</p>
                <div className={styles.hlFoot}><a href="/attraction/the-blackpool-tower-circus-blackpool">Read guide →</a></div>
              </div>
            </article>
            {highlights.map((h) => (
              <article key={h.key} className={styles.hl}>
                <img src={IMG(h.img, 820, 250)} alt={h.alt} />
                <div className={styles.hlBody}>
                  <p className={styles.kicker}>{h.label}</p>
                  <h3>{h.title}</h3>
                  <p className={styles.town}>{h.town}</p>
                  <p>{h.text}</p>
                  <div className={styles.hlFoot}><a href={h.link}>Read guide →</a><AddBtn small stop={{ key: `${h.town}-${h.key}`, title: h.title, town: h.town, link: h.link }} /></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="explore-by-destination" className={clsx(styles.band, styles.mint)}>
        <div className={styles.wrap}>
          <h2 className={styles.h}>Explore by <Script>destination</Script></h2>
          <p className={styles.lead}>Choosing a town keeps the stops in your plan close enough to enjoy together. Southport works well for a walk around Marine Lake and King’s Gardens before lunch on Lord Street. In Blackpool, decide whether you want to finish by the Tower, at an arcade or along the illuminated promenade, then work back towards your first stop.</p>
          <div className={styles.dests}>
            {dests.map(([n, h, i, alt]) => (
              <a key={n} href={h} className={styles.dest}><img src={IMG(i, 500, 330)} alt={alt} /><span>{n} →</span></a>
            ))}
          </div>
          <p className={styles.lead}>For beach time, compare Skegness, Great Yarmouth and Scarborough. For a change from the coast, open York and start with the city. If you are already out and everyone is asking what comes next, open the Raiders Map and look around your current stop. It is a different way to find an idea when you have an hour to fill.</p>
          <p className={styles.chipsPlain}><a href="/destination/blackpool">Blackpool</a><a href="/map">Near me · Raiders Map</a><a href="/days-out">All destinations</a></p>
        </div>
      </section>

      {/* OFFERS */}
      <section id="amazing-offers" className={clsx(styles.band, styles.dark)}>
        <div className={clsx(styles.wrap, styles.offerGrid)}>
          <div>
            <h2 className={clsx(styles.h, styles.hLight)}>Amazing <Script>offers</Script></h2>
            <p>A deal earns its place in a day out when it fits the people going and the time you have. Look at the attraction, meal or hotel you already fancy, then check the partner’s offer for eligible dates, group size and what the price includes. For a family room, check the sleeping arrangements. For a meal, check whether everyone can order from the offer menu.</p>
            <p>When comparing a night away with driving home, use the room price you have actually found. Add it to your trip budget alongside food, admission and travel. You can then decide whether the extra morning by the sea is worth it for your group.</p>
            <p><strong>Have two prices already?</strong> Use the comparison here before you follow a booking link. Both figures should cover everyone travelling.</p>
          </div>
          <div className={styles.offerSide}>
            <form className={styles.calc} onSubmit={compare}>
              <p className={styles.serif}>Does the deal save you money?</p>
              <p className={styles.calcLead}>Compare prices for the same dates and group. Include parking, tickets or meals you would still pay for separately.</p>
              <label>Booking separately (£)<input inputMode="decimal" placeholder="Group total" value={sep} onChange={(e) => setSep(e.target.value)} /></label>
              <label>Offer price (£)<input inputMode="decimal" placeholder="Group total" value={off} onChange={(e) => setOff(e.target.value)} /></label>
              <label>Extras outside the offer (£)<input inputMode="decimal" value={extra} onChange={(e) => setExtra(e.target.value)} /></label>
              <button type="submit" className={styles.yBtnSm}>Compare totals</button>
              {verdict ? <p className={styles.verdict} role="status">{verdict}</p> : null}
            </form>
            <a href="/offers" className={styles.yBtn}>See current offers →</a>
            <a href="/places-to-stay" className={styles.lightLink}>Compare places to stay →</a>
            <a href="/holiday-parks" className={styles.lightLink}>Explore holiday parks →</a>
          </div>
        </div>
      </section>

      {/* WHAT DO YOU FANCY */}
      <section className={clsx(styles.band, styles.cream)}>
        <div className={styles.wrap}>
          <h2 className={styles.h}>What do you fancy <Script>doing?</Script></h2>
          <div className={styles.fancy}>
            {fancy.map((f) => (
              <article key={f.title} className={styles.fCard}>
                <img src={FIT(f.img, 856, 224)} alt={f.alt} />
                <div className={styles.fBody}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <div className={styles.fChips}>{f.links.map(([l, h]) => <a key={l} href={h}>{l} →</a>)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BUILD YOUR DAY OUT */}
      <section id="build-your-day-out" className={clsx(styles.band, styles.mint)}>
        <div className={styles.wrap}>
          <h2 className={styles.h}>Build <Script>your day out</Script></h2>
          <p className={styles.lead}>Try a Blackpool evening, a Southport afternoon or a Grimsby food stop below. Add the stops you fancy and see them appear on your trip ticket. Change towns to try a different outing; your choices for each town stay separate. When you want to arrange several days, enter prices or account for everyone travelling, open the full Trip Builder.</p>
          <div className={styles.ticketGrid}>
            <div className={styles.ticket}>
              <div className={styles.tabs} role="tablist">
                {Object.keys(TOWNS).map((t) => (
                  <button key={t} type="button" role="tab" aria-selected={tab === t} className={clsx(styles.tab, tab === t && styles.tabOn)} onClick={() => setTab(t)}>{t}</button>
                ))}
              </div>
              <div className={styles.ticketImg}>
                <img src={IMG(town.img, 1540, 380)} alt={`${town.caption}, ${town.label}`} />
                {tab !== 'Blackpool' ? <span className={styles.caption}>{town.caption}</span> : null}
              </div>
              <div className={styles.ticketStops}>
                {town.stops.map((s) => (
                  <div key={s.title} className={styles.tStop}>
                    <h3><a href={s.link}>{s.title}</a></h3>
                    <p>{s.text}</p>
                    <AddBtn label="Add stop" stop={{ key: `${tab}-${slugOf(s.title)}`, title: s.title, town: tab, link: s.link }} />
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.myTrip} aria-live="polite">
              <p className={styles.tripHead}>Spin Raiders <span>/</span> My trip</p>
              <p className={styles.tripTitle}>{tab} · {tab === where ? length : 'All day'}</p>
              {tabStops.length ? (
                <ol className={styles.tripList}>
                  {tabStops.map((s) => <li key={s.key}><a href={s.link}>{s.title}</a><button type="button" onClick={() => remove(s.key)} aria-label={`Remove ${s.title}`}>×</button></li>)}
                </ol>
              ) : <p>Choose your first stop to start your itinerary.</p>}
              <button type="button" className={styles.yBtnSm} onClick={() => { try { window.print(); } catch { /* no-op */ } }}>Print my plan</button>
              <a className={styles.tripLink} href="/plan-a-trip">Open the full Trip Builder ↗</a>
              <p>In the full builder, set group size, enter your own prices, arrange days and save, print or export your itinerary. Arrange tickets and accommodation separately.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE YOU CHOOSE A STOP */}
      <section className={clsx(styles.band, styles.ivory)}>
        <div className={styles.wrap}>
          <h2 className={styles.h}>Before you <Script>choose a stop</Script></h2>
          <div className={styles.three}>
            {stopsBefore.map((s) => (
              <article key={s.title} className={styles.sCard}>
                <img src={IMG(s.img, 800, 320)} alt={s.alt} />
                <div className={styles.sBody}>
                  <p className={styles.sKicker}>{s.kicker}</p>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a href={s.link}>{s.more} →</a>
                </div>
              </article>
            ))}
          </div>
          <details className={styles.details}>
            <summary>How to read a Raider Score</summary>
            <p>A Raider Score is Jamie’s own verdict from a first-hand visit, separate from a venue’s public review rating. Read the account for the reasons behind it. Practical town and venue listings are kept separate from those first-hand accounts, and complimentary items and booking commissions are disclosed where they matter. <a href="/about-us">Meet Spin Raiders →</a></p>
          </details>
        </div>
      </section>

      {/* ARCADE STOP */}
      <section className={clsx(styles.band, styles.tan)}>
        <div className={styles.wrap}>
          <h2 className={styles.h}>Find an <Script>arcade stop</Script></h2>
          <p className={styles.leadWide}>Seaside arcades are worth comparing town by town. These three entries take you into the arcade directory for Seaton Carew, Hunstanton and Southend-on-Sea. Look at the venue information for family amusements and any separate adult gaming areas. If a particular machine is the reason for a special journey, check with the venue that it is still on the floor.</p>
          <div className={styles.three}>
            {arcades.map(([n, t, h, i]) => (
              <a key={h} href={h} className={styles.arcade}><img src={IMG(i, 860, 360)} alt={`${n}, ${t}`} /><span>{n}<br />{t} <b>→</b></span></a>
            ))}
          </div>
        </div>
      </section>

      {/* PRACTICAL BITS */}
      <section className={clsx(styles.band, styles.ivory)}>
        <div className={styles.wrap}>
          <h2 className={styles.h}>Sort the <Script>practical bits</Script></h2>
          <p className={styles.lead}>Once the main stop is chosen, use these tools to fill in the details: where to park or stay, what else is nearby, and how much the journey might cost. The full builder can save your itinerary in your browser and print or export it to take along. Tickets, meals and rooms are booked separately with the relevant provider.</p>
          <div className={styles.practical}>
            <a href="/map" className={clsx(styles.pCard, styles.pTeal)}><b>Map & nearby stops →</b><span>See what else is near your main stop.</span></a>
            <a href="/plan-a-trip" className={clsx(styles.pCard, styles.pPink)}><b>Fuel prices →</b><span>Compare reported prices for the journey.</span></a>
            <a href="/places-to-stay" className={clsx(styles.pCard, styles.pYellow)}><b>Places to stay →</b><span>Open hotel guides and booking information.</span></a>
            <a href="/blog" className={clsx(styles.pCard, styles.pTeal2)}><b>Video vault →</b><span>Explore the video collection.</span></a>
          </div>
        </div>
      </section>

      {/* PROMOS */}
      <section className={clsx(styles.band, styles.promoBand)}>
        <div className={clsx(styles.wrap, styles.three)}>
          <div className={clsx(styles.promo, styles.promoBlue)}>
            <div><p className={styles.promoTitle}>Plan your perfect trip</p><p>Pick your stops, find lunch and add a place to stay.</p><a href="/plan-a-trip" className={clsx(styles.promoBtn, styles.navyBtn)}>Build my day →</a></div>
            <img src={FIT(M.pBucket, 280, 484)} alt="" />
          </div>
          <div className={clsx(styles.promo, styles.promoPink)}>
            <div><p className={styles.promoTitle}>Amazing offers</p><p>Check what’s included before you book tickets, meals or a night away.</p><a href="/offers" className={clsx(styles.promoBtn, styles.wineBtn)}>Browse offers →</a></div>
            <img src={FIT(M.pCoaster, 280, 484)} alt="" />
          </div>
          <div className={clsx(styles.promo, styles.promoMint)}>
            <div><p className={styles.promoTitle}>Join the adventure</p><p>Get to know Spin Raiders and the places behind the guides.</p><a href="/about-us" className={clsx(styles.promoBtn, styles.greenBtn)}>Meet Spin Raiders →</a></div>
            <img src={FIT(M.pDeck, 240, 484)} alt="" />
          </div>
        </div>
      </section>

      {/* MORE WAYS */}
      <section className={clsx(styles.band, styles.navy)}>
        <div className={styles.wrap}>
          <h2 className={styles.moreH}>More ways to spend your day</h2>
          <p className={styles.moreLinks}>{more.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</p>
        </div>
      </section>
    </div>
  );
};

export default HomeLanding;
