/* ============================================================
   Shrouq Ahmed — AI & Analytics Engineer · Portfolio
   js/main.js — all site behaviour (plain JavaScript, no build step)

   Contents
     1. Content data (certificates, projects, experience)
        <- edit the site's content here
     2. Theme toggle (dark default / light)
     3. Certificates grid + full-screen lightbox
     4. Projects dashboard (slicers, selector, charts, tooltips)
     5. Experience timeline
     6. Reveal-on-scroll animations
     7. Hero animations (counters, chart, bars, donut)
   ============================================================ */
(function(){
  "use strict";

  /* ==========================================================
     1. CONTENT DATA
     Certificates, projects and experience are plain arrays below.
     Add / edit an entry here and the page re-renders it.
     ========================================================== */
  /* Certificates — image, title, issuer, date shown under each one.
     Images live in assets/images/. */
  var CERTS = [
    { img:"assets/images/cert-orange.jpg", title:"Data Analysis using AI", issuer:"Orange Digital Center",
      date:"26–30 July 2026", detail:"30 hours · Grade 95%", grade:"Grade 95%", color:"var(--coral)",
      alt:"Orange Digital Center certificate: Shrouq Ahmed completed Data Analysis using AI, 26 to 30 July 2026, grade 95%" },
    { img:"assets/images/cert-gdg.jpg", title:"Data Analysis Track", issuer:"Google Developer Groups on Campus",
      date:"2026", detail:"Modern Academy for Computer Science · ID: MACS-GDG26-EYAD-9U8ZXF", color:"var(--mint)",
      alt:"Google Developer Groups on Campus certificate of completion for Shrouq Ahmed, Data Analysis Track, 2026" },
    { img:"assets/images/cert-ibm.jpg", title:"Data Engineering Essentials", issuer:"IBM · Coursera",
      date:"Issued 25 May 2026", detail:"IBM Developer Skills Network", color:"var(--violet)",
      alt:"IBM certificate issued 25 May 2026: Shrouq Ahmed satisfied the requirements for Data Engineering Essentials" },
    { img:"assets/images/cert-365.jpg", title:"The Machine Learning Process A–Z", issuer:"365 Data Science",
      date:"Issued 18 November 2026", detail:"7.5 CPE credits · Information Technology", color:"var(--pink)",
      alt:"365 Data Science certificate of achievement issued 18 November 2026 for the Machine Learning Process A-Z course" },
    { img:"assets/images/cert-itida-gigs.jpg", title:"ITIDA Gigs — Freelance Training Program", issuer:"ITIDA · eyouth",
      date:"3-month program", detail:"Graduated with the skills to work as a freelancer", color:"var(--amber)",
      alt:"ITIDA and eyouth certificate: Shrouq Ahmed Fouad Ahmed graduated from the 3-month ITIDA Gigs freelance training program" },
    { img:"assets/images/cert-vibe.jpg", title:"Vibe Coding for Freelancing", issuer:"ITIDA · TIEC · Creativa · AMIT",
      date:"23–26 August 2026", detail:"28 hours", color:"var(--coral)",
      alt:"ITIDA certificate of achievement for 28 hours of Vibe Coding for Freelancing, 23 to 26 August 2026" }
  ];

  /* Projects — one object per project in the dashboard.
     cats: which slicers it belongs to (powerbi / eda / ml).
     chart: which chart builder below draws it. github: repo link. */
  var PROJECTS = [
    { n:"01", short:"Nokia vs Apple & Samsung", ctx:"DEPI · Graduation Project", ctxColor:"var(--pink)",
      cats:["powerbi"], chart:"nokia",
      title:"Nokia vs. Apple & Samsung: Market Analysis",
      desc:"Traced Nokia's rise and collapse (1998–2013) against Apple and Samsung using stock prices, financial data and market share — an interactive Power BI dashboard marking the turning points where competitors gained ground.",
      insights:["Nokia's peak and decline mapped against the iPhone era","Stock, financial and market-share data combined in one view","Turning points highlighted where Apple and Samsung gained ground"],
      kpis:[{v:"1998–2013",l:"Period analysed"},{v:"3",l:"Companies compared"},{v:"Power BI",l:"Interactive dashboard"}],
      tools:["Python","SQL","Power BI"],
      github:"https://github.com/shrouq-ahmed/Nokia-vs.-Apple-Samsung-Analytics", ghLabel:"View on GitHub ↗" },
    { n:"02", short:"Hospital No-Show Analysis", ctx:"Orange Digital Center", ctxColor:"var(--coral)",
      cats:["powerbi","eda"], chart:"hospital",
      title:"Hospital Appointment No-Show Analysis",
      desc:"Explored hospital appointment data to find the patterns behind patient no-shows: data cleaning, feature engineering, EDA and visualisation, distilled into KPIs and business insights for data-driven decisions.",
      insights:["No-show patterns surfaced through cleaning and feature engineering","KPIs built for operational, data-driven decisions","Findings presented as a Power BI dashboard"],
      kpis:[{v:"Orange",l:"Digital Center project"},{v:"EDA",l:"Cleaning + feature engineering"},{v:"KPIs",l:"Business insights delivered"}],
      tools:["Python","Power BI"],
      github:"https://github.com/shrouq-ahmed/Hospital_-Appointment-_NO_Show_Analysis.ipynp", ghLabel:"View on GitHub ↗" },
    { n:"03", short:"Superstore Sales Dashboard", ctx:"Data Analytics Project", ctxColor:"var(--amber)",
      cats:["powerbi"], chart:"superstore",
      title:"Superstore Sales Analysis & Dashboard",
      desc:"Sales, profit, product, customer and regional performance from the Superstore dataset — 8+ visualisations, KPI summaries and pivot tables assembled into a business performance dashboard.",
      insights:["Sales and profit broken down by category, customer and region","8+ visualisations with KPI summaries and pivot tables","One dashboard for overall business performance"],
      kpis:[{v:"8+",l:"Visualisations built"},{v:"3",l:"Tools · Python, Power BI, Excel"},{v:"Pivot",l:"Tables + KPI summaries"}],
      tools:["Python","Power BI","Excel"],
      github:"https://github.com/shrouq-ahmed/Superstore-PowerBI-Analytics.", ghLabel:"View on GitHub ↗" },
    { n:"04", short:"Student Performance", ctx:"Data Analysis Project", ctxColor:"var(--mint)",
      cats:["eda"], chart:"student",
      title:"Student Performance Analysis",
      desc:"1,000 student records and 8 variables, cleaned and explored to surface the relationships that shape academic performance, with visualisations that make the patterns obvious.",
      insights:["1,000 records cleaned and explored across 8 variables","Relationships behind academic performance made visible","Pandas, NumPy, Matplotlib and Seaborn workflow"],
      kpis:[{v:"1,000",l:"Student records"},{v:"8",l:"Variables explored"},{v:"EDA",l:"Relationships surfaced"}],
      tools:["Python","Pandas","NumPy","Matplotlib","Seaborn"],
      github:"https://github.com/shrouq-ahmed", ghLabel:"GitHub Profile ↗" },
    { n:"05", short:"Olympics EDA", ctx:"CodeAlpha · GitHub", ctxColor:"var(--violet)",
      cats:["eda"], chart:"olympics",
      title:"Olympics Dataset EDA & Visualization",
      desc:"Exploratory analysis of the Olympics dataset — medal patterns, participation trends and country performance, visualised to tell the story behind the Games.",
      insights:["Medal patterns explored across gold, silver and bronze","Participation trends and country performance visualised","Built during the CodeAlpha internship"],
      kpis:[{v:"CodeAlpha",l:"Internship project"},{v:"EDA",l:"Exploratory analysis"},{v:"Viz",l:"Storytelling visuals"}],
      tools:["Python","EDA","Visualization"],
      github:"https://github.com/shrouq-ahmed/CodeAlpha_Olympics_EDA", ghLabel:"View on GitHub ↗" },
    { n:"06", short:"Yelp Sentiment Analysis", ctx:"GitHub Project", ctxColor:"var(--pink)",
      cats:["ml"], chart:"yelp",
      title:"Yelp Reviews Sentiment Analysis",
      desc:"Text mining on Yelp reviews with TextBlob: scoring sentiment across customer feedback to see what people love, what they don't, and how strongly they feel it.",
      insights:["Review text scored for sentiment polarity with TextBlob","Positive, neutral and negative feedback separated","What customers love — and don't — made measurable"],
      kpis:[{v:"TextBlob",l:"Sentiment engine"},{v:"NLP",l:"Text mining"},{v:"3",l:"Sentiment classes"}],
      tools:["Python","TextBlob","NLP"],
      github:"https://github.com/shrouq-ahmed/Sentiment_Analysis_Project", ghLabel:"View on GitHub ↗" }
  ];

  /* Dashboard slicer (filter) definitions. */
  var SLICERS = [
    { id:"all", label:"All Projects" },
    { id:"powerbi", label:"Power BI" },
    { id:"eda", label:"Python & EDA" },
    { id:"ml", label:"ML / NLP" }
  ];


  /* Experience / training timeline entries. */
  var EXPERIENCE = [
    { org:"DEPI", role:"Professional Data Analysis Trainee", color:"var(--tile1)", now:true,
      desc:"Digital Egypt Pioneers Initiative — currently in professional training focused on data analysis and analytical thinking, building practical skills through real-world projects (including the Nokia market analysis graduation project)." },
    { org:"Orange", role:"Data Analysis using AI Intern", color:"var(--tile2)",
      desc:"Orange Digital Center — practical experience in AI-powered data analysis: data preparation, EDA, modelling and visualisation, completed with a 95% grade." },
    { org:"GDG", role:"Data Analysis Intern", color:"var(--tile3)",
      desc:"Google Developer Groups on Campus, Modern Academy — hands-on data analysis through practical projects and analytical workflows, exploring datasets to extract meaningful insights." },
    { org:"ITIDA", role:"Freelancer", color:"var(--tile4)",
      desc:"ITIDA freelance training (ITIDA Gigs with eyouth, plus Vibe Coding for Freelancing) — professional preparation for real-world freelance work, applying analytical concepts and tools to client-ready projects." }
  ];

  /* ==========================================================
     2. THEME TOGGLE
     Dark is the default; the nav button switches to light.
     Palettes live in css/style.css (CSS variables).
     ========================================================== */
  var root = document.documentElement;
  document.getElementById("themeBtn").addEventListener("click", function(){
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    document.getElementById("favicon").href = next === "dark" ? "assets/images/logo-mark-light.png" : "assets/images/logo-mark.png";
  });

  /* ==========================================================
     3. CERTIFICATES + LIGHTBOX
     Renders the CERTS grid; clicking one opens it full-screen
     (prev/next, keyboard arrows, swipe, Esc to close).
     ========================================================== */
  var certGrid = document.getElementById("certGrid");
  CERTS.forEach(function(c, i){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "cert reveal";
    b.setAttribute("aria-label", "View certificate full-screen: " + c.title + ", " + c.issuer + ", " + c.date);
    b.innerHTML =
      '<span class="cert-img"><img src="' + c.img + '" alt="' + c.alt + '" loading="lazy" />'
      + (c.grade ? '<span class="cert-grade">' + c.grade + '</span>' : '')
      + '<span class="cert-zoom"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8M11 8v6M8 11h6"/></svg></span></span>'
      + '<span class="cert-body"><span class="issuer" style="color:' + c.color + '">' + c.issuer + '</span>'
      + '<h3>' + c.title + '</h3>'
      + '<span class="cert-date"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="' + c.color + '" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>' + c.date + '</span>'
      + '<span class="cert-details">' + c.detail + '</span></span>';
    b.addEventListener("click", function(){ openLightbox(i); });
    certGrid.appendChild(b);
  });

  var lb = document.getElementById("lightbox"),
      lbImg = document.getElementById("lbImg"),
      lbTitle = document.getElementById("lbTitle"),
      lbMeta = document.getElementById("lbMeta"),
      lbCount = document.getElementById("lbCount"),
      lbIndex = 0, lastFocus = null;

  function showCert(i){
    lbIndex = (i + CERTS.length) % CERTS.length;
    var c = CERTS[lbIndex];
    lbImg.src = c.img;
    lbImg.alt = c.alt;
    lbTitle.textContent = c.title;
    lbMeta.textContent = c.issuer + " · " + c.date + " · " + c.detail;
    lbCount.textContent = (lbIndex + 1) + " / " + CERTS.length;
  }
  function openLightbox(i){
    lastFocus = document.activeElement;
    showCert(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lbClose").focus();
  }
  function closeLightbox(){
    lb.hidden = true;
    document.body.style.overflow = "";
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", function(){ showCert(lbIndex - 1); });
  document.getElementById("lbNext").addEventListener("click", function(){ showCert(lbIndex + 1); });
  lb.addEventListener("click", function(ev){ if(ev.target === lb) closeLightbox(); });
  document.addEventListener("keydown", function(ev){
    if(lb.hidden) return;
    if(ev.key === "Escape") closeLightbox();
    else if(ev.key === "ArrowLeft") showCert(lbIndex - 1);
    else if(ev.key === "ArrowRight") showCert(lbIndex + 1);
  });
  var touchX = null;
  lb.addEventListener("touchstart", function(ev){ touchX = ev.changedTouches[0].clientX; }, {passive:true});
  lb.addEventListener("touchend", function(ev){
    if(touchX === null) return;
    var dx = ev.changedTouches[0].clientX - touchX;
    if(Math.abs(dx) > 48) showCert(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  }, {passive:true});

  /* ==========================================================
     4. PROJECTS DASHBOARD
     Power BI-style dashboard: tool slicers filter the project
     list, selecting a project updates KPIs, chart and details.
     ========================================================== */
  var PAL = { coral:"var(--c-coral)", amber:"var(--c-amber)", pink:"var(--c-pink)", mint:"var(--c-mint)", violet:"var(--c-violet)" };
  function gridLines(){
    var g = '<g stroke="currentColor" opacity=".12">';
    [40,95,150,205,260].forEach(function(y){ g += '<path d="M54 ' + y + 'H540"/>'; });
    return g + '</g><path d="M54 260H540" stroke="currentColor" opacity=".35" stroke-width="1.5"/>';
  }
  function xLabels(items){
    return '<g font-family="JetBrains Mono,monospace" font-size="12" fill="currentColor" opacity=".68" text-anchor="middle">'
      + items.map(function(i){ return '<text x="' + i[0] + '" y="284">' + i[1] + '</text>'; }).join("") + '</g>';
  }
  function yLabel(t){
    return '<text x="20" y="150" transform="rotate(-90 20 150)" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11.5" fill="currentColor" opacity=".6">' + t + '</text>';
  }
  function bar(x,w,h,color,tip,delay){
    return '<rect class="bar" style="animation-delay:' + (delay||0) + 'ms;fill:' + color + '" x="' + x + '" y="' + (260-h) + '" width="' + w + '" height="' + h + '" rx="6" data-tip="' + tip + '"/>';
  }
  function pt(cx,cy,color,tip,r,delay){
    return '<circle class="pt" style="animation-delay:' + (delay||0) + 'ms;fill:' + color + ';stroke:var(--panel2)" cx="' + cx + '" cy="' + cy + '" r="' + (r||6) + '" stroke-width="2" data-tip="' + tip + '"/>';
  }
  function seriesLine(pts,color,dash){
    var d = "M" + pts.map(function(p){ return p[0] + " " + p[1]; }).join(" L");
    return '<path class="draw" d="' + d + '" fill="none" style="stroke:' + color + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"'
      + (dash ? ' stroke-dasharray="1 8"' : '') + '/>';
  }
  function legendItem(color,label,round){
    return '<span><i style="background:' + color + (round ? ';height:9px;width:9px;border-radius:50%' : '') + '"></i>' + label + '</span>';
  }
  function svgWrap(inner,label){
    return '<svg viewBox="0 0 560 300" role="img" aria-label="' + label + '">' + inner + '</svg>';
  }

  var CHARTS = {
    nokia: function(){
      var years = [[70,"1998"],[160,"2001"],[250,"2004"],[340,"2007"],[430,"2010"],[520,"2013"]];
      var nokia = [[70,150],[160,95],[250,70],[340,55],[430,150],[520,225]];
      var apple = [[70,238],[160,232],[250,218],[340,192],[430,112],[520,62]];
      var samsung = [[70,228],[160,202],[250,176],[340,152],[430,106],[520,72]];
      var inner = gridLines() + yLabel("market position →")
        + seriesLine(nokia,PAL.coral) + seriesLine(apple,PAL.violet) + seriesLine(samsung,PAL.mint,true)
        + pt(340,55,PAL.amber,"Nokia · 2007 — peak era, before the fall",7,500)
        + pt(430,112,PAL.violet,"Apple · 2010 — iPhone-era growth",6,600)
        + pt(520,72,PAL.mint,"Samsung · 2013 — rival at the top",6,700)
        + pt(520,225,PAL.coral,"Nokia · 2013 — end of the decline",6,800)
        + xLabels(years);
      return { title:"Market position, 1998–2013", note:"thematic view",
        svg:svgWrap(inner,"Line chart: Nokia rises to a 2007 peak then declines while Apple and Samsung climb"),
        legend:legendItem(PAL.coral,"Nokia")+legendItem(PAL.violet,"Apple")+legendItem(PAL.mint,"Samsung") };
    },
    hospital: function(){
      var cats = [["Lead time",196,PAL.coral],["Age group",158,PAL.pink],["SMS reminder",128,PAL.violet],["Weekday",102,PAL.amber],["Scholarship",84,PAL.mint],["Neighbourhood",66,PAL.coral]];
      var inner = gridLines() + yLabel("no-show tendency →")
        + cats.map(function(c,i){ return bar(72+i*78, 48, c[1], c[2], c[0] + " · no-show factor explored", i*90); }).join("")
        + xLabels(cats.map(function(c,i){ return [96+i*78, c[0].split(" ")[0]]; }));
      return { title:"No-show factors explored", note:"sorted · thematic scale",
        svg:svgWrap(inner,"Bar chart of appointment no-show factors explored in the analysis"),
        legend:legendItem(PAL.coral,"appointment factors",true)+'<span>hover a bar for the factor</span>' };
    },
    superstore: function(){
      var cats = [["Furniture",168,72],["Office Supplies",128,96],["Technology",204,118]];
      var inner = gridLines() + yLabel("relative value →");
      cats.forEach(function(c,i){
        var x = 108 + i*158;
        inner += bar(x,52,c[1],PAL.amber,c[0]+" · sales",i*120)
               + bar(x+60,52,c[2],PAL.pink,c[0]+" · profit",i*120+60);
      });
      inner += xLabels(cats.map(function(c,i){ return [164+i*158, c[0]]; }));
      return { title:"Sales vs profit by category", note:"thematic scale",
        svg:svgWrap(inner,"Grouped bar chart comparing sales and profit across Superstore categories"),
        legend:legendItem(PAL.amber,"sales")+legendItem(PAL.pink,"profit") };
    },
    student: function(){
      var pts = [[90,224],[125,202],[155,216],[190,182],[220,194],[252,160],[285,172],[318,138],[350,150],[382,116],[415,128],[448,94],[482,104],[512,72],[170,238],[300,196],[430,160]];
      var cols = [PAL.mint,PAL.pink,PAL.amber,PAL.violet];
      var inner = gridLines() + yLabel("performance →")
        + '<path class="draw" d="M70 244 L530 58" style="stroke:' + PAL.mint + '" stroke-width="2.5" stroke-dasharray="7 8" stroke-linecap="round"/>'
        + pts.map(function(p,i){ return pt(p[0],p[1],cols[i%4],"Student record · 1 of 1,000 analysed",6.5,i*45); }).join("")
        + xLabels([[90,"low"],[300,"study / preparation →"],[512,"high"]]);
      return { title:"Performance vs preparation", note:"1,000 records · thematic",
        svg:svgWrap(inner,"Scatter plot showing student performance rising with preparation"),
        legend:legendItem(PAL.mint,"trend")+legendItem(PAL.pink,"student records",true) };
    },
    olympics: function(){
      var rows = [["Gold",400,PAL.amber],["Silver",330,PAL.pink],["Bronze",262,PAL.coral]];
      var inner = '<g stroke="currentColor" opacity=".12">'
        + [150,260,370,480].map(function(x){ return '<path d="M' + x + ' 34V252"/>'; }).join("") + '</g>'
        + rows.map(function(r,i){
            var y = 52 + i*72;
            return '<text x="128" y="' + (y+30) + '" text-anchor="end" font-family="JetBrains Mono,monospace" font-size="13" fill="currentColor" opacity=".75">' + r[0] + '</text>'
              + '<rect class="hbar" style="animation-delay:' + (i*130) + 'ms;fill:' + r[2] + '" x="142" y="' + y + '" width="' + r[1] + '" height="44" rx="9" data-tip="' + r[0] + ' medals · medal patterns explored"/>';
          }).join("")
        + '<text x="142" y="286" font-family="JetBrains Mono,monospace" font-size="12" fill="currentColor" opacity=".68">medal patterns · participation trends · country performance</text>';
      return { title:"Medals under the microscope", note:"thematic scale",
        svg:svgWrap(inner,"Horizontal bar chart of Olympic gold, silver and bronze medal patterns"),
        legend:legendItem(PAL.amber,"gold",true)+legendItem(PAL.pink,"silver",true)+legendItem(PAL.coral,"bronze",true) };
    },
    yelp: function(){
      var C = 2*Math.PI*88;
      function seg(frac,off,color,tip){
        return '<circle cx="168" cy="150" r="88" fill="none" style="stroke:' + color + '" stroke-width="44" '
          + 'stroke-dasharray="' + (frac*C-4) + ' ' + C + '" stroke-dashoffset="' + (-off*C) + '" '
          + 'transform="rotate(-90 168 150)" data-tip="' + tip + '"/>';
      }
      var rows = [["Positive",196,PAL.mint],["Neutral",104,PAL.amber],["Negative",76,PAL.coral]];
      var inner = seg(.55,0,PAL.mint,"Positive reviews · sentiment class")
        + seg(.25,.55,PAL.amber,"Neutral reviews · sentiment class")
        + seg(.20,.80,PAL.coral,"Negative reviews · sentiment class")
        + '<text x="168" y="144" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="21" font-weight="700" fill="currentColor">Yelp</text>'
        + '<text x="168" y="168" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" fill="currentColor" opacity=".65">sentiment</text>'
        + rows.map(function(r,i){
            var y = 66 + i*66;
            return '<text x="322" y="' + (y+24) + '" font-family="JetBrains Mono,monospace" font-size="12.5" fill="currentColor" opacity=".78">' + r[0] + '</text>'
              + '<rect class="hbar" style="animation-delay:' + (i*130) + 'ms;fill:' + r[2] + '" x="322" y="' + (y+32) + '" width="' + r[1] + '" height="17" rx="6" data-tip="' + r[0] + ' polarity · TextBlob scoring"/>';
          }).join("");
      return { title:"Review sentiment mix", note:"TextBlob · thematic",
        svg:svgWrap(inner,"Donut chart of Yelp review sentiment: positive, neutral and negative"),
        legend:legendItem(PAL.mint,"positive",true)+legendItem(PAL.amber,"neutral",true)+legendItem(PAL.coral,"negative",true) };
    }
  };

  var slicerWrap = document.getElementById("slicerChips"),
      selectWrap = document.getElementById("projSelect"),
      pdashMain = document.getElementById("pdashMain"),
      pdashCount = document.getElementById("pdashCount"),
      pdashTip = document.getElementById("pdashTip"),
      activeFilter = "all", activeProject = 0;

  SLICERS.forEach(function(s){
    var count = s.id === "all" ? PROJECTS.length
      : PROJECTS.filter(function(p){ return p.cats.indexOf(s.id) > -1; }).length;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "slicer" + (s.id === "all" ? " active" : "");
    b.setAttribute("aria-pressed", s.id === "all" ? "true" : "false");
    b.innerHTML = s.label + "<small>" + count + "</small>";
    b.addEventListener("click", function(){ setFilter(s.id, b); });
    slicerWrap.appendChild(b);
  });

  PROJECTS.forEach(function(p, i){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "proj-item";
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = '<span class="pi-num">' + p.n + '</span>'
      + '<span class="pi-text"><b>' + p.short + '</b><small>' + p.ctx + '</small></span>'
      + '<span class="pi-arrow" aria-hidden="true">→</span>';
    b.addEventListener("click", function(){ selectProject(i, true); });
    selectWrap.appendChild(b);
  });

  function visibleProjects(){
    return PROJECTS.map(function(p,i){ return i; })
      .filter(function(i){ return activeFilter === "all" || PROJECTS[i].cats.indexOf(activeFilter) > -1; });
  }

  function setFilter(id, btn){
    activeFilter = id;
    slicerWrap.querySelectorAll(".slicer").forEach(function(el){
      var on = el === btn;
      el.classList.toggle("active", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var vis = visibleProjects();
    selectWrap.querySelectorAll(".proj-item").forEach(function(el, i){
      el.hidden = vis.indexOf(i) === -1;
    });
    pdashCount.textContent = vis.length === PROJECTS.length
      ? PROJECTS.length + " projects"
      : vis.length + " of " + PROJECTS.length + " projects";
    if(vis.indexOf(activeProject) === -1) selectProject(vis[0], true);
  }

  function renderProject(i){
    var p = PROJECTS[i], chart = CHARTS[p.chart]();
    document.getElementById("pdashKpis").innerHTML = p.kpis.map(function(k, j){
      return '<div class="kpi c' + (j+1) + '"><div class="v">' + k.v + '</div><div class="l">' + k.l + '</div></div>';
    }).join("");
    document.getElementById("chartTitle").textContent = chart.title;
    document.getElementById("chartNote").textContent = chart.note;
    document.getElementById("pdashChart").innerHTML = chart.svg;
    document.getElementById("chartLegend").innerHTML = chart.legend;
    var ctx = document.getElementById("projCtx");
    ctx.textContent = p.ctx;
    ctx.style.color = p.ctxColor;
    document.getElementById("projTitle").textContent = p.title;
    document.getElementById("projDesc").textContent = p.desc;
    document.getElementById("projInsights").innerHTML = p.insights.map(function(t){
      return "<li>" + t + "</li>";
    }).join("");
    document.getElementById("projTools").innerHTML = p.tools.map(function(t){
      return "<span>" + t + "</span>";
    }).join("");
    var gh = document.getElementById("projGithub");
    gh.href = p.github;
    document.getElementById("projGithubLabel").textContent = p.ghLabel;
    selectWrap.querySelectorAll(".proj-item").forEach(function(el, j){
      el.classList.toggle("active", j === i);
      el.setAttribute("aria-pressed", j === i ? "true" : "false");
    });
    /* draw line series in */
    if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      document.querySelectorAll("#pdashChart .draw").forEach(function(path){
        if(path.getAttribute("stroke-dasharray")) return;
        var len = path.getTotalLength();
        path.style.strokeDasharray = len;
        path.style.strokeDashoffset = len;
        path.getBoundingClientRect();
        path.style.transition = "stroke-dashoffset 1.1s cubic-bezier(.4,0,.2,1)";
        path.style.strokeDashoffset = "0";
      });
    }
  }

  function selectProject(i, animate){
    if(i === activeProject && animate && pdashMain.dataset.ready) return;
    activeProject = i;
    if(animate && pdashMain.dataset.ready
       && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      pdashMain.classList.add("switching");
      setTimeout(function(){
        renderProject(i);
        pdashMain.classList.remove("switching");
      }, 185);
    } else {
      renderProject(i);
    }
    pdashMain.dataset.ready = "1";
  }
  selectProject(0, false);

  /* chart tooltips */
  var chartBox = document.getElementById("pdashChart");
  function showTip(text, x, y){
    pdashTip.textContent = text;
    pdashTip.hidden = false;
    var w = pdashTip.offsetWidth;
    pdashTip.style.left = Math.max(10, Math.min(x + 14, window.innerWidth - w - 10)) + "px";
    pdashTip.style.top = Math.max(10, y - 46) + "px";
  }
  chartBox.addEventListener("mousemove", function(ev){
    var t = ev.target.closest ? ev.target.closest("[data-tip]") : null;
    if(t) showTip(t.getAttribute("data-tip"), ev.clientX, ev.clientY);
    else pdashTip.hidden = true;
  });
  chartBox.addEventListener("mouseleave", function(){ pdashTip.hidden = true; });
  chartBox.addEventListener("click", function(ev){
    var t = ev.target.closest ? ev.target.closest("[data-tip]") : null;
    if(t){ showTip(t.getAttribute("data-tip"), ev.clientX, ev.clientY);
      setTimeout(function(){ pdashTip.hidden = true; }, 2200); }
  });

  /* ==========================================================
     5. EXPERIENCE TIMELINE
     ========================================================== */
  var timeline = document.getElementById("timeline");
  EXPERIENCE.forEach(function(e){
    var d = document.createElement("div");
    d.className = "exp reveal";
    var initials = e.org === "Orange" ? "ODC" : e.org;
    d.innerHTML =
      '<div class="exp-dot" style="background:' + e.color + '" aria-hidden="true">' + initials + '</div>'
      + '<div class="exp-card panel"><div class="exp-head"><h3>' + (e.org === "Orange" ? "Orange Digital Center" : e.org === "DEPI" ? "Digital Egypt Pioneers (DEPI)" : e.org === "GDG" ? "GDG on Campus" : "ITIDA") + '</h3>'
      + '<span class="exp-role" style="color:var(--muted)">' + e.role + '</span>'
      + (e.now ? '<span class="exp-now">● CURRENT</span>' : '')
      + '</div><p>' + e.desc + '</p></div>';
    timeline.appendChild(d);
  });

  /* ==========================================================
     6. REVEAL-ON-SCROLL ANIMATIONS
     ========================================================== */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, {threshold:.05, rootMargin:'0px 0px 160px 0px'}) : null;
  document.querySelectorAll(".reveal:not(.in)").forEach(function(el){
    if(io) io.observe(el); else el.classList.add("in");
  });
  /* safety net: nothing may stay invisible */
  setTimeout(function(){
    document.querySelectorAll(".reveal:not(.in)").forEach(function(el){
      var r = el.getBoundingClientRect();
      if(r.top < window.innerHeight + 400) el.classList.add("in");
    });
  }, 1600);

  /* ==========================================================
     7. HERO ANIMATIONS
     KPI counters, line chart draw-in, toolkit bars, focus donut.
     ========================================================== */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-count]").forEach(function(el){
    var target = parseInt(el.getAttribute("data-count"), 10);
    if(reduced){ el.textContent = target; return; }
    var start = null;
    function step(ts){
      if(!start) start = ts;
      var p = Math.min((ts - start) / 1300, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  var line = document.getElementById("heroLine");
  if(line && !reduced){
    var len = line.getTotalLength();
    line.style.strokeDasharray = len;
    line.style.strokeDashoffset = len;
    line.getBoundingClientRect();
    line.style.transition = "stroke-dashoffset 1.8s cubic-bezier(.4,0,.2,1) .2s";
    line.style.strokeDashoffset = "0";
    var area = document.getElementById("heroArea");
    area.style.transition = "opacity 1.2s ease 1s";
    requestAnimationFrame(function(){ area.style.opacity = "1"; });
  } else if(line){
    document.getElementById("heroArea").style.opacity = "1";
  }

  document.querySelectorAll("#heroBars i").forEach(function(bar, i){
    var h = bar.getAttribute("data-h") + "%";
    if(reduced){ bar.style.height = h; return; }
    setTimeout(function(){ bar.style.height = h; }, 250 + i * 110);
  });

  var CIRC = 2 * Math.PI * 40;
  document.querySelectorAll(".donut .seg").forEach(function(seg){
    var frac = parseFloat(seg.getAttribute("data-seg")),
        off = parseFloat(seg.getAttribute("data-off"));
    seg.style.strokeDasharray = (frac * CIRC - 3) + " " + CIRC;
    seg.style.strokeDashoffset = reduced ? (-off * CIRC) : CIRC;
    if(!reduced){
      seg.getBoundingClientRect();
      requestAnimationFrame(function(){ seg.style.strokeDashoffset = (-off * CIRC); });
    }
  });
})();
