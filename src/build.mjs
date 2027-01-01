import { createHash } from 'node:crypto';
import { readFileSync, statSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { viewerLabels } from './bus3d/ui.mjs';
import { icon } from './icons.mjs';
import { locales } from './content.mjs';
import { guides, references } from './qualifications.mjs';
import { resumeUI } from './resume/ui.mjs';

const site = 'https://pliu2021.github.io/';
const email = 'liupengfei.career@icloud.com';
const github = 'https://github.com/pliu2021';
const languages = { 'zh-CN': '中文', en: 'EN', fr: 'FR', ja: 'JA', de: 'DE', es: 'ES', 'zh-Hant': '繁', it: 'IT', sv: 'SV' };
const anchors = ['top', 'experience', 'education', 'driving', 'contact'];
// The CV exists in Chinese, English and French only. Other locales link to the English CV.
const resumeLocales = ['zh-CN', 'en', 'fr'];
const resumes = Object.fromEntries(resumeLocales.map(lang =>
  [lang, JSON.parse(readFileSync(new URL(`./resume/${lang}.json`, import.meta.url), 'utf8'))]
));
const resumeAssets = resumeLocales.flatMap(lang => [
  `resume/${lang}.css`,
  `resume/files/${resumeUI[lang].pdf}`
]);
// Show the transfer size of the model, including external glTF buffers and textures.
function projectModel(file) {
  const url = new URL(`../docs/assets/${file}`, import.meta.url);
  let bytes = statSync(url).size;
  if (file.endsWith('.gltf')) {
    const { buffers, images } = JSON.parse(readFileSync(url, 'utf8'));
    for (const { uri } of [...buffers, ...images]) bytes += statSync(new URL(uri, url)).size;
  }
  return { file, poster: file.replace(/[^/]+$/, 'poster.webp'), mb: bytes / 1e6 };
}
const projectModels = {
  bus: projectModel('bus3d/hydrogen-bus.glb'),
  truck: projectModel('truck3d/efuel-truck.glb'),
  car: projectModel('car3d/peugeot208.gltf')
};
const assets = Object.fromEntries(await Promise.all(
  [
    'mark.svg', 'styles.css', 'qualifications.css', 'glass.js', 'language.js', 'language-menu.js', 'perception.js',
    'hero-road-av1.mp4', 'hero-road-h264.mp4', 'hero-road-720-av1.mp4', 'hero-road-720-h264.mp4',
    'hero-road-poster.webp', 'circuit.webp', 'circuit-small.webp', 'education-graduation.webp', 'education-graduation-small.webp', 'horizon.svg', 'wechat.png',
    'moment.js', 'moment.css', 'bus3d/viewer.js',
    ...Object.values(projectModels).flatMap(({ file, poster }) => [file, poster]),
    'resume/resume.css', 'resume/page.css', 'resume/resume.js',
    'resume/img/portrait.jpg', 'resume/img/logo-arrk.svg', 'resume/img/logo-renault.svg',
    'resume/img/logo-orange.svg', 'resume/img/logo-mercedes.webp', 'resume/img/wechat-qr.webp',
    ...resumeAssets
  ].map(async name => {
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

// Resume sheet markup follows the CV site template (resume/scripts/template.cjs)
// so the three existing locales stay identical to their A4 PDFs.
const resumeKeep = /(?:黑河|冬测|红绿灯启停|并编写|用户手册|缺陷管理|交付经验|驾驶|电动车|数据分析|测试用例规格|测试设计规格|效率与准确性|软件部署|工作语言|启停|单车型|闭环|高压作业资质|性能指标|准确性|测试计划|正式咨询|团队|使用|数据查询|按计划推进|全法语|BMW M|V-model|e-Fuel|GT-Suite|Diplôme d’Ingénieur|ELF \/ HV-1|E0 \/ E1|B0 \/ B1|\d{4}\.\d\d–\d{4}\.\d\d|\d{4}–\d{4}|\d+ (?:万公里|万余个|余条|余个|款|人|个|天|周|米|年|万|公里))/gu;
const resumeLogos = {
  ARRK_Engineering: 'resume/img/logo-arrk.svg',
  Renault: 'resume/img/logo-renault.svg',
  Orange: 'resume/img/logo-orange.svg',
  'Mercedes-Benz': 'resume/img/logo-mercedes.webp'
};
const resumePin = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M8 15c-1.6-2-5.3-5.8-5.3-9A5.3 5.3 0 0 1 13.3 6c0 3.2-3.7 7-5.3 9Z"/><circle cx="8" cy="6" r="1.85"/></svg>';

function resumeEscape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function resumeText(value) {
  return resumeEscape(value).replace(resumeKeep, match => `<span class="keep">${match}</span>`);
}

function resumePoint(value, emphasis) {
  const sep = value.includes('：') ? '：' : ':';
  const index = value.indexOf(sep);
  if (!emphasis || index <= 0) return resumeText(value);
  if (sep === '：') return `<strong>${resumeText(value.slice(0, index))}</strong>${resumeText(value.slice(index))}`;
  return `<strong>${resumeText(value.slice(0, index + 1))}</strong>${resumeText(value.slice(index + 1))}`;
}

function resumeEntry(entry, asset) {
  const employer = Boolean(entry.logo);
  const primary = entry.logo === 'ARRK_Engineering';
  if (employer && !resumeLogos[entry.logo]) throw new Error('Unknown resume logo: ' + entry.logo);
  const title = `<h3 class="entry-title">${employer ? `<img class="brand ${entry.logo}" alt="" src="${asset(resumeLogos[entry.logo])}">` : ''}${resumeText(entry.title)}</h3>`;
  const place = entry.location ? `<span class="location">${resumePin}${resumeEscape(entry.location)}</span>` : '';
  const head = `<div class="entry-head">${[title, place, `<time>${resumeEscape(entry.date)}</time>`].filter(Boolean).join(' ')}</div>`;
  const detail = entry.client ? `<div class="client">${resumeText(entry.client)}</div>`
    : entry.degree ? `<div class="degree">${resumeText(entry.degree)}</div>` : '';
  if (entry.points.length === 1 && typeof entry.points[0] === 'string') {
    return `<article>${head}${detail}<p class="description">${resumePoint(entry.points[0], primary)}</p></article>`;
  }
  const list = entry.points.map(point => typeof point === 'string'
    ? `<li>${resumePoint(point, primary)}</li>`
    : `<li class="module"><strong>${resumeText(point.label)}</strong><div>${point.items.map(item => `<div>${resumePoint(item, true)}</div>`).join('')}</div></li>`
  ).join('');
  return `<article${primary ? ' class="primary"' : ''}>${head}${detail}<ul>${list}</ul></article>`;
}

function resumeContacts(contact, ui, asset) {
  const link = (url, caption) => `<a href="${resumeEscape(url)}">${resumeText(caption)}</a>`;
  const field = (text, format) => {
    const sep = text.includes('：') ? '：' : ':';
    const index = text.indexOf(sep) + sep.length;
    return `<div class="contact"><strong>${resumeEscape(text.slice(0, index))}</strong><div class="value">${format(text.slice(index).trim())}</div></div>`;
  };
  return field(contact.phone, value =>
    link('tel:' + value.replaceAll(' ', ''), value) +
    (contact.phone2 ? ' ' + link('tel:' + contact.phone2.replaceAll(' ', ''), contact.phone2) : '')) +
    field(contact.email, value => link('mailto:' + value, value)) +
    (contact.wechat ? field(contact.wechat, value =>
      `${resumeText(value)}<img class="qr" alt="${resumeEscape(ui.qrAlt)}" src="${asset('resume/img/wechat-qr.webp')}" width="736" height="736">`) : '') +
    field(contact.homepage, value =>
      `<div class="homepage">${link(value, value)}</div>` +
      (contact.backup ? `<div class="backup">${link(contact.backup.url, contact.backup.url)}<small> ${resumeEscape(contact.backup.label)}</small></div>` : ''));
}

function resumeCredential(item) {
  const detail = line => {
    const parts = line.split('　');
    if (parts.length === 1) return `<div class="detail">${resumeText(line)}</div>`;
    return `<div class="detail"><span class="grade">${resumeText(parts[0])}</span> ${resumeText(parts[1])}</div>`;
  };
  return `<div class="credential"><strong>${resumeEscape(item.label)}</strong>${item.details.map(detail).join('')}</div>`;
}

function renderResumeSheet(lang, asset) {
  const data = resumes[lang];
  const ui = resumeUI[lang];
  const header = `<header><img class="portrait" src="${asset('resume/img/portrait.jpg')}" alt="${resumeEscape(ui.portraitAlt)}" width="384" height="384"><div><h1>${resumeEscape(data.name)}</h1><p>${resumeEscape(data.role)}</p></div></header>`;
  const main = header +
    `<section class="intro"><h2>${resumeEscape(data.intro.title)}</h2><p>${resumeText(data.intro.text)}</p></section>` +
    [...data.history, data.education].map(group =>
      `<section class="${group === data.education ? 'education' : 'history'}"><h2>${resumeEscape(group.title)}</h2>${group.entries.map(entry => resumeEntry(entry, asset)).join('')}</section>`
    ).join('');
  const languages = data.languages.items.map(item => {
    const body = resumePoint(item, true);
    return `<p>${lang === 'zh-CN' ? body.replace('，', '，<br>') : body}</p>`;
  }).join('');
  const aside = `<section class="contacts"><h2>${resumeEscape(data.contactTitle)}</h2>${resumeContacts(data.contact, ui, asset)}</section>` +
    `<section class="languages"><h2>${resumeEscape(data.languages.title)}</h2>${languages}</section>` +
    `<section class="driving"><h2>${resumeEscape(data.driving.title)}</h2>${data.driving.items.map(resumeCredential).join('')}</section>`;
  return `<article class="sheet" id="resume" tabindex="-1" aria-label="${resumeEscape(ui.resumeLabel)}"><main>${main}</main><aside>${aside}</aside></article>`;
}

// Language menu on CV pages: only the three languages that have a CV.
function resumeLanguageMenu(lang, root, ui) {
  return resumeLocales.map(code => {
    const locale = locales[code];
    const href = (locale.path ? root + locale.path + '/' : root) + 'resume.html';
    const current = lang === code;
    const native = code === 'zh-CN' ? '中文' : locale.localeName;
    return `<a class="lang-option${current ? ' is-active' : ''}" href="${href}" lang="${code}" hreflang="${code}"${current ? ' aria-current="page"' : ''}>
            <span class="lang-copy"><span class="lang-native">${escape(native)}</span><span class="lang-desc">${escape(ui.langDescs[code])}</span></span>${current ? icon('check') : ''}
          </a>`;
  }).join('\n          ');
}

function resumeSearchLinks(page) {
  const versions = { ...Object.fromEntries(resumeLocales.map(code => [code, locales[code]])), 'x-default': locales['zh-CN'] };
  return [
    `<link rel="canonical" href="${canonical(page, 'resume.html')}">`,
    ...Object.entries(versions).map(([code, locale]) =>
      `<link rel="alternate" hreflang="${code}" href="${canonical(locale, 'resume.html')}">`
    )
  ].join('\n  ');
}

// feDisplacementMap offsets each axis by scale * (channel - 0.5).
function glassPane(name, scale) {
  return `<div class="${name}-glass" data-glass-lens aria-hidden="true">
        <svg width="0" height="0">
          <filter id="${name}-lens" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
            <feImage preserveAspectRatio="none" result="normals"/>
            <feDisplacementMap in="SourceGraphic" in2="normals" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        </svg>
      </div>`;
}

function renderResume(lang, page) {
  const root = page.path ? '../' : './';
  const asset = name => root + assets[name];
  const ui = resumeUI[lang];
  const locale = locales[lang];
  const title = escape(ui.title);
  const currentLanguage = lang === 'zh-CN' ? '中文'
    : `<span class="full">${locale.localeName}</span><span class="short">${languages[lang]}</span>`;
  const chevron = icon('chevron').replace('class="icon"', 'class="icon chevron"');
  const saveLabel = ui.saveShort
    ? `<span class="label-full">${escape(ui.save)}</span><span class="label-short" aria-hidden="true">${escape(ui.saveShort)}</span>`
    : `<span>${escape(ui.save)}</span>`;
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${title}</title>
  <meta name="description" content="${escape(ui.description)}">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#0c0e11">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${escape(ui.description)}">
  <meta property="og:url" content="${canonical(page, 'resume.html')}">
  <meta property="og:image" content="${site}assets/resume/img/portrait.jpg">
  <meta name="twitter:card" content="summary">
  ${resumeSearchLinks(page)}
  <link rel="icon" type="image/svg+xml" href="${asset('mark.svg')}">
  <link rel="preload" href="${root}assets/resume/fonts/${lang}/roboto-var.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${root}assets/resume/fonts/${lang}/puhui-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${asset('styles.css')}">
  <link rel="stylesheet" href="${asset('resume/resume.css')}">
  <link rel="stylesheet" href="${asset(`resume/${lang}.css`)}">
  <link rel="stylesheet" href="${asset('resume/page.css')}">
  <script type="module" src="${asset('language-menu.js')}"></script>
  <script type="module" src="${asset('glass.js')}"></script>
  <script type="module" src="${asset('resume/resume.js')}"></script>
</head>
<body class="resume-page">
  <a class="skip-link" href="#resume">${escape(ui.skip)}</a>
  <div class="floating-actions" role="group" aria-label="${escape(ui.actionsLabel)}">
    ${glassPane('resume', 2)}
    <a class="glass-btn back-btn" href="./#contact" aria-label="${escape(ui.back)}" title="${escape(ui.back)}">${icon('right')}<span>${escape(ui.backText)}</span></a>
    <details class="lang-switch">
      <summary class="glass-btn lang-trigger" aria-label="${escape(ui.langSwitch + locale.localeName)}" title="${escape(ui.langSwitch + locale.localeName)}">${icon('globe')}<span class="lang-current">${currentLanguage}</span>${chevron}</summary>
      <nav class="lang-menu" aria-label="${escape(ui.langMenu)}">
          ${resumeLanguageMenu(lang, root, ui)}
      </nav>
    </details>
    <button type="button" class="glass-btn" id="print-btn" title="${escape(ui.printHint)}">${icon('print')}<span>${escape(ui.print)}</span></button>
    <a class="glass-btn${ui.saveShort ? ' has-short' : ''}" id="save-pdf-btn" href="${asset('resume/files/' + ui.pdf)}" download="${escape(ui.download)}" type="application/pdf" aria-label="${escape(ui.save)}" title="${escape(ui.saveHint)}">${icon('download')}${saveLabel}</a>
  </div>
  <div class="page-stage">
    ${renderResumeSheet(lang, asset)}
  </div>
</body>
</html>
`;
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
  const resumeLink = resumes[lang]
    ? `<a class="btn secondary" href="resume.html">${icon('file')}${escape(contact.resume)}</a>`
    : `<a class="btn secondary" href="../en/resume.html" hreflang="en">${icon('file')}${escape(contact.resume)}</a>`;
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
  const ui = viewerLabels(lang);
  const modelSize = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 });
  const universityList = schools.map(school => {
    const programs = school.programs.map(({ degree, date, detail, tracks, activities }) => {
      const description = tracks
        ? tracks.map(([title, text]) => `<div class="track"><h5>${escape(title)}</h5><p>${escape(text)}</p></div>`).join('\n              ')
        : `<p>${escape(detail)}</p>`;
      return `<div class="program">
              <h4>${escape(degree).replace(/(｜| \| )(.+)$/, '<span class="degree-divider">$1</span><span class="degree-track">$2</span>')}</h4>
              <p class="program-date">${escape(date)}</p>
              ${description}${activities ? `
              <ul class="activities">
                ${activities.map(item => `<li>${linkedText(item)}</li>`).join('\n                ')}
              </ul>` : ''}
            </div>`;
    }).join('\n            ');
    const projects = school.projects?.map(([symbol, name, summary]) => {
      const model = projectModels[symbol];
      const size = model && `${modelSize.format(model.mb)} MB`;
      const title = model
        ? `<button type="button" class="project-trigger" data-project-model-open data-model="${asset(model.file)}" data-poster="${asset(model.poster)}" data-size="${size}" aria-haspopup="dialog" aria-controls="project-model" aria-label="${escape(name)} · ${ui.view} · ${size}"><span class="project-name">${escape(name)}</span>${icon('right')}</button>`
        : escape(name);
      return `<li class="project${model ? ' project--interactive' : ''}">
              ${icon(symbol)}
              <div><h5>${title}</h5><p>${escape(summary)}</p></div>
            </li>`;
    }).join('\n            ');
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
  <meta property="og:image" content="${site}assets/hero-road-poster.webp">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="${asset('mark.svg')}">
  <link rel="preload" href="${root}assets/fonts/pliu-saira.ttf" as="font" type="font/ttf" crossorigin>
  <link rel="stylesheet" href="${asset('styles.css')}">
  <link rel="stylesheet" href="${asset('moment.css')}">
  <noscript><style>.header-inner .menu { display: none }</style></noscript>
  <script type="module" src="${asset('glass.js')}"></script>
  <script type="module" src="${asset('language.js')}" data-demo="${asset('perception.js')}" data-marquee="${asset('moment.js')}"></script>
  <script type="module" src="${asset('language-menu.js')}"></script>
</head>
<body id="top">
  <header class="nav">
    <div class="wrap header-inner">
      ${glassPane('nav', 36)}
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
    <section class="hero hero--film" data-enter aria-labelledby="name">
      <div class="landscape" aria-hidden="true">
        <div class="frame cinematic-frame">
          <div class="film-layer">
            <img class="film-poster" fetchpriority="high" src="${asset('hero-road-poster.webp')}" width="1920" height="1080" alt="">
            <video class="film-video" width="1920" height="1080" muted loop playsinline preload="none" disablepictureinpicture tabindex="-1" aria-hidden="true"
              data-av1="${asset('hero-road-av1.mp4')}" data-h264="${asset('hero-road-h264.mp4')}"
              data-small-av1="${asset('hero-road-720-av1.mp4')}" data-small-h264="${asset('hero-road-720-h264.mp4')}"></video>
          </div>
        </div>
      </div>
      <div class="wrap">
        <div class="hero-text">
          <div class="kicker">${zh || lang === 'zh-Hant' ? 'Pengfei Liu' : '刘鹏飞'}</div>
          <h1 id="name">${escape(page.name)}</h1>
          <p class="role">${escape(page.role).replace(' / ', ' <i>/</i> ')}</p>
          <p class="hero__lead">${intro}</p>${translationNote(lang)}
          <div class="actions">
            <a class="btn primary" href="#contact">${escape(page.contactAction)}${icon('message')}</a>
            <a class="btn secondary" href="#experience">${escape(page.workAction)}${icon('down')}</a>
          </div>
        </div>
        <div class="hero-foot">
          <dl class="stats">${stats}</dl>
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
      <img class="education-background" src="${asset('education-graduation.webp')}" srcset="${asset('education-graduation-small.webp')} 720w, ${asset('education-graduation.webp')} 1440w" sizes="(max-width: 760px) 100vw, 100vw" width="1440" height="810" loading="lazy" decoding="async" alt="">
      <div class="education-title-band">
        <div class="wrap"><h2 id="education-title"><span>02</span>${escape(page.education.title)}</h2></div>
      </div>
      <div class="wrap">
        <div class="schools">
          ${universityList}
        </div>${earlierEducation}
      </div>
      <dialog id="project-model" class="model-dialog" aria-labelledby="model-title" data-viewer="${asset('bus3d/viewer.js')}" data-state="idle">
        <header class="model-header">
          ${icon('cube')}<h3 id="model-title"></h3>
          <form method="dialog"><button class="dialog-close" type="submit" aria-label="${escape(contact.close)}" autofocus>${icon('close')}</button></form>
        </header>
        <div class="model-stage">
          <img class="model-poster" alt="" width="1224" height="688">
          <canvas aria-labelledby="model-title" aria-describedby="model-hint" tabindex="0"></canvas>
        </div>
        <div class="model-footer">
          <div class="model-loading" role="status">${ui.loading}<span class="model-size"></span>
            <progress aria-label="${ui.loading}"></progress>
          </div>
          <div class="model-fallback">
            <span role="alert" data-render-error="${ui.renderError}" data-webgl-error="${ui.webglError}" data-module-error="${ui.moduleError}"></span>
            <button type="button" class="model-retry">${icon('reset')}${ui.retry}</button>
          </div>
          <div class="model-controls">
            <span id="model-hint">${ui.hint}</span>
            <div class="model-tools">
              ${['zoomOut', 'zoomIn', 'reset'].map(action => `<button type="button" data-action="${action}" aria-label="${ui[action]}" title="${ui[action]}">${icon(action)}</button>`).join('')}
            </div>
          </div>
        </div>
      </dialog>
    </section>

    <section class="section strengths-section" id="driving" aria-labelledby="strengths-title">
      <div class="section-masthead section-masthead--driving">
        <img class="section-masthead__image" src="${asset('circuit.webp')}" srcset="${asset('circuit-small.webp')} 720w, ${asset('circuit.webp')} 1440w" sizes="(max-width: 760px) 100vw, 76vw" width="1920" height="1080" loading="lazy" decoding="async" alt="">
        <div class="wrap"><h2 id="strengths-title"><span>03</span>${escape(page.qualifications.title)}</h2></div>
      </div>
      <div class="wrap">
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
          ${resumeLink}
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
  if (resumes[lang]) await writeFile(new URL('resume.html', folder), renderResume(lang, page));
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
