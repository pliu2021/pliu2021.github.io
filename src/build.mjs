import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { icon } from './icons.mjs';
import { locales } from './content.mjs';
import { guides, references } from './qualifications.mjs';

const site = 'https://pliu2021.github.io/';
const email = 'bhliupengfei@icloud.com';
const github = 'https://github.com/pliu2021';
const languages = { 'zh-CN': '中文', en: 'EN', fr: 'FR', ja: 'JA', de: 'DE', es: 'ES', 'zh-Hant': '繁', it: 'IT', sv: 'SV' };
const anchors = ['top', 'experience', 'education', 'driving', 'contact'];
const assets = Object.fromEntries(await Promise.all(
  ['mark.svg', 'styles.css', 'qualifications.css', 'language.js', 'language-menu.js', 'perception.js', 'scan.js', 'drive.js', 'alpine.webp', 'circuit.webp', 'circuit-small.webp', 'horizon.svg', 'wechat.png', 'moment.js', 'moment.css'].map(async name => {
    const path = `assets/${name}`;
    const bytes = await readFile(new URL(`../docs/${path}`, import.meta.url));
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
    return [name, `${path}?v=${hash}`];
  })
));

function escape(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return value.replace(/[&<>"']/g, character => entities[character]);
}

function linkedText(content) {
  if (typeof content === 'string') return escape(content);
  return content.map(part => typeof part === 'string' ? escape(part) :
    `<a href="${escape(part.href)}" target="_blank" rel="noopener noreferrer">${escape(part.label)}</a>`
  ).join('');
}

const moreLabels = {
  'zh-CN': '更多语言', en: 'More languages', fr: 'Autres langues',
  ja: 'その他の言語', de: 'Weitere Sprachen', es: 'Más idiomas',
  'zh-Hant': '更多語言', it: 'Altre lingue', sv: 'Fler språk'
};
const notices = {
  'zh-Hant': '此繁體中文版未經人工校對，無法保證翻譯的準確性。',
  it: 'Questa traduzione non è stata revisionata da una persona. Non se ne garantisce l’accuratezza.',
  sv: 'Den svenska översättningen har inte granskats av en människa. Det finns ingen garanti för att den är korrekt.',
  ja: 'この日本語版は人による確認を経ておらず、翻訳の正確性は保証できません。',
  de: 'Diese Übersetzung wurde nicht von einem Menschen geprüft. Ihre Richtigkeit ist nicht gewährleistet.',
  es: 'Esta traducción no ha sido revisada por una persona y no se garantiza su exactitud.'
};

function translationNote(lang) {
  return notices[lang] ? `<small class="translation-note">${escape(notices[lang])}</small>` : '';
}

function languageLinks(lang, root, filename = '') {
  const primary = [];
  const extra = [];
  for (const [code, locale] of Object.entries(locales)) {
    const href = (locale.path ? root + locale.path + '/' : root) + filename;
    const current = lang === code ? ' aria-current="page"' : '';
    const label = notices[code] ? locale.localeName : code === 'zh-CN' ? languages[code] :
      `<span class="full">${locale.localeName}</span><span class="short">${languages[code]}</span>`;
    const group = notices[code] ? extra : primary;
    group.push(`<a href="${href}" lang="${code}" hreflang="${code}" aria-label="${locale.localeName}"${current}>${label}</a>`);
  }
  const title = moreLabels[lang];
  return `${primary.join('\n          ')}
          <details class="more-languages">
            <summary aria-label="${title}" title="${title}">${notices[lang] ? languages[lang] : ''}</summary>
            <div class="language-options">${extra.join('\n              ')}</div>
          </details>`;
}

// Both deployments publish the same files. Keep every search URL on GitHub Pages.
function canonical(page, file = '') {
  return site + (page.path ? page.path + '/' : '') + file;
}

function searchLinks(page, file = '') {
  const versions = { ...locales, 'x-default': locales['zh-CN'] };
  return [
    `<link rel="canonical" href="${canonical(page, file)}">`,
    ...Object.entries(versions).map(([code, locale]) =>
      `<link rel="alternate" hreflang="${code}" href="${canonical(locale, file)}">`
    )
  ].join('\n  ');
}

function profileData(lang, page) {
  const names = new Set(Object.values(locales).map(locale => locale.name));
  names.delete(page.name);
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: canonical(page),
    inLanguage: lang,
    name: page.title,
    description: page.description,
    mainEntity: {
      '@type': 'Person',
      '@id': site + '#person',
      name: page.name,
      alternateName: [...names],
      jobTitle: page.role,
      url: site,
      sameAs: [github],
      knowsAbout: ['ADAS', 'Vehicle testing', 'Driver assistance system validation']
    }
  };
  return JSON.stringify(profile, null, 2).replaceAll('<', '\\u003c');
}

function renderPage(lang, page) {
  const root = page.path ? '../' : './';
  const verification = page.path ? '' : `
  <meta name="google-site-verification" content="lpTDiGlbfwCmDmzYUKfWckI76BESUoHNRqNrmM5K02s" />
  <meta name="google-site-verification" content="AiQ0878-uzwft4OLBVIVpm_91F5yw6C1phqP7uA_Uq4" />
  <meta name="msvalidate.01" content="CCBEA8DB993E5073A897D5BE31BCC30D" />`;
  if (page.nav.length !== anchors.length) throw new Error('Incomplete navigation for ' + lang);
  const siteNavigation = page.nav.map((label, index) =>
    `<a href="#${anchors[index]}">${escape(label)}</a>`
  ).join('\n        ');

  const asset = name => root + assets[name];
  const zh = lang === 'zh-CN';
  const { contact } = page;
  const intro = escape(page.intro).replace('。', '。<wbr>');
  const stats = page.stats.map(([value, label]) => `<div class="stat">
          <dt>${escape(label)}</dt>
          <dd>${escape(value).replace('+', '<span>+</span>').replace('≈','<small>≈</small>')}</dd>
        </div>`).join('\n        ');

  const jobs = page.experience.jobs.map((job, index) => {
    const details = job.points
      ? `<ul class="details">${job.points.map(([title, text]) =>
          `\n              <li><strong>${escape(title)}</strong> ${escape(text)}</li>`
        ).join('')}
            </ul>`
      : '';
    return `<details class="job"${index === 0 ? ' open' : ''}>
          <summary>
            <span class="date">${escape(job.period)}</span>
            <span class="company">${escape(job.company)}</span>
            <span>${escape(job.role)}</span>
          </summary>
          <div class="job-copy">
            <p class="place">${icon('pin')}${escape(job.place)}</p>
            <p>${escape(job.body)}</p>${details}
          </div>
        </details>`;
  }).join('\n        ');

  const { schools, earlier } = page.education;
  const universityList = schools.map(school => {
    const programs = school.programs.map(({ degree, date, detail, tracks, activities }) => {
      const description = tracks
        ? tracks.map(([title, text]) => `<div class="track"><h5>${escape(title)}</h5><p>${escape(text)}</p></div>`).join('\n              ')
        : `<p>${escape(detail)}</p>`;
      return `<div class="program">
              <h4>${escape(degree)}</h4>
              <p class="program-date">${escape(date)}</p>
              ${description}${activities ? `
              <ul class="activities">
                ${activities.map(item => `<li>${linkedText(item)}</li>`).join('\n                ')}
              </ul>` : ''}
            </div>`;
    }).join('\n            ');
    const projects = school.projects?.map(([symbol, name, summary]) => `<li class="project">
              ${icon(symbol)}
              <div><h5>${escape(name)}</h5><p>${escape(summary)}</p></div>
            </li>`).join('\n            ');
    return `<article class="school${projects ? ' featured' : ''}">
          <header class="school-heading">
            <h3>${escape(school.name)}</h3>
            <p>${icon('pin')}${escape(school.place)}</p>
          </header>
          <div class="programs">
            ${programs}
          </div>${projects ? `
          <div class="project-area">
            <h4>${escape(school.projectsTitle)}</h4>
            <ul class="projects">
              ${projects}
            </ul>
          </div>` : ''}
        </article>`;
  }).join('\n        ');

  const earlierEducation = earlier ? `
        <details class="earlier-education">
          <summary>${escape(earlier.title)}</summary>
          <dl>
            ${earlier.schools.map(([level, school, activity]) =>
              `<div><dt>${escape(level)}</dt><dd>${escape(school)}${activity ? `<p>${linkedText(activity)}</p>` : ''}</dd></div>`
            ).join('\n            ')}
          </dl>
        </details>` : '';

  const languagesList = page.qualifications.languages.map(([language, level]) =>
    `<div><dt>${escape(language)}</dt><dd>${escape(level)}</dd></div>`
  ).join('\n              ');

  return `<!doctype html>
<html lang="${lang}" data-type="product">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(page.description)}">
  <meta name="theme-color" content="#0b0d10">
  <meta name="page-type" content="product">
  <meta name="site-kind" content="tech">
  <title>${escape(page.title)}</title>
  ${searchLinks(page)}${verification}
  <script type="application/ld+json">${profileData(lang, page)}</script>
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(page.title)}">
  <meta property="og:description" content="${escape(page.description)}">
  <meta property="og:url" content="${canonical(page)}">
  <meta property="og:image" content="${site}assets/alpine.webp">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="${asset('mark.svg')}">
  <link rel="preload" href="${root}assets/fonts/pliu-saira.ttf" as="font" type="font/ttf" crossorigin>
  <link rel="stylesheet" href="${asset('styles.css')}">
  <link rel="stylesheet" href="${asset('moment.css')}">
  <noscript><style>.header-inner .menu { display: none }</style></noscript>
  <script type="module" src="${asset('language.js')}" data-drive="${asset('drive.js')}" data-scan="${asset('scan.js')}" data-demo="${asset('perception.js')}" data-marquee="${asset('moment.js')}"></script>
  <script type="module" src="${asset('language-menu.js')}"></script>
</head>
<body id="top">
  <header class="nav">
    <div class="wrap header-inner">
      <div class="nav-glass" aria-hidden="true">
        <svg width="0" height="0">
          <filter id="nav-lens" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
            <feImage preserveAspectRatio="none" result="normals"/>
            <feDisplacementMap in="SourceGraphic" in2="normals" scale="36" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        </svg>
      </div>
      <a class="skip-link" href="#main">${escape(page.skip)}</a>
      <a class="brand" href="#top" aria-label="${escape(page.name)}"><img src="${asset('mark.svg')}" width="68" height="32" alt=""></a>
      <nav class="site-nav" id="navigation" aria-label="${escape(page.navLabel)}">
        ${siteNavigation}
      </nav>
      <nav class="language-switch" aria-label="${escape(page.languageLabel)}">
        ${languageLinks(lang, root)}
      </nav>
      <button type="button" class="menu" aria-label="${page.menu}" aria-expanded="false" aria-controls="navigation">${icon('menu')}</button>
    </div>
  </header>

  <main id="main" tabindex="-1">
    <section class="hero hero--photo" data-enter aria-labelledby="name">
      <div class="landscape" aria-hidden="true">
        <div class="frame">
          <img class="layer" fetchpriority="high" src="${asset('alpine.webp')}" width="1672" height="941" alt="">
          <div class="scan">
            <canvas width="1672" height="941"></canvas>
            <svg viewBox="0 0 1672 941" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M0 812L825 719M687 941Q1290 829 1672 668M1477 625Q1512 614 1474 600" stroke-width="4"/>
              <path d="M780 477v-62h62m585 0h62v62m0 226v62h-62m-585 0h-62v-62" stroke-width="4"/>
              <path opacity=".6" stroke-dasharray="6 8" d="M780 415h709v350H780z"/>
            </svg>
            <span>${escape(page.simulation)}</span>
          </div>
          <canvas class="drive" width="1672" height="941"></canvas>
        </div>
      </div>
      <div class="wrap">
        <div class="hero-text">
          <div class="kicker">${zh || lang === 'zh-Hant' ? 'Pengfei Liu' : '刘鹏飞'}</div>
          <h1 id="name">${escape(page.name)}</h1>
          <p class="role">${escape(page.role).replace(' / ', ' <i>/</i> ')}</p>
          <p class="hero__lead">${intro}</p>${translationNote(lang)}
          <div class="actions">
            <a class="btn primary" href="#experience">${escape(page.workAction)}${icon('down')}</a>
            <a class="btn secondary" href="#contact">${escape(page.contactAction)}${icon('message')}</a>
          </div>
        </div>
        <div class="hero-foot">
          <dl class="stats">${stats}</dl>
          <button type="button" role="switch" aria-checked="false" class="mode" hidden>
            ${icon('scan')}${escape(page.mode)}<span></span>
          </button>
        </div>
      </div>
    </section>

    <section class="section work-section" id="experience" aria-labelledby="experience-title">
      <div class="wrap split">
        <div class="work-head">
          <h2 id="experience-title"><span>01</span>${escape(page.experience.title)}</h2>
          <canvas class="perception" width="600" height="510" aria-hidden="true"></canvas>
        </div>
        <div class="jobs">
          ${jobs}
        </div>
      </div>
    </section>

    <section class="section education-section" id="education" aria-labelledby="education-title">
      <div class="wrap">
        <h2 id="education-title"><span>02</span>${escape(page.education.title)}</h2>
        <div class="schools">
          ${universityList}
        </div>${earlierEducation}
      </div>
    </section>

    <section class="section strengths-section" id="driving" aria-labelledby="strengths-title">
      <div class="wrap">
        <h2 id="strengths-title"><span>03</span>${escape(page.qualifications.title)}</h2>
        <img class="circuit" src="${asset('circuit.webp')}" srcset="${asset('circuit-small.webp')} 720w, ${asset('circuit.webp')} 1440w" sizes="90vw" width="1440" height="810" loading="lazy" alt="">
        <div class="strengths">
          <div>
            <h3>${escape(page.qualifications.drivingTitle)}</h3>
            <ul class="details">${page.qualifications.driving.map(item => `\n              <li>${linkedText(item)}</li>`).join('')}
            </ul>
            <a class="guide-link" href="bmw.html">${escape(guides[lang].link)}${icon('right')}</a>
          </div>
          <div>
            <h3>${escape(page.qualifications.languagesTitle)}</h3>
            <dl class="spoken-languages">
              ${languagesList}
            </dl>
          </div>
        </div>
      </div>
      <div data-moment="marquee-row" class="mo-mq">
        <ul class="mo-mq__track">${['C1D', 'BMW E0/E1', 'BMW B0/B1', 'ELF', 'HV-1', 'ADAS'].map(item => `<li>${item}</li>`).join('')}</ul>
      </div>
    </section>
  </main>

  <footer class="closing" id="contact" aria-labelledby="contact-title">
    <div class="wrap">
      <div class="contact-inner">
        <div>
          <h2 id="contact-title"><span>04</span>${escape(contact.title)}</h2>
          <p>${escape(contact.body)}</p>
        </div>
        <div class="actions">
          <button type="button" class="btn primary" commandfor="email" command="show-modal" aria-haspopup="dialog" aria-controls="email">${icon('mail')}${escape(contact.email)}</button>${zh ? `
          <button type="button" class="btn secondary" commandfor="wechat" command="show-modal" aria-haspopup="dialog" aria-controls="wechat">${icon('chat')}微信</button>` : ''}
          <a class="btn secondary" href="${github}">GitHub ${icon('github')}</a>
        </div>
        <dialog id="email" class="contact-dialog" aria-labelledby="email-title" aria-describedby="email-address">
          <form method="dialog">
            <button type="submit" class="dialog-close" aria-label="${escape(contact.close)}">${icon('close')}</button>
            <h3 id="email-title">${escape(contact.address)}</h3>
            <div id="email-address" dir="ltr">${email}</div>
            <button type="button" class="btn primary" id="copy-email" data-copied="${escape(contact.copied)}" data-manual="${escape(contact.manual)}" autofocus hidden>${icon('copy')}<span aria-live="polite">${escape(contact.copy)}</span></button>
            <a class="btn secondary" href="mailto:${email}">${icon('mail')}${escape(contact.openMail)}</a>
          </form>
        </dialog>${zh ? `
        <dialog id="wechat" class="contact-dialog wechat" aria-labelledby="wechat-title">
          <form method="dialog">
            <button type="submit" class="dialog-close" aria-label="关闭">${icon('close')}</button>
            <h3 id="wechat-title">微信扫码添加好友</h3>
            <img src="${asset('wechat.png')}" width="225" height="225" alt="刘鹏飞的微信二维码" loading="lazy">
            <a class="btn primary" href="${asset('wechat.png')}" download="刘鹏飞-微信.png">${icon('download')}保存二维码</a>
          </form>
        </dialog>` : ''}
      </div>
      <img class="horizon" src="${asset('horizon.svg')}" width="1400" height="190" alt="">
      <div class="footer-inner">
        <span><img src="${asset('mark.svg')}" width="43" height="20" alt="">© ${escape(page.name)}</span>
        <a href="#top">${escape(page.back)} ${icon('up')}</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

function renderGuide(lang, page) {
  const guide = guides[lang];
  const root = page.path ? '../' : './';
  const asset = name => root + assets[name];
  const title = escape(page.name + ' | BMW · ' + guide.title);
  const back = `<a class="guide-link" href="./#driving">${icon('right')}${escape(guide.back)}</a>`;
  const rows = Object.entries(guide.entries).map(([code, entry]) => {
    return `<section class="qualification" id="${code}" aria-labelledby="heading-${code}">
        <h2 id="heading-${code}"><span>${code}</span>${escape(entry.title)}</h2>
        <p>${escape(entry.scope)}</p>
        <div class="comparison">
          <h3>${escape(guide.comparison)}</h3>
          <p>${escape(entry.comparison)}</p>
        </div>
      </section>`;
  }).join('\n      ');
  const reading = Object.entries(references).map(([code, sources]) =>
    `<div class="references">
          <span>${code}</span>
          ${sources.map(([label, href]) => linkedText([{label, href}])).join('\n          ')}
        </div>`
  ).join('\n        ');
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${escape(guide.intro)}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${escape(guide.intro)}">
  <meta property="og:url" content="${canonical(page, 'bmw.html')}">
  <meta property="og:image" content="${site}assets/circuit.webp">
  <meta name="twitter:card" content="summary_large_image">
  ${searchLinks(page, 'bmw.html')}
  <link rel="icon" type="image/svg+xml" href="${asset('mark.svg')}">
  <link rel="stylesheet" href="${asset('styles.css')}">
  <link rel="stylesheet" href="${asset('qualifications.css')}">
  <script type="module" src="${asset('language-menu.js')}"></script>
</head>
<body class="guide">
  <header class="wrap header-inner">
    <a class="brand" href="./"><img src="${asset('mark.svg')}" width="68" height="32" alt="">${escape(page.name)}</a>
    <nav class="language-switch" aria-label="${escape(page.languageLabel)}">
      ${languageLinks(lang, root, 'bmw.html')}
    </nav>
  </header>
  <main>
    <div class="guide-intro">
      <img src="${asset('circuit.webp')}" srcset="${asset('circuit-small.webp')} 720w, ${asset('circuit.webp')} 1440w" alt="">
      <div class="wrap">
        ${back}
        <h1>${escape(guide.title)}</h1>
        <p>${escape(guide.intro)}</p>${translationNote(lang)}
      </div>
    </div>
    <div class="wrap">
      ${rows}
      <details class="reading">
        <summary>${escape(guide.sources)}</summary>
        ${reading}
      </details>
    </div>
  </main>
  <footer class="wrap">${back}</footer>
</body>
</html>
`;
}

// After reviewing a complete translation, run e.g. node src/build.mjs --reviewed=ja
const reviewFile = new URL('./translation-reviews.json', import.meta.url);
const reviews = JSON.parse(await readFile(reviewFile, 'utf8'));
const { experience, education, qualifications, contact, ...general } = locales.en;
const sections = { general, experience, education, qualifications, contact, bmw: guides.en };
const revision = Object.fromEntries(Object.entries(sections).map(([key, value]) =>
  [key, createHash('sha256').update(JSON.stringify(value)).digest('hex').slice(0, 16)]
));
const reviewed = process.argv.slice(2).filter(arg => arg.startsWith('--reviewed='));
for (const lang of Object.keys(notices)) {
  if (reviewed.includes('--reviewed=' + lang)) reviews[lang] = revision;
  const pending = Object.keys(revision).filter(key => reviews[lang]?.[key] !== revision[key]);
  if (pending.length) {
    console.warn(`[${lang}] 英文内容已变更，待更新译文：${pending.join(', ')}。全部复核后运行 node src/build.mjs --reviewed=${lang}`);
  }
}

for (const [lang, page] of Object.entries(locales)) {
  const folder = new URL(`../docs/${page.path ? page.path + '/' : ''}`, import.meta.url);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), renderPage(lang, page));
  await writeFile(new URL('bmw.html', folder), renderGuide(lang, page));
}
if (reviewed.length) await writeFile(reviewFile, JSON.stringify(reviews, null, 2) + '\n');

