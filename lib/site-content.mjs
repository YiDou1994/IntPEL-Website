import {openings} from './opportunities.mjs';
import {publications} from './publications.mjs';
import {teamMembers} from './team-members.mjs';
import news from './news.json' with {type:'json'};

// Decorative planar winding, not a device layout.
function winding(){
 const turns=Array.from({length:6},(_,i)=>{
   const d=132-i*17;
   return `H${d-22} l22 22 V${d-22} l-22 22 H${22-d} l-22 -22 V${39-d} l22 -22`;
 }).join(' ');
 return `<svg class="winding" aria-hidden="true" viewBox="0 0 480 360" fill="none">
  <defs>
   <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#8095d7"/></pattern>
   <linearGradient id="trace" x2="1" y2="1"><stop stop-color="#f8d5a5"/><stop offset="1" stop-color="#ed996c"/></linearGradient>
  </defs>
  <rect width="480" height="360" fill="url(#grid)"/>
  <g transform="translate(240 178) scale(1 .72) rotate(-35)" stroke-linejoin="round">
   <path d="M-166 -166H166V166H-166Z M-166 166v18h332v-18 M166 184l14 -14v-336h-14" stroke="#92afff" stroke-width="2"/>
   <path d="M-195 -132 ${turns} H0V0" stroke="url(#trace)" stroke-width="10"/>
   <path d="M0 0V198" stroke="#cddaff" stroke-width="5" stroke-dasharray="7 7"/>
   <g fill="#152963" stroke="#ffdaad" stroke-width="7"><circle r="12"/><circle cx="-195" cy="-132" r="12"/><circle cy="198" r="12"/></g>
  </g>
 </svg>`;
}

function homePage(base){
 const highlights=[
   ['11517135','Embeddable inductors for 10 W converters operating at 40–50 MHz'],
   ['11516763','Hybrid planar inductors with thin-film magnetic cores']
 ];
 return `<div class="overview">
  <section class="intro">
   <div>
    <p class="eyebrow">Tyndall National Institute</p>
    <h1>Integrated Power Electronics Systems</h1>
    <p>At Tyndall National Institute in Cork, Ireland, we design smaller, more efficient power converters for applications ranging from AI data centres to wearable medical devices.</p>
    <div class="overview-links"><a href="${base}/research/">Research areas</a><a href="${base}/people/">People</a></div>
   </div>
   ${winding()}
  </section>
  <section class="overview-row"><h2>Towards zero-loss, zero-volume power electronics</h2>
   <p>We study how semiconductor switches, magnetic components and capacitors work together. By designing these components alongside their packaging and cooling systems, we aim to reduce both energy losses and converter size.</p>
  </section>
  <section class="overview-row">
   <div><h2>Research highlights</h2><a href="${base}/publications/">Publications</a></div>
   <div class="highlights">${highlights.map(([id,title])=>{
     const paper=publications.find(p=>p.url.endsWith('/'+id));
     return paper?`<article><p class="eyebrow">IEEE APEC ${paper.year}</p><h3><a href="${paper.url}">${title}</a></h3></article>`:'';
   }).join('')}</div>
  </section>
  <section class="overview-row">
   <div><h2>Latest news</h2><a href="${base}/news/">News</a></div>
   <div>${news.slice(0,3).map(item=>`<article class="brief"><span class="meta">${item.date}</span><h3><a href="${base}/news/">${item.title}</a></h3></article>`).join('')}</div>
  </section>
 </div>`;
}

