(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))o(t);new MutationObserver(t=>{for(const n of t)if(n.type==="childList")for(const p of n.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&o(p)}).observe(document,{childList:!0,subtree:!0});function a(t){const n={};return t.integrity&&(n.integrity=t.integrity),t.referrerPolicy&&(n.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?n.credentials="include":t.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(t){if(t.ep)return;t.ep=!0;const n=a(t);fetch(t.href,n)}})();const b=[{name:"HTML",icon:"code"},{name:"CSS",icon:"palette"},{name:"JavaScript",icon:"braces"},{name:"C++",icon:"terminal"},{name:"Java",icon:"coffee"},{name:"VS Code",icon:"monitor"},{name:"Git",icon:"git"},{name:"GitHub",icon:"github"}],g=[{title:"Web Development",description:"Build modern and responsive web applications.",icon:"code"},{title:"Software Engineering",description:"Design and develop scalable software solutions.",icon:"layers"},{title:"Cybersecurity",description:"Learn and apply security best practices.",icon:"shield"},{title:"UI/UX Design",description:"Create user-friendly and beautiful interfaces.",icon:"sparkles"}],y=[{title:"Visit Ethiopia Website",description:"A tourism website designed to showcase Ethiopia's beautiful destinations, cultural heritage, historical attractions, and travel experiences. It helps visitors explore Ethiopia and discover different tourism opportunities.",image:"/images/visit.jpg",imageAlt:"Preview of the Visit Ethiopia tourism website",technologies:["HTML","CSS","Responsive Design"],demoUrl:"https://visit-ethiopia-tau.vercel.app"},{title:"Apple Homepage Clone",description:"A frontend recreation of Apple's official homepage, designed to practice modern web development. It features a clean layout, attractive product sections, navigation menu, and responsive design inspired by Apple's website.",image:"/images/apple.png",imageAlt:"Preview of the Apple homepage recreation",technologies:["HTML","CSS","Responsive Design"],demoUrl:"https://apple-website-clone1-livid.vercel.app/"}],u="https://github.com/DaniH-10",f="https://www.linkedin.com/search/results/people/?keywords=Dani%20Tessema",k={code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6m6-16-4 20"/>',palette:'<path d="M12 22a10 10 0 1 1 10-10c0 1.1-.9 2-2 2h-1.8c-.9 0-1.5 1-.9 1.8.3.4.5.9.5 1.4a2.8 2.8 0 0 1-2.8 2.8H12Z"/><path d="M7.5 10h.01M12 6.5h.01M16.5 10h.01"/>',braces:'<path d="M8 3H6a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h2m8-14h2a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-2"/>',terminal:'<path d="m4 17 6-6-6-6m8 14h8"/>',coffee:'<path d="M10 2v2m4-2v2M4 7h15v8a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4V7Zm15 2h1a3 3 0 1 1 0 6h-1"/>',monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',git:'<circle cx="12" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M12 8v3a4 4 0 0 1-4 4h0m4-4a4 4 0 0 0 4 4h0"/>',github:'<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.6.7 15 2.6a13.4 13.4 0 0 0-7 0C5.4.7 4.2 1.5 4.2 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 8 18v4"/>',layers:'<path d="m12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5"/>',shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',sparkles:'<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Zm7 12 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15ZM5 2l.7 1.3L7 4l-1.3.7L5 6l-.7-1.3L3 4l1.3-.7L5 2Z"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m18 6-12 12M6 6l12 12"/>',arrow:'<path d="M7 17 17 7M7 7h10v10"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',map:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',send:'<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>'};function i(e,s=""){const a=k[e];return a?`<svg class="icon ${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`:""}function w(){return`<footer class="site-footer">
    <div class="footer-top">
      <a class="brand" href="#home"><span class="brand-mark">DT</span><span>Dani Tessema</span></a>
      <p>Code. Learn. Innovate.</p>
      <div class="footer-socials">
        <a href="${u}" target="_blank" rel="noreferrer" aria-label="Dani Tessema on GitHub">${i("github")}</a>
        <a href="${f}" target="_blank" rel="noreferrer" aria-label="Search LinkedIn for Dani Tessema">in</a>
        <a href="mailto:boyd22140@gmail.com" aria-label="Email Dani Tessema">${i("mail")}</a>
      </div>
    </div>
    <p class="copyright">Copyright © 2026 Dani Tessema.</p>
  </footer>`}const S=[["Home","#home"],["About","#about"],["Skills","#skills"],["Services","#services"],["Projects","#projects"],["Education","#info"],["Contact","#contact"]];function $(){return`<header class="site-header">
    <a class="brand" href="#home" aria-label="Dani Tessema, home"><span class="brand-mark">DT</span><span>Dani Tessema</span></a>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">
      <ul>${S.map(([s,a])=>`<li><a href="${a}">${s}</a></li>`).join("")}</ul>
      <button class="nav-close" type="button" aria-label="Close menu">${i("close")}</button>
    </nav>
    <a class="button button-secondary cv-button" href="/dani-tessema-cv.txt" download>Download CV ${i("arrow")}</a>
    <button class="nav-toggle" type="button" aria-label="Open menu" aria-controls="site-nav" aria-expanded="false">${i("menu")}</button>
  </header>`}function L(){return`<section class="about section-shell section-block" id="about">
    <div class="about-photo"><img src="/images/about.jpg" alt="Dani Tessema working on a project" loading="lazy"></div>
    <div class="about-copy">
      <p class="section-kicker">A little about me</p>
      <h2>About Me</h2>
      <p class="section-description">I'm Dani Tessema, a Software Engineering student at Jimma University. I'm passionate about programming, problem-solving and building useful digital products. I enjoy learning new technologies, especially in web development, cybersecurity, and software engineering.</p>
      <div class="about-facts">
        <div class="about-fact"><span class="fact-symbol">01</span><div><strong>3rd Year</strong><small>Jimma University</small></div></div>
        <a class="about-fact" href="mailto:boyd22140@gmail.com"><span class="fact-symbol">02</span><div><strong>Email</strong><small>boyd22140@gmail.com</small></div></a>
        <div class="about-fact"><span class="fact-symbol">03</span><div><strong>Always Learning</strong><small>New tools and ideas</small></div></div>
      </div>
    </div>
  </section>`}function E(){return`<section class="contact-section section-block" id="contact">
    <div class="contact-layout section-shell">
      <div class="contact-copy">
        <p class="section-kicker">Let's talk</p><h2>Contact Me</h2>
        <p class="contact-intro">I'm open to internships, freelance projects, collaborations, and opportunities to create meaningful digital experiences.</p>
        <div class="contact-details">
          <a href="mailto:boyd22140@gmail.com">${i("mail")}<span>boyd22140@gmail.com</span></a>
          <a href="https://maps.google.com/?q=Jimma,Ethiopia" target="_blank" rel="noreferrer">${i("map")}<span>Jimma, Ethiopia</span></a>
          <a href="${u}" target="_blank" rel="noreferrer">${i("github")}<span>GitHub</span></a>
          <a href="${f}" target="_blank" rel="noreferrer"><span class="linkedin-mark">in</span><span>LinkedIn</span></a>
        </div>
        <p class="availability"><span class="status-dot"></span> Open for freelance and internship opportunities.</p>
      </div>
      <div class="contact-card">
        <h3>Send a message</h3>
        <p class="form-note">Send an email directly, or configure a form endpoint to receive messages here.</p>
        <form id="contact-form" data-endpoint="">
          <div class="form-row">
            <label>Full Name<input name="fullname" type="text" autocomplete="name" placeholder="Your name" required minlength="2"></label>
            <label>Email Address<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required></label>
          </div>
          <label>Subject<input name="subject" type="text" placeholder="What is this about?" required minlength="3"></label>
          <label>Message<textarea name="message" rows="5" placeholder="Tell me about your project..." required minlength="10"></textarea></label>
          <button class="button button-primary submit-button" type="submit">Send Message ${i("send")}</button>
          <p class="form-feedback" id="form-feedback" role="status" aria-live="polite"></p>
        </form>
      </div>
    </div>
  </section>`}function M(){return`<section class="section-shell section-block" id="info">
    <div class="section-heading"><p class="section-kicker">The journey so far</p><h2>Learning &amp; Growing</h2></div>
    <div class="info-grid">
      <article class="info-card"><span class="info-index">01 / EDUCATION</span><h3>B.Sc. in Software Engineering</h3><p>Jimma University<br>3rd Year</p></article>
      <article class="info-card"><span class="info-index">02 / EXPERIENCE</span><h3>Learning &amp; Building Skills</h3><p>Through Projects and Practice</p></article>
      <article class="info-card"><span class="info-index">03 / ACHIEVEMENTS</span><h3>Always moving forward</h3><ul><li>Growing in Web Development</li><li>Exploring Cybersecurity</li><li>Committed to Excellence</li></ul></article>
    </div>
  </section>`}function x(){return`<section class="hero section-shell" id="home">
    <div class="hero-copy">
      <p class="eyebrow"><span class="status-dot"></span> Software Engineering Student</p>
      <h1>Hello, I'm<br><span>Dani Tessema.</span></h1>
      <p class="hero-tagline">Build. Code. Innovate.</p>
      <p class="hero-description">A passionate software engineering student, focused on creating innovative solutions through code and technology.</p>
      <div class="hero-actions">
        <a class="button button-primary" href="#projects">Explore My Work <span aria-hidden="true">↓</span></a>
        <a class="button button-secondary" href="#contact">Let's Connect</a>
      </div>
    </div>
    <div class="hero-portrait">
      <div class="portrait-frame"><img src="/images/image.png" alt="Dani Tessema" fetchpriority="high"></div>
    </div>
    <a class="scroll-cue" href="#about">Scroll to explore <span>↓</span></a>
  </section>`}function A(e){return`<article class="skill-card">${i(e.icon)}<span>${e.name}</span></article>`}function C(e){return`<article class="service-card">
    <span class="service-icon">${i(e.icon)}</span>
    <h3>${e.title}</h3>
    <p>${e.description}</p>
  </article>`}function j(e){const s=e.technologies.map(o=>`<span>${o}</span>`).join(""),a=e.demoUrl?`<a class="button button-primary demo-link" href="${e.demoUrl}" target="_blank" rel="noopener noreferrer">Visit live site ${i("arrow")}</a>`:'<span class="demo-unavailable" title="A live demo link was not provided">Live demo not linked</span>';return`<article class="project-card">
    <div class="project-image"><img src="${e.image}" alt="${e.imageAlt}" loading="lazy"></div>
    <div class="project-content">
      <h3>${e.title}</h3>
      <p>${e.description}</p>
      <div class="tech-tags">${s}</div>
      <div class="project-actions">
        ${a}
        <a class="button button-secondary" href="${u}" target="_blank" rel="noopener noreferrer">Find on GitHub ${i("arrow")}</a>
      </div>
    </div>
  </article>`}function T(){return`<section class="projects-section section-block" id="projects">
    <div class="section-shell">
      <div class="section-heading projects-heading"><p class="section-kicker">${i("code")} Selected work</p><h2>Some of my <span>Works.</span></h2><p>Here are two projects I have built using modern web technologies.</p></div>
      <div class="projects-grid">${y.map(j).join("")}</div>
    </div>
  </section>`}function D(){return`<section class="section-shell section-block" id="services">
    <div class="section-heading"><p class="section-kicker">How I can help</p><h2>My Services</h2><p>What I can do.</p></div>
    <div class="services-grid">${g.map(C).join("")}</div>
  </section>`}function I(){return`<section class="section-shell section-block" id="skills">
    <div class="section-heading"><p class="section-kicker">My toolkit</p><h2>My Skills</h2><p>Technologies and tools I work with.</p></div>
    <div class="skills-grid">${b.map(A).join("")}</div>
  </section>`}const v=document.querySelector("#app");if(!v)throw new Error("The portfolio application root was not found.");v.innerHTML=`${$()}<main>${x()}${L()}${I()}${D()}${T()}${M()}${E()}</main>${w()}`;const r=document.querySelector("#site-nav"),d=document.querySelector(".nav-toggle"),m=document.querySelector(".nav-close");function h(){r==null||r.classList.remove("is-open"),document.body.classList.remove("menu-open"),d==null||d.setAttribute("aria-expanded","false")}d==null||d.addEventListener("click",()=>{const e=(r==null?void 0:r.classList.toggle("is-open"))??!1;document.body.classList.toggle("menu-open",e),d.setAttribute("aria-expanded",String(e))});m==null||m.addEventListener("click",h);r==null||r.querySelectorAll("a").forEach(e=>{e.addEventListener("click",h)});document.addEventListener("keydown",e=>{e.key==="Escape"&&h()});const q=document.querySelectorAll("main section[id]"),H=document.querySelectorAll(".site-nav a"),O=new IntersectionObserver(e=>{for(const s of e){if(!s.isIntersecting)continue;const a=document.querySelector(`.site-nav a[href="#${s.target.id}"]`);H.forEach(o=>o.removeAttribute("aria-current")),a==null||a.setAttribute("aria-current","location")}},{rootMargin:"-35% 0px -55% 0px"});q.forEach(e=>O.observe(e));const c=document.querySelector("#contact-form"),l=document.querySelector("#form-feedback");c==null||c.addEventListener("submit",async e=>{var o;if(e.preventDefault(),!c.reportValidity())return;if(!l)throw new Error("The contact form feedback element was not found.");const s=(o=c.dataset.endpoint)==null?void 0:o.trim();if(!s){l.textContent="The message form is not connected yet. Please email boyd22140@gmail.com directly.",l.classList.add("error");return}const a=c.querySelector('button[type="submit"]');a&&(a.disabled=!0),l.textContent="Sending your message…",l.classList.remove("error");try{const t=await fetch(s,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(c).entries()))});if(!t.ok)throw new Error(`The message service responded with status ${t.status}.`);c.reset(),l.textContent="Thanks — your message has been sent."}catch(t){l.textContent=t instanceof Error?"Your message could not be sent. Please try again or email boyd22140@gmail.com.":"An unexpected error prevented your message from being sent.",l.classList.add("error"),console.error("Contact form submission failed:",t)}finally{a&&(a.disabled=!1)}});
