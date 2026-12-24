import {openings} from './opportunities.mjs';
import {publications} from './publications.mjs';
import {teamMembers} from './team-members.mjs';
import news from './news.json' with {type:'json'};

function projectEntries(base){
 return `<article><h3><a href="https://www.tyndall.ie/projects/fames-pilot-line-2/"><img class="project-mark" src="${base}/brands/fames.png" width="1500" height="1062" alt="">FAMES Pilot Line</a></h3><p>Our team models and designs on-silicon magnetic components for the FAMES Pilot Line and investigates their integration with power management circuits.</p></article>
<article>
  <svg width="0" height="0" aria-hidden="true" style="position:absolute">
    <defs>
      <!-- Recover the teal mark's coverage from the black-backed source without redrawing the lettering. -->
      <filter id="rinn-on-white" color-interpolation-filters="sRGB">
        <feColorMatrix type="matrix" values="0 0 0 0 0
                                             0 0 0 0 0.615686
                                             0 0 0 0 0.533333
                                             0 1.666667 0 0 -0.02"/>
      </filter>
    </defs>
  </svg>
  <h3><a href="https://www.tyndall.ie/rinn-semiconductors/"><img class="project-mark rinn-mark" src="${base}/brands/rinn.png" width="1000" height="627" alt="">Rinn Semiconductors</a></h3><p>We contribute to Rinn Semiconductors through research on heterogeneous integration and advanced packaging for power delivery in chiplet-based systems.</p></article>`;
}

function homePage(base){
 const highlights=[
   ['11517135','Embeddable inductors for 10 W converters operating at 40–50 MHz'],
   ['11516763','Hybrid planar inductors with thin-film magnetic cores']
 ];
 return `<div class="overview">
  <section class="intro">
   <div>
    <p class="eyebrow">Tyndall National Institute at University College Cork</p>
    <h1>Integrated Power Electronics Systems</h1>
    <p>We develop high-efficiency, high-power-density converters through heterogeneous integration of discrete power switches, power management ICs (PMICs) and advanced passives. We optimise designs using mathematical models and validate them experimentally.</p>
    <div class="overview-links"><a href="${base}/research/">Research thrusts</a><a href="${base}/people/">People</a></div>
   </div>
   <figure class="module-figure">
    <img src="${base}/silicon-integration.webp" width="1774" height="887" fetchpriority="high" alt="Bare PMIC die and two stripline inductors on a silicon interposer above a patterned wafer.">
    <figcaption>Heterogeneous integration on silicon · AI-generated concept illustration</figcaption>
   </figure>
  </section>
  <section class="overview-row">
   <h2>Research projects</h2>
   <div class="highlights featured-projects">${projectEntries(base)}</div>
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
   <div>${news.slice(0,4).map((item,i)=>`<article class="brief"><span class="meta">${item.date}</span><h3><a href="${base}/news/#update-${i}">${item.title}</a></h3></article>`).join('')}</div>
  </section>
 </div>`;
}

function memberName(m){
 return m.degree ? `${m.name}, ${m.degree}` : m.name;
}
function memberRole(m){
 return m.joined ? `<span>${m.role}</span> · <span>${m.joined}</span>` : m.role;
}

