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
  <h3><a href="https://www.tyndall.ie/rinn-semiconductors/"><span class="project-mark rinn-frame"><img class="rinn-mark" src="${base}/brands/rinn.png" width="1000" height="627" alt=""></span>Rinn Semiconductors</a></h3><p>We contribute to Rinn Semiconductors through research on heterogeneous integration and advanced packaging for power delivery in chiplet-based systems.</p></article>`;
}

function tutorialSection(base){
 const entries=news.filter(item=>item.tutorial);
 if(!entries.length)return '';
 return `<section id="tutorials">
  <h2>Tutorials</h2>
  <div class="publication-list">${entries.map(({tutorial,date,source,sourceLabel},i)=>`
   <article><span>${String(i+1).padStart(2,'0')}</span>
    <div>
     <h3>${tutorial.title}</h3>
     <p class="publication-venue"><bdi>${tutorial.event}</bdi> · <time>${date}</time></p>
     <p class="publication-authors"><a href="${source.replaceAll('&','&amp;')}">${sourceLabel}</a>${tutorial.slides?` · <a href="${base}/slides/${tutorial.slides}">Slides</a>`:''}</p>
    </div>
   </article>`).join('')}
  </div>
 </section>`;
}

function homePage(base){
 return `<div class="overview">
  <section class="stage">
   <div class="headline">
    <a class="institute" href="https://www.tyndall.ie/">Tyndall National Institute</a>
    <h1>Integrated Power Electronics Systems</h1>
   </div>
   <figure>
    <div class="silicon">
     <img src="${base}/silicon-integration.webp" width="1942" height="809" fetchpriority="high" alt="Bare PMIC die and two stripline inductors on a silicon interposer above a patterned wafer.">
     <details class="pin pin-1" name="component">
      <summary aria-label="Power management IC"></summary>
      <div><h3>Power management IC</h3><p>The PMIC controls when the power switches turn on and off to regulate the output voltage.</p></div>
     </details>
     <details class="pin pin-2" name="component">
      <summary aria-label="Stripline inductor"></summary>
      <div><h3>Stripline inductor</h3><p>The inductor stores energy in a magnetic field and smooths the current delivered to the load.</p></div>
     </details>
     <details class="pin pin-3" name="component">
      <summary aria-label="Silicon interposer"></summary>
      <div><h3>Silicon interposer</h3><p>A shared silicon platform brings the components closer together, shortening the electrical connections between them.</p></div>
     </details>
    </div>
    <figcaption>Heterogeneous integration on silicon · AI-generated concept illustration</figcaption>
   </figure>
   <div class="stage-links"><a href="${base}/research/">Explore our research</a><a href="${base}/people/">People</a></div>
  </section>
  <section class="mission">
   <h2>Research thrusts</h2>
   <p>Our research focuses on improving the efficiency and power density of integrated power electronic systems. We combine discrete power switches, power management ICs (PMICs) and advanced passive components through heterogeneous integration. Mathematical modelling and optimisation guide our designs, which we validate experimentally.</p>
  </section>
  <section class="overview-row project-band">
   <h2>Research projects</h2>
   <div class="highlights featured-projects">${projectEntries(base)}</div>
  </section>
  <section class="overview-row">
   <div class="section-top"><h2>Latest news</h2><a href="${base}/news/">View all news</a></div>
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
const nav=[['Home',''],['Research','research'],['People','people'],['News','news'],['Outputs','publications'],['Opportunities','opportunities']];
const header=`<header class="mast">
 <a class="identity" href="${base}/" aria-label="Integrated Power Electronics Systems">
  <svg aria-hidden="true" width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m2 11 14-7 14 7-14 7zM2 16l14 7 14-7M2 21l14 7 14-7"/></svg>IntPEL</a>
 <nav class="sections">${nav.map(([n,p])=>`<a href="${base}/${p}${p?'/':''}">${n}</a>`).join('')}</nav>
 <!--language-->
</header>`;
const footer=`<footer><div><b>Integrated Power Electronics Systems<br>Research Team</b><p>Integrated Power and Energy Systems Research Programme</p><p class="institution-address">Tyndall National Institute<br>University College Cork<br>Lee Maltings, Dyke Parade<br>Cork, Ireland<br>T12 R5CP</p></div><div><b>Contact</b><p>Yi Dou<br>Senior Researcher, PhD</p><a href="mailto:yi.dou@tyndall.ie">yi.dou@tyndall.ie</a><a href="tel:+353870018764">Tel: +353 87 001 8764</a></div><div><b>Institution</b><a href="https://www.tyndall.ie/">Tyndall National Institute</a><a href="https://www.ucc.ie/">University College Cork</a></div><div class="brand-signoff"><a class="brand-primary" href="https://www.tyndall.ie/" aria-label="Tyndall National Institute"><img src="${base}/brands/tyndall-logo.png" alt="Tyndall"></a><div class="founding-partners"><span>Founding partners</span><div><a href="https://www.gov.ie/" aria-label="Government of Ireland"><img src="${base}/brands/government-of-ireland.svg" alt="Government of Ireland"></a><a href="https://www.ucc.ie/" aria-label="University College Cork"><img src="${base}/brands/ucc-logo.png" alt="UCC – University College Cork"></a></div></div></div><small>© 2026 Integrated Power Electronics Systems Research Team</small></footer>`;
const years=[...new Set(publications.map(p=>p.year))].sort((a,b)=>b-a);
const pages={
'':homePage(base),
research:`<div class="content"><div class="page-title"><h1>Research</h1><p class="research-vision">Towards zero-loss, zero-volume power electronics</p></div><h2>Research thrusts</h2><div class="indexed">${[['Power devices, PMICs and advanced passives','We characterise discrete power switches, including wide- and ultra-wide-bandgap devices, and investigate their interaction with power management integrated circuits (PMICs). We study how the geometry and materials of integrated inductors and capacitors affect loss and energy storage at high switching frequencies.'],['Advanced heterogeneous integration and packaging','We investigate the heterogeneous integration of PMICs, power devices and passive components on silicon interposers. We examine how interconnect geometry and thermal paths affect parasitic impedance and heat dissipation in chiplet-based power delivery systems.'],['Mathematical modelling, optimisation and experimental validation','We combine physics-based and data-driven models to predict converter losses and thermal performance. Multi-objective optimisation identifies trade-offs between efficiency and power density. We test these predictions against measurements on prototype converters.']].map((a,i)=>`<section><span>0${i+1}</span><div><h3>${a[0]}</h3><p>${a[1]}</p></div></section>`).join('')}</div><h2>Applications</h2><div class="application-list">${[['AI data-centre power delivery','High-current, fast-transient voltage regulation from rack-level conversion to processor point-of-load.'],['Co-packaged silicon photonics','Compact, low-noise power conversion integrated alongside electronic and photonic chiplets.'],['Edge AI hardware','Miniaturised, energy-efficient power management for distributed sensing and computing.'],['Industrial electrification','High-efficiency conversion and integrated power modules for automation and distributed energy systems.']].map(a=>`<p><strong>${a[0]}</strong><span>${a[1]}</span></p>`).join('')}</div><h2>Research projects</h2><div class="project-list">${projectEntries(base)}</div><p class="project-note">Industry projects are not listed here.</p></div>`,
people:`<div class="content"><div class="page-title"><h1>People</h1></div><div class="person"><img class="person-photo yi-portrait" src="${base}/people/yi-dou-portrait-v2.jpeg" alt="Yi Dou"><div><h2>Yi Dou</h2><p class="meta">Senior Researcher<br>PhD from the Technical University of Denmark (DTU)</p><a href="mailto:yi.dou@tyndall.ie">yi.dou@tyndall.ie</a><a href="https://research.ucc.ie/en/persons/yi-dou/">UCC profile</a></div></div><h2>Team members</h2><div class="member-list">${teamMembers.map(m=>`<article class="member-row"><h3><a href="${base}/people/${m.slug}/">${memberName(m)}</a></h3><p class="member-role">${memberRole(m)}</p>${m.focus?`<div class="member-focus"><p>${m.focus}</p></div>`:''}<a class="member-linkedin" href="${m.linkedin}">LinkedIn</a></article>`).join('')}</div><h2>Programme Director</h2><div class="person"><img class="person-photo" src="${base}/people/cian-omathuna.jpg" alt="Professor Cian Ó Mathúna"><div><h2 id="cian-omathuna">Professor Cian Ó Mathúna</h2><p class="meta">Integrated Power and Energy Systems Research Programme<br>IEEE Fellow</p><p>Integrated power systems · Magnetics on silicon · Power supply on chip</p><a href="https://www.tyndall.ie/people/cian-omathuna/">Tyndall profile</a></div></div></div>`,
publications:`<div class="content"><div class="page-title"><h1>Research Outputs</h1></div><h2>Publications</h2>${years.length>1?`<nav class="year-menu" aria-label="Publication years">${years.map(year=>`<a href="#year-${year}">${year}</a>`).join('')}</nav>`:""}${years.map(year=>`<section class="publication-year" id="year-${year}"><p class="meta">${year}</p><div class="publication-list">${publications.filter(p=>p.year===year).map((p,i)=>`<article><span>${String(i+1).padStart(2,'0')}</span><div><h3><a href="${p.url}">${p.title}</a></h3><p class="publication-authors">${p.authors.map(name=>{const member=teamMembers.find(m=>m.name===name || (name==='Raúl Henares' && m.slug==='raul-henares-vargas'));const path=name==='Yi Dou'?'people/':name==='Cian Ó Mathúna'?'people/#cian-omathuna':member?'people/'+member.slug+'/':null;return path?`<a href="${base}/${path}">${name}</a>`:name;}).join(', ')}</p><p class="publication-venue">${p.venue}, pp. ${p.pages}.</p></div></article>`).join('')}</div></section>`).join('')}<p>For earlier publications, please visit Yi Dou's Google Scholar profile.</p><a class="document-link" href="https://scholar.google.com/citations?user=LrU0d14AAAAJ&hl=en&oi=ao">Yi Dou on Google Scholar</a>${tutorialSection(base)}</div>`,
opportunities:`<div class="content"><div class="page-title"><h1>Opportunities</h1></div><h2>Current vacancy</h2><ul class="openings-list">${openings.map(o=>`<li><span class="opening-count">${o.count}</span><span>${o.label}</span></li>`).join('')}</ul><h2>Enquiries</h2><p>We welcome enquiries about PhD study, student exchanges, visiting research stays, postdoctoral research and other opportunities. We consider each proposal in light of our research interests and the opportunities available.</p><p>Please email Yi Dou with your CV and a brief description of your research interests.</p><a class="document-link" href="mailto:yi.dou@tyndall.ie">Contact Yi Dou</a></div>`,};