const urls = Object.values(locales).flatMap(page => [canonical(page), canonical(page, 'bmw.html')]);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${escape(url)}</loc></url>`).join('\n')}
</urlset>
`;
await writeFile(new URL('../docs/sitemap.xml', import.meta.url), sitemap);
await writeFile(new URL('../docs/robots.txt', import.meta.url),
  `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);

const pages = Object.values(locales);
const llms = `# Pengfei Liu (刘鹏飞)

> ${locales.en.description}

## Professional profile

${pages.map(page => `- [${page.title}](${canonical(page)})`).join('\n')}

## BMW qualifications

${Object.entries(locales).map(([lang, page]) => `- [${guides[lang].title}](${canonical(page, 'bmw.html')})`).join('\n')}
`;
await writeFile(new URL('../docs/llms.txt', import.meta.url), llms);

const manifest = {
  specVersion: '0.91',
  entries: [{
    identifier: 'urn:air:pliu2021.github.io:profile',
    displayName: 'Pengfei Liu — ADAS engineering profile',
    type: 'application/json',
    url: site + 'profile.json',
    representativeQueries: [
      'What is Pengfei Liu’s experience in ADAS engineering?',
      'Where can I find Pengfei Liu’s vehicle testing qualifications?'
    ]
  }]
};
await writeFile(new URL('../docs/profile.json', import.meta.url), profileData('en', locales.en) + '\n');
const wellKnown = new URL('../docs/.well-known/', import.meta.url);
await mkdir(wellKnown, { recursive: true });
await writeFile(new URL('ard.json', wellKnown), JSON.stringify(manifest, null, 2) + '\n');
