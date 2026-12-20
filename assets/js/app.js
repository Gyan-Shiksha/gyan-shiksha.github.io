(() => {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  function setNavState(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);
  }

  function closeNav() {
    setNavState(false);
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      setNavState(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeNav));

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener("click", event => {
      if (nav.classList.contains("is-open") && !nav.contains(event.target) && !navToggle.contains(event.target)) {
        closeNav();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1050) closeNav();
    });
  }

  window.addEventListener("pagehide", closeNav);

  const current = location.pathname.split("/").pop() || "index.html";
  const activePage = current.startsWith("blog-") ? "blog.html" : current;
  document.querySelectorAll(".main-nav a").forEach(a => {
    if (a.getAttribute("href") === activePage) a.setAttribute("aria-current", "page");
  });

  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  const searchForm = document.querySelector("[data-site-search-form]");
  const searchInput = searchForm?.querySelector("input[type='search']");
  const searchResults = document.querySelector("[data-site-search-results]");

  const pages = [
    {title:"Study Material", desc:"Notes, papers and downloadable learning resources", url:"study-material.html", keys:"material textbook notes papers pdf drive mega download અભ્યાસ સામગ્રી પાઠ્યપુસ્તક પ્રશ્નપત્ર ડાઉનલોડ"},
    {title:"Board Exam", desc:"Std. 10 and Std. 12 board preparation", url:"board-exam.html", keys:"board exam gseb standard 10 12 std 10 std 12 બોર્ડ પરીક્ષા ધોરણ 10 12"},
    {title:"Online Quiz", desc:"Chapter-wise quiz and self-practice", url:"quiz.html", keys:"quiz mcq online test practice ક્વિઝ ટેસ્ટ પ્રશ્ન"},
    {title:"Learning Games", desc:"Math Sprint, Percentage and Algebra practice", url:"games.html", keys:"games learning math algebra percentage ગેમ્સ રમત ગણિત"},
    {title:"Study Plan", desc:"Daily, weekly and board-focused planning", url:"blog-study-plan.html", keys:"study plan timetable revision schedule અભ્યાસ આયોજન સમયપત્રક"},
    {title:"Study Guidance Blog", desc:"Original educational study guides", url:"blog.html", keys:"blog study revision guidance અભ્યાસ માર્ગદર્શન"},
    {title:"90-Day Board Study Plan", desc:"Three-phase board exam preparation guide", url:"blog-board-study-plan.html", keys:"90 day board study plan exam બોર્ડ અભ્યાસ આયોજન"},
    {title:"Smart Revision", desc:"Recall, weak-topic tracking and revision cycles", url:"blog-smart-revision.html", keys:"smart revision recall weak topic પુનરાવર્તન"},
    {title:"Self-Test Guide", desc:"Use quizzes to find learning gaps", url:"blog-self-test.html", keys:"self test quiz learning gaps practice સ્વમૂલ્યાંકન"},
    {title:"Answer Writing", desc:"Exam answer structure and time management", url:"blog-answer-writing.html", keys:"answer writing exam presentation time management જવાબ લેખન"},
    {title:"Maths Practice", desc:"Error logs, mixed sets and timed practice", url:"blog-math-practice.html", keys:"math maths practice error log ગણિત પ્રેક્ટિસ"},
    {title:"Exam Week", desc:"7-day exam revision routine", url:"blog-exam-week.html", keys:"exam week 7 day revision પરીક્ષા અઠવાડિયું"},
    {title:"News & Updates", desc:"Verified educational news and circulars", url:"updates.html", keys:"news updates circular gseb ssa udise education સમાચાર પરિપત્ર"},
    {title:"Education Jobs", desc:"School education recruitment notices", url:"jobs.html", keys:"jobs recruitment શિક્ષક ભરતી નોકરી"},
    {title:"FAQ", desc:"Common questions about Gyan Shiksha and Quiz Saathi", url:"faq.html", keys:"faq help quiz privacy official પ્રશ્ન મદદ"}
  ];

  function normalize(value) {
    return value.toLocaleLowerCase().trim();
  }

  function renderResults(query) {
    if (!searchResults || !searchInput) return [];
    const q = normalize(query);
    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      searchInput.setAttribute("aria-expanded", "false");
      return [];
    }

    const words = q.split(/\s+/).filter(Boolean);
    const matches = pages.filter(page => {
      const haystack = normalize(`${page.title} ${page.desc} ${page.keys}`);
      return words.every(word => haystack.includes(word));
    }).slice(0, 5);

    searchResults.innerHTML = "";
    if (matches.length === 0) {
      const empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = "મેળ ખાતું section મળ્યું નથી. Board, Quiz, Games, Study Plan અથવા Revision શોધો.";
      searchResults.appendChild(empty);
    } else {
      matches.forEach(page => {
        const link = document.createElement("a");
        link.href = page.url;
        const title = document.createElement("strong");
        title.textContent = page.title;
        const desc = document.createElement("span");
        desc.textContent = page.desc;
        link.append(title, desc);
        searchResults.appendChild(link);
      });
    }

    searchResults.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
    return matches;
  }

  if (searchForm && searchInput && searchResults) {
    searchInput.addEventListener("input", () => renderResults(searchInput.value));
    searchInput.addEventListener("focus", () => { if (searchInput.value.trim()) renderResults(searchInput.value); });
    searchInput.addEventListener("keydown", event => {
      if (event.key === "ArrowDown" && !searchResults.hidden) {
        const first = searchResults.querySelector("a");
        if (first) {
          event.preventDefault();
          first.focus();
        }
      } else if (event.key === "Escape") {
        searchResults.hidden = true;
        searchInput.setAttribute("aria-expanded", "false");
      }
    });

    searchResults.addEventListener("keydown", event => {
      const links = [...searchResults.querySelectorAll("a")];
      const index = links.indexOf(document.activeElement);
      if (event.key === "ArrowDown" && index >= 0) {
        event.preventDefault();
        (links[index + 1] || links[0])?.focus();
      } else if (event.key === "ArrowUp" && index >= 0) {
        event.preventDefault();
        (links[index - 1] || searchInput)?.focus();
      } else if (event.key === "Escape") {
        event.preventDefault();
        searchResults.hidden = true;
        searchInput.setAttribute("aria-expanded", "false");
        searchInput.focus();
      }
    });

    searchForm.addEventListener("submit", event => {
      event.preventDefault();
      const matches = renderResults(searchInput.value);
      if (matches.length === 1) {
        window.location.href = matches[0].url;
      } else if (matches.length > 1) {
        searchResults.querySelector("a")?.focus();
      } else {
        searchInput.focus();
      }
    });

    document.addEventListener("click", event => {
      if (!searchForm.contains(event.target) && !searchResults.contains(event.target)) {
        searchResults.hidden = true;
        searchInput.setAttribute("aria-expanded", "false");
      }
    });
  }
})();