pages.news = '<div class="content"><div class="page-title"><h1>News</h1><p>Team activities and research updates.</p></div><div class="news-list">'+news.map((item,i)=>`<article id="update-${i}"><p class="meta">${item.date}</p><h2>${item.title}</h2><p>${item.body}</p><a href="${item.source.replaceAll('&','&amp;')}">${item.sourceLabel || 'Read on LinkedIn'}</a></article>`).join('')+'</div></div>';

for(const m of teamMembers){
 pages['people/'+m.slug]=`<article class="content member-profile"><a class="back-link" href="${base}/people/">Back to People</a><div class="page-title"><h1>${memberName(m)}</h1><p>${memberRole(m)}</p></div><div class="profile-body"><img class="profile-portrait" src="${base}/people/${m.slug}.png" alt="${m.name}" width="200" height="200"><div>${m.focus?`<h2>Research focus</h2><p>${m.focus}</p>`:''}${m.biography?`<h2>About</h2><p>${m.biography}</p>`:''}${m.experience?`<h2>Experience</h2><p>${m.experience}</p>`:''}${m.education?`<h2>Education</h2><p>${m.education}</p>`:''}${m.interests?`<h2>Personal interests</h2><p>${m.interests}</p>`:''}<div class="profile-links"><a href="${m.linkedin}">LinkedIn</a>${m.source?`<a href="${m.source}">${m.sourceLabel}</a>`:''}</div></div></div></article>`;
}
return {header,footer,pages,nav};
}