export function siteContent(base=''){
const nav=[['Home',''],['Research','research'],['People','people'],['News','news'],['Publications','publications'],['Opportunities','opportunities']];
const header=`<div class="institution"><a href="https://www.tyndall.ie/">Tyndall National Institute</a></div><header><a class="wordmark" href="${base}/"><span>Integrated Power Electronics Systems</span></a><nav>${nav.map(([n,p])=>`<a href="${base}/${p}${p?'/':''}">${n}</a>`).join('')}</nav></header>`;
const footer=`<footer><div><b>Integrated Power Electronics Systems<br>Research Team</b><p>Integrated Power and Energy Systems Research Programme</p><p class="institution-address">Tyndall National Institute<br>University College Cork<br>Lee Maltings, Dyke Parade<br>Cork, Ireland<br>T12 R5CP</p></div><div><b>Contact</b><p>Yi Dou<br>Senior Researcher, PhD</p><a href="mailto:yi.dou@tyndall.ie">yi.dou@tyndall.ie</a><a href="tel:+353870018764">Tel: +353 87 001 8764</a></div><div><b>Institution</b><a href="https://www.tyndall.ie/">Tyndall National Institute</a><a href="https://www.ucc.ie/">University College Cork</a></div><div class="brand-signoff"><a class="brand-primary" href="https://www.tyndall.ie/" aria-label="Tyndall National Institute"><img src="${base}/brands/tyndall-logo.png" alt="Tyndall"></a><div class="founding-partners"><span>Founding partners</span><div><a href="https://www.gov.ie/" aria-label="Government of Ireland"><img src="${base}/brands/government-of-ireland.svg" alt="Government of Ireland"></a><a href="https://www.ucc.ie/" aria-label="University College Cork"><img src="${base}/brands/ucc-logo.png" alt="UCC – University College Cork"></a></div></div></div><small>© 2026 Integrated Power Electronics Systems Research Team</small></footer>`;
const years=[...new Set(publications.map(p=>p.year))].sort((a,b)=>b-a);
const pages={
'':homePage(base),
research:`<div class="content"><div class="page-title"><h1>Research</h1><p class="research-vision">Towards zero-loss, zero-volume power electronics</p></div><h2>Research thrusts</h2><div class="indexed">${[['Power devices, PMICs and advanced passives','We characterise discrete power switches, including wide- and ultra-wide-bandgap devices, and investigate their interaction with power management integrated circuits (PMICs). We study how the geometry and materials of integrated inductors and capacitors affect loss and energy storage at high switching frequencies.'],['Advanced heterogeneous integration and packaging','We investigate the heterogeneous integration of PMICs, power devices and passive components on silicon interposers. We examine how interconnect geometry and thermal paths affect parasitic impedance and heat dissipation in chiplet-based power delivery systems.'],['Mathematical modelling, optimisation and experimental validation','We combine physics-based and data-driven models to predict converter losses and thermal performance. Multi-objective optimisation identifies trade-offs between efficiency and power density. We test these predictions against measurements on prototype converters.']].map((a,i)=>`<section><span>0${i+1}</span><div><h3>${a[0]}</h3><p>${a[1]}</p></div></section>`).join('')}</div><h2>Applications</h2><div class="application-list">${[['AI data-centre power delivery','High-current, fast-transient voltage regulation from rack-level conversion to processor point-of-load.'],['Co-packaged silicon photonics','Compact, low-noise power conversion integrated alongside electronic and photonic chiplets.'],['Edge AI hardware','Miniaturised, energy-efficient power management for distributed sensing and computing.'],['Industrial electrification','High-efficiency conversion and integrated power modules for automation and distributed energy systems.']].map(a=>`<p><strong>${a[0]}</strong><span>${a[1]}</span></p>`).join('')}</div><h2>Research projects</h2><div class="project-list">${projectEntries(base)}</div><p>We also collaborate with industry on projects whose details remain confidential.</p></div>`,
people:`<div class="content"><div class="page-title"><h1>People</h1></div><div class="person"><img class="person-photo yi-portrait" src="${base}/people/yi-dou-portrait-v2.jpeg" alt="Yi Dou"><div><h2>Yi Dou</h2><p class="meta"><strong>Team Lead</strong> · <span>Senior Researcher</span><br>PhD from the Technical University of Denmark (DTU)</p><a href="mailto:yi.dou@tyndall.ie">yi.dou@tyndall.ie</a><a href="https://research.ucc.ie/en/persons/yi-dou/">UCC profile</a></div></div><h2>Team members</h2><div class="member-list">${teamMembers.map(m=>`<article class="member-row"><h3><a href="${base}/people/${m.slug}/">${memberName(m)}</a></h3><p class="member-role">${memberRole(m)}</p>${m.focus?`<div class="member-focus"><p>${m.focus}</p></div>`:''}<a class="member-linkedin" href="${m.linkedin}">LinkedIn</a></article>`).join('')}</div><h2>Director of Integrated Power and Energy Systems Research Programme</h2><div class="person"><img class="person-photo" src="${base}/people/cian-omathuna.jpg" alt="Professor Cian Ó Mathúna"><div><h2 id="cian-omathuna">Professor Cian Ó Mathúna</h2><p class="meta">IEEE Fellow</p><p>Integrated power systems · Magnetics on silicon · Power supply on chip</p><a href="https://www.tyndall.ie/people/cian-omathuna/">Tyndall profile</a></div></div></div>`,
publications:`<div class="content"><div class="page-title"><h1>Publications</h1></div><p>Our team’s publications at Tyndall National Institute.</p>${years.length>1?`<nav class="year-menu" aria-label="Publication years">${years.map(year=>`<a href="#year-${year}">${year}</a>`).join('')}</nav>`:""}${years.map(year=>`<section class="publication-year" id="year-${year}"><h2>${year}</h2><div class="publication-list">${publications.filter(p=>p.year===year).map((p,i)=>`<article><span>${String(i+1).padStart(2,'0')}</span><div><h3><a href="${p.url}">${p.title}</a></h3><p class="publication-authors">${p.authors.map(name=>{const member=teamMembers.find(m=>m.name===name || (name==='Raúl Henares' && m.slug==='raul-henares-vargas'));const path=name==='Yi Dou'?'people/':name==='Cian Ó Mathúna'?'people/#cian-omathuna':member?'people/'+member.slug+'/':null;return path?`<a href="${base}/${path}">${name}</a>`:name;}).join(', ')}</p><p class="publication-venue">${p.venue}, pp. ${p.pages}.</p></div></article>`).join('')}</div></section>`).join('')}<p>For earlier publications, please visit Yi Dou's Google Scholar profile.</p><a class="document-link" href="https://scholar.google.com/citations?user=LrU0d14AAAAJ&hl=en&oi=ao">Yi Dou on Google Scholar</a></div>`,
opportunities:`<div class="content"><div class="page-title"><h1>Opportunities</h1></div><h2>Current vacancy</h2><ul class="openings-list">${openings.map(o=>`<li><span class="opening-count">${o.count}</span><span>${o.label}</span></li>`).join('')}</ul><p><strong>All our PhD positions include a full stipend. Please contact us for details of tuition fee coverage.</strong></p><h2>Enquiries</h2><p>We welcome enquiries about PhD study, student exchanges, visiting research stays, postdoctoral research and other opportunities. We consider each proposal in light of our research interests and the opportunities available.</p><p>Please email Yi Dou with your CV and a brief description of your research interests.</p><a class="document-link" href="mailto:yi.dou@tyndall.ie">Contact Yi Dou</a></div>`,};

pages.news = '<div class="content"><div class="page-title"><h1>News</h1><p>Team activities and research updates.</p></div><div class="news-list">'+news.map((item,i)=>`<article id="update-${i}"><p class="meta">${item.date}</p><h2>${item.title}</h2><p>${item.body}</p><a href="${item.source.replaceAll('&','&amp;')}">${item.sourceLabel || 'Read on LinkedIn'}</a></article>`).join('')+'</div></div>';

for(const m of teamMembers){
 pages['people/'+m.slug]=`<article class="content member-profile"><a class="back-link" href="${base}/people/">Back to People</a><div class="page-title"><h1>${memberName(m)}</h1><p>${memberRole(m)}</p></div><div class="profile-body"><img class="profile-portrait" src="${base}/people/${m.slug}.png" alt="${m.name}" width="200" height="200"><div>${m.focus?`<h2>Research focus</h2><p>${m.focus}</p>`:''}${m.biography?`<h2>About</h2><p>${m.biography}</p>`:''}${m.experience?`<h2>Experience</h2><p>${m.experience}</p>`:''}${m.education?`<h2>Education</h2><p>${m.education}</p>`:''}${m.interests?`<h2>Personal interests</h2><p>${m.interests}</p>`:''}<div class="profile-links"><a href="${m.linkedin}">LinkedIn</a>${m.source?`<a href="${m.source}">${m.sourceLabel}</a>`:''}</div></div></div></article>`;
}
return {header,footer,pages,nav};
}