/* GS_WA_CHANNEL_WIDGET_V1 */
(function(){
  function mountGsWhatsAppFloat(){
    if(!document.body || document.getElementById("gs-wa-float")) return;
    var st=document.createElement("style");
    st.textContent="#gs-wa-float{position:fixed;right:18px;bottom:18px;z-index:9999;width:56px;height:56px;border-radius:50%;background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.28);text-decoration:none;transition:transform 0.2s ease,box-shadow 0.2s ease;}#gs-wa-float:hover{transform:scale(1.08);box-shadow:0 6px 18px rgba(37,211,102,0.45);}@media(max-width:600px){#gs-wa-float{right:14px;bottom:14px;width:52px;height:52px;}}";
    document.head.appendChild(st);
    var a=document.createElement("a");
    a.id="gs-wa-float";
    a.href="https://whatsapp.com/channel/0029Vb8v8Rb4dTnNlrVrfY1t";
    a.target="_blank";
    a.rel="noopener noreferrer";
    a.title="જ્ઞાન શિક્ષા WhatsApp ચેનલ જોઇન કરો";
    a.setAttribute("aria-label","જ્ઞાન શિક્ષા WhatsApp ચેનલ જોઇન કરો");
    a.innerHTML='<svg viewBox="0 0 32 32" width="30" height="30" fill="#ffffff" aria-hidden="true"><path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.94 12.94 0 0 0 16.04 29c7.18 0 13-5.82 13-13S23.22 3 16.04 3zm0 23.62c-1.94 0-3.84-.52-5.5-1.5l-.39-.23-3.96 1.04 1.06-3.86-.25-.4a10.58 10.58 0 0 1-1.63-5.67c0-5.87 4.78-10.65 10.67-10.65 2.85 0 5.53 1.11 7.54 3.13a10.6 10.6 0 0 1 3.12 7.52c0 5.87-4.78 10.62-10.66 10.62zm5.84-7.97c-.32-.16-1.9-.94-2.2-1.05-.29-.11-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.26-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.53-.54-.72-.55h-.62c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37z"/></svg>';
    document.body.appendChild(a);
  }
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",mountGsWhatsAppFloat);}else{mountGsWhatsAppFloat();}
})();
