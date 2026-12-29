/* Socials app: one small router, one data file, and page renderers.
   The HTML is the frame. This file loads the profile data and paints each tab. */
const DATA_URL = new URL('../../data/site.json', import.meta.url);
const pages = [
  { id: 'about', label: 'About me' },
  { id: 'links', label: 'Connect with me' },
  { id: 'costumes', label: 'Recognize me' }
];
const app = document.getElementById('app');
const nav = document.getElementById('section-nav');
const select = document.getElementById('section-select');
const banner = document.getElementById('profile-banner');
const lightbox = document.getElementById('lightbox');
let site;

const el = (tag, cls, value) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (value !== undefined) node.textContent = value;
  return node;
};

function renderProfile() {
  const wrap = el('div', 'profile-inner');
  const avatar = el('div', 'profile-avatar');
  const img = document.createElement('img');
  img.src = new URL(`../../${site.profile.avatar}`, import.meta.url).href;
  img.alt = `${site.profile.name} profile picture`;
  img.onerror = () => avatar.textContent = 'M';
  avatar.append(img);
  const identity = el('div', 'profile-identity');
  identity.append(el('h1', '', site.profile.name), el('p', 'banner-sub', site.profile.tagline));
  wrap.append(avatar, identity);
  banner.replaceChildren(wrap);
}

function renderNav(active) {
  nav.replaceChildren();
  select.replaceChildren();
  pages.forEach(page => {
    const a = el('a', page.id === active ? 'active' : '', page.label);
    a.href = `#/` + page.id;
    if (page.id === active) a.setAttribute('aria-current', 'page');
    nav.append(a);
    const option = el('option', '', page.label);
    option.value = page.id;
    option.selected = page.id === active;
    select.append(option);
  });
  select.onchange = () => location.hash = `/${select.value}`;
}

function sectionTitle(title, subtitle) {
  const head = el('div', 'page-heading');
  head.append(el('h2', 'section-title', title));
  if (subtitle) head.append(el('p', 'page-intro', subtitle));
  return head;
}

function renderLinks() {
  app.append(sectionTitle('Find me around the web', 'Choose your portal. Each link opens in a new tab.'));
  const grid = el('div', 'social-grid');
  site.links.forEach((item) => {
    const a = el('a', 'social-card');
    a.href = item.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    const mark = el('span', 'social-mark', item.mark || '↗');
    const copy = el('span', 'social-copy');
    copy.append(el('strong', '', item.label), el('small', '', item.note || 'Visit my profile'));
    const arrow = el('span', 'social-arrow', '↗');
    a.append(mark, copy, arrow);
    grid.append(a);
  });
  app.append(grid);
}

function renderAbout() {
  app.append(sectionTitle('A little about me', 'The creature behind the username.'));
  const card = el('article', 'card about-card');
  card.append(el('h3', '', 'Hey, I’m Void 👋'));
  const prose = el('div', 'prose');
  site.about.forEach(paragraph => prose.append(el('p', '', paragraph)));
  card.append(prose);
  const chips = el('div', 'chips');
  ['Belgian Malinois', 'Alligator', 'K9 energy', 'Photos welcome'].forEach(label => chips.append(el('span', 'chip', label)));
  card.append(chips);
  if (site.profile.referenceImage) {
    const figure = el('figure', 'character-reference');
    const image = document.createElement('img');
    image.src = new URL(`../../${site.profile.referenceImage}`, import.meta.url).href;
    image.alt = 'Void character reference sheet showing front, back, head and paw details';
    image.loading = 'lazy'; image.decoding = 'async';
    figure.append(image, el('figcaption', '', 'Void · character reference'));
    card.append(figure);
  }
  app.append(card);
}

function visual(item, index, className) {
  if (item.src) {
    const img = document.createElement('img');
    img.className = className; img.src = new URL(`../../${item.src}`, import.meta.url).href;
    img.alt = item.title || `Gallery image ${index + 1}`; img.loading = 'lazy'; img.decoding = 'async';
    return img;
  }
  const placeholder = el('div', `${className} placeholder`);
  const hue = index * 57 % 360;
  placeholder.style.background = `linear-gradient(135deg,hsl(${hue} 58% 35%),hsl(${(hue + 55) % 360} 65% 20%))`;
  placeholder.append(el('span', 'placeholder-symbol', '✧'));
  return placeholder;
}

function openLightbox(item, index) {
  lightbox.replaceChildren(visual(item, index, 'lightbox-media'));
  lightbox.append(el('strong', 'lightbox-title', item.title));
  if (item.details) lightbox.append(el('p', '', item.details));
  if (item.description) lightbox.append(el('p', '', item.description));
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false');
}
function closeLightbox() { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); }
lightbox.addEventListener('click', closeLightbox);
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

function renderCostumes() {
  app.append(sectionTitle('Cosplays & fursuits', 'Spotted me at a convention or event? Here are my current characters and suits. Tap a card to take a closer look.'));
  const groups = new Map();
  site.costumes.forEach((item, index) => {
    if (!groups.has(item.type)) groups.set(item.type, []);
    groups.get(item.type).push({ item, index });
  });
  groups.forEach((items, type) => {
    const block = el('section', 'costume-section');
    block.append(el('h3', 'subsection-title', type === 'Fursuit' ? 'Fursuits' : `${type}s`));
    const grid = el('div', 'costume-grid');
    items.forEach(({item, index}) => {
      const button = el('button', 'costume-card'); button.type = 'button';
      button.append(visual(item, index, 'costume-image'));
      const copy = el('span', 'costume-copy');
      copy.append(el('strong', '', item.title));
      if (item.details) copy.append(el('small', '', item.details));
      if (item.description) copy.append(el('span', '', item.description));
      button.append(copy); button.addEventListener('click', () => openLightbox(item, index));
      grid.append(button);
    });
    block.append(grid); app.append(block);
  });
}

function route() {
  const id = location.hash.replace(/^#\/?/, '') || 'links';
  const page = pages.some(p => p.id === id) ? id : 'links';
  renderNav(page); app.replaceChildren();
  ({ links: renderLinks, about: renderAbout, costumes: renderCostumes })[page]();
  document.title = `${site.profile.name} · ${pages.find(p => p.id === page).label}`;
}

try {
  const response = await fetch(DATA_URL);

  if (!response.ok) {
    app.replaceChildren(
        el('p', 'error', `The Socials could not load: HTTP ${response.status}`)
    );
  } else {
    site = await response.json();

    renderProfile();
    window.addEventListener('hashchange', route);
    route();
  }
} catch (error) {
  app.replaceChildren(
      el('p', 'error', `The Socials could not load: ${error.message}`)
  );
}