export function siteContent(base=''){
const nav=[['Home',''],['Research','research'],['People','people'],['News','news'],['Publications','publications'],['Opportunities','opportunities']];
const header=`<div class="institution"><a href="https://www.tyndall.ie/">Tyndall National Institute</a></div><header><a class="wordmark" href="${base}/"><span>Integrated Power Electronics Systems</span></a><nav>${nav.map(([n,p])=>`<a href="${base}/${p}${p?'/':''}">${n}</a>`).join('')}</nav></header>`;
const footer=`<footer><div><b>Integrated Power Electronics Systems<br>Research Team</b><p>Integrated Power and Energy Systems Research Programme</p><p class="institution-address">Tyndall National Institute<br>Lee Maltings, Dyke Parade<br>Cork, Ireland<br>T12 R5CP</p></div><div><b>Contact</b><p>Yi Dou<br>Senior Researcher, PhD</p><a href="mailto:yi.dou@tyndall.ie">yi.dou@tyndall.ie</a><a href="tel:+353870018764">Tel: +353 87 001 8764</a></div><div><b>Institution</b><a href="https://www.tyndall.ie/">Tyndall National Institute</a><a href="https://www.ucc.ie/">University College Cork</a></div><div class="brand-signoff"><a class="brand-primary" href="https://www.tyndall.ie/" aria-label="Tyndall National Institute"><img src="${base}/brands/tyndall-logo.png" alt="Tyndall"></a><div class="founding-partners"><span>Founding partners</span><div><a href="https://www.gov.ie/" aria-label="Government of Ireland"><img src="${base}/brands/government-of-ireland.svg" alt="Government of Ireland"></a><a href="https://www.ucc.ie/" aria-label="University College Cork"><img src="${base}/brands/ucc-logo.png" alt="UCC – University College Cork"></a></div></div></div><small>© 2026 Integrated Power Electronics Systems Research Team</small></footer>`;
const years=[...new Set(publications.map(p=>p.year))].sort((a,b)=>b-a);
const pages={
'':homePage(base),
research:`<div class="content"><div class="page-title"><h1>Research</h1><p class="research-vision">Towards zero-loss, zero-volume power electronics</p></div><h2>Research areas</h2><div class="indexed">${[['Power devices and passive components','We characterise wide- and ultra-wide-bandgap power switches, develop magnetic components and capacitors, and optimise control strategies and power management integrated circuits (PMICs).'],['System integration and packaging','We design packages that limit parasitic effects and manage heat by integrating power devices, passive components and cooling structures.'],['Modelling, optimisation and design','We combine physics-based and data-driven models with virtual prototyping and multi-objective optimisation to explore trade-offs between size and efficiency.']].map((a,i)=>`<section><span>0${i+1}</span><div><h3>${a[0]}</h3><p>${a[1]}</p></div></section>`).join('')}</div><h2>Applications</h2><div class="application-list">${[['AI data-centre power delivery','High-current, fast-transient voltage regulation from rack-level conversion to processor point-of-load.'],['Co-packaged silicon photonics','Compact, low-noise power conversion integrated alongside electronic and photonic chiplets.'],['Edge AI hardware','Miniaturised, energy-efficient power management for distributed sensing and computing.'],['Aerospace electrical systems','Lightweight, high-density and high-reliability conversion for harsh operating environments.'],['Biomedical electronics','Miniaturised, low-noise and safe power delivery for wearable and implantable systems.'],['Industrial electrification','High-efficiency conversion and integrated power modules for automation and distributed energy systems.']].map(a=>`<p><strong>${a[0]}</strong><span>${a[1]}</span></p>`).join('')}</div><h2>Research projects</h2><div class="project-list"><article><h3><a href="https://www.tyndall.ie/projects/fames-pilot-line-2/">FAMES Pilot Line</a></h3><p>Integrated magnetics, high-density capacitors and PMIC integration for advanced FD-SOI and 3D power delivery.</p></article><article><h3><a href="https://www.tyndall.ie/rinn-semiconductors/">Rinn Semiconductors</a></h3><p>Heterogeneous integration, chiplet architectures and advanced packaging from materials to system-level applications.</p></article></div></div>`,
people:`<div class="content"><div class="page-title"><h1>People</h1></div><div class="person"><img class="person-photo yi-portrait" src="${base}/people/yi-dou-portrait-v2.jpeg" alt="Yi Dou"><div><h2>Yi Dou</h2><p class="meta">Senior Researcher<br>PhD, Technical University of Denmark</p><p><strong>Research focus</strong></p><p>Integrated power electronics, high-frequency conversion, advanced magnetics and power-supply-on-chip systems.</p><a href="mailto:yi.dou@tyndall.ie">yi.dou@tyndall.ie</a><a href="https://research.ucc.ie/en/persons/yi-dou/">UCC profile</a></div></div><h2>Team members</h2><div class="member-list">${teamMembers.map(m=>`<article class="member-row"><h3><a href="${base}/people/${m.slug}/">${m.name}</a></h3><p class="member-role">${m.role}</p>${m.focus?`<div class="member-focus"><p class="focus-label">Research focus</p><p>${m.focus}</p></div>`:''}<a class="member-linkedin" href="${m.linkedin}">LinkedIn</a></article>`).join('')}</div><h2>Director of Integrated Power and Energy Systems Research Programme</h2><div class="person"><img class="person-photo" src="${base}/people/cian-omathuna.jpg" alt="Professor Cian Ó Mathúna"><div><h2 id="cian-omathuna">Professor Cian Ó Mathúna</h2><p class="meta">IEEE Fellow</p><p><strong>Research focus</strong></p><p>Integrated power systems, magnetics-on-silicon, power supply on chip and technology translation.</p><a href="https://www.tyndall.ie/people/cian-omathuna/">Tyndall profile</a></div></div></div>`,
publications:`<div class="content"><div class="page-title"><h1>Publications</h1></div><p>Our team’s publications at Tyndall National Institute.</p>${years.length>1?`<nav class="year-menu" aria-label="Publication years">${years.map(year=>`<a href="#year-${year}">${year}</a>`).join('')}</nav>`:""}${years.map(year=>`<section class="publication-year" id="year-${year}"><h2>${year}</h2><div class="publication-list">${publications.filter(p=>p.year===year).map((p,i)=>`<article><span>${String(i+1).padStart(2,'0')}</span><div><h3><a href="${p.url}">${p.title}</a></h3><p class="publication-authors">${p.authors.map(name=>{const member=teamMembers.find(m=>m.name===name || (name==='Raúl Henares' && m.slug==='raul-henares-vargas'));const path=name==='Yi Dou'?'people/':name==='Cian Ó Mathúna'?'people/#cian-omathuna':member?'people/'+member.slug+'/':null;return path?`<a href="${base}/${path}">${name}</a>`:name;}).join(', ')}</p><p class="publication-venue">${p.venue}, pp. ${p.pages}.</p></div></article>`).join('')}</div></section>`).join('')}<p>For earlier publications, please visit Yi Dou's Google Scholar profile.</p><a class="document-link" href="https://scholar.google.com/citations?user=LrU0d14AAAAJ&hl=en&oi=ao">Yi Dou on Google Scholar</a></div>`,
opportunities:`<div class="content"><div class="page-title"><h1>Opportunities</h1></div><h2>Currently available positions</h2><ul class="openings-list">${openings.map(o=>`<li><span class="opening-count">${o.count}</span><span>${o.label}</span></li>`).join('')}</ul><h2>Research enquiries</h2><p>Prospective students and researchers interested in power electronics may contact Yi Dou with a curriculum vitae and a short description of their research interests.</p><a class="document-link" href="mailto:yi.dou@tyndall.ie">Contact Yi Dou</a></div>`,};

pages.news = '<div class="content"><div class="page-title"><h1>News</h1><p>Team activities and research updates.</p></div><div class="news-list">'+news.map(item=>`<article><p class="meta">${item.date}</p><h2>${item.title}</h2><p>${item.body}</p><a href="${item.source}">${item.sourceLabel || 'Read on LinkedIn'}</a></article>`).join('')+'</div></div>';

for(const m of teamMembers){
 pages['people/'+m.slug]=`<article class="content member-profile"><a class="back-link" href="${base}/people/">Back to People</a><div class="page-title"><h1>${m.name}</h1><p>${m.role}</p></div><div class="profile-body"><img class="profile-portrait" src="${base}/people/${m.slug}.png" alt="${m.name}" width="200" height="200"><div>${m.focus?`<h2>Research focus</h2><p>${m.focus}</p>`:''}${m.biography?`<h2>About</h2><p>${m.biography}</p>`:''}${m.experience?`<h2>Experience</h2><p>${m.experience}</p>`:''}${m.education?`<h2>Education</h2><p>${m.education}</p>`:''}<div class="profile-links"><a href="${m.linkedin}">LinkedIn</a>${m.source?`<a href="${m.source}">${m.sourceLabel}</a>`:''}</div></div></div></article>`;
}
return {header,footer,pages,nav};
}
