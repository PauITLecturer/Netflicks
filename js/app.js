/*  ==========  UNIVERSAL NAVBAR  ==========  */
const navHtml = `<header>
  <h1 class="logo" onclick="location.href='index.html'">NetFlicks</h1>
  <nav>
    <a href="index.html" class="nav-link">Home</a>
    <a href="movies.html" class="nav-link">Movies</a>
    <a href="tv.html" class="nav-link">TV Shows</a>
    <a href="dashboard.html" class="nav-link">Dashboard</a>
  </nav>
  <div class="account">
    <span class="search-icon" onclick="dummySearch()">🔍</span>
    <span class="bell" onclick="alert('New episode available')"></span>
    <a href="profile.html" class="avatar">Ethan</a>
  </div>
</header>`;
document.body.insertAdjacentHTML('afterbegin', navHtml);
const here = location.pathname.split('/').pop();
document.querySelectorAll('.nav-link').forEach(a => {
  if (a.getAttribute('href') === here) a.classList.add('active');
});

/*  ==========  HELPERS  ==========  */
function dummySearch() {
  const term = prompt('Search', 'horror');
  if (term) alert(`Showing results for "${term}"…\n(algorithm seeded for User-817)`);
}
function mockPlay(title) {
  const toast = document.getElementById('toast');
  if (!toast) { alert(`Resuming "${title}"`); return; }
  toast.style.display = 'block'; let sec = 5;
  const t = setInterval(() => {
    sec--; toast.textContent = `Next episode starts in ${sec} seconds…`;
    if (sec === 0) { clearInterval(t); toast.style.display = 'none'; }
  }, 1000);
}

/*  ==========  PAGE-SPECIFIC CODE  ==========  */
const page = location.pathname.split('/').pop();   // index.html, movies.html, etc.

/*  -----  INDEX  -----  */
if (page === 'index.html') {
  const base = "https://image.tmdb.org/t/p/w500";
  const cont = [
    {title:"Hereditary",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/4GFPuL14eXi66V96xBWY73Y9PfR.jpg",left:"32 min left",prog:62},
    {title:"The Last of Us",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg",left:"S1-E5  38 min left",prog:54,newEp:true},
    {title:"Aspen Extreme",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/dOtbyZNnVAO0UWXB0MNp49CTH8q.jpg",left:"23 min left",prog:71},
    {title:"27 Dresses",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/rEfourJfgEyKiewwH8ZkUYt9AqE.jpgg",left:"42 min left",prog:45},
    {title:"Eddie The Eagle",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/r562gvTRVHnDSvG7MrKHEECSn1V.jpg",left:"15 min left",prog:85},
    {title:"Midsommar",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/7LEI8ulZzO5gy9Ww2NVCrKmHeDZ.jpg",left:"1 h 12 min left",prog:38}
  ];
  const saved = [
    {title:"Say Yes to the Dress",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/8mP8C5czmUnTdVQDokmSUNj95tP.jpg"},
    {title:"Don't Tell the Bride",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/wiBsqSQlDmZKiXOLZmeosCfj9pR.jpg"},
    {title:"McConkey",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/35dU023SG31Rchjl6oumcGE8HB3.jpg"},
    {title:"Spirit of the Peaks",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/hgMLInTRkrTbbKb6ATdlGxn72rM.jpg"}
  ];
  const reco = [
    {title:"The Ritual",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/uubL8yvtEBjz3V7DFQHjCuSQO8w.jpg",match:98},
    {title:"Cabin Fever",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/vaUkSL7PbeeKfdFKOh9TYR9M1ds.jpg",match:96},
    {title:"Free Solo",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/v4QfYZMACODlWul9doN9RxE99ag.jpg",match:94},
    {title:"The Proposal",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/aEqtJDj8MvSDQwzggvcOfFTZMw.jpg",match:88},
    {title:"Star Trek: Strange New Worlds",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/w6KapI2JvrCkOPmQhkwYPJNjqeo.jpg",match:92}
  ];
  const buildRow=(id,list)=>{
    const box=document.getElementById(id),strip=document.createElement('div');strip.className='row';
    list.forEach(m=>{
      const t=document.createElement('div');t.className='tile';
      t.innerHTML=`<img src="${m.poster}" alt="${m.title}" onerror="this.src='https://source.unsplash.com/200x300/?${m.title}'">
                   <div class="play-icon">▶</div>${m.newEp?'<div class="badge">NEW</div>':''}
                   <div class="progress"><div class="progress-bar" style="width:${m.prog||0}%"></div></div>
                   <div class="meta">${m.title}<br><small>${m.left||''}${m.match?' '+m.match+' % Match':''}</small></div>`;
      t.onclick=()=>mockPlay(m.title);
      strip.appendChild(t);
    });box.appendChild(strip);
  };
  buildRow('continue',cont);buildRow('watchlist',saved);buildRow('recommended',reco);
}

/*  -----  MOVIES  -----  */
if (page === 'movies.html') {
  const base = "https://image.tmdb.org/t/p/w500";
  const recommended=[
    {title:"Let The Right One In",poster:"https://resizing.flixster.com/oLNICHyrHLPL5plt1nbXPHeHTy8=/fit-in/180x240/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p183697_p_v12_ao.jpg",match:98},
    {title:"Alien",poster:"https://resizing.flixster.com/4uZ_1paESM2WNszw2diZqqvAS-o=/fit-in/180x240/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p2571_p_v8_aw.jpg",match:96},
    {title:"Anyone But You",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/5qHoazZiaLe7oFBok7XlUhg96f2.jpg",match:94},
    {title:"Patch Adams",poster:"https://i0.wp.com/i5.walmartimages.com/seo/Patch-Adams-Movie-Poster-11-x-17_0cc03599-6dfa-451d-8361-bf7c8b558319.da8d93f3645ac074f2f0823338d1fa55.jpeg?resize=788%2C788&ssl=1",match:88},
    {title:"Contagion",poster:"https://www.themoviedb.org/t/p/w600_and_h900_bestv2/qL0IooP0bjXy0KXl9KEyPo22ll0.jpg",match:92}
  ];
  const horrors=[
    {title:"Halloween",poster:"https://resizing.flixster.com/TQRGyOeP2Hgzi4SBn4YV9b2LgE8=/fit-in/180x240/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p3499_p_v10_ae.jpg",runtime:127,prog:62},
    {title:"Shaun of The Dead",poster:"https://resizing.flixster.com/8gTezAOTdHQ3WUfa5Y7voYF6jLM=/fit-in/180x240/v2/https://resizing.flixster.com/uHQze3m0zFvdGIj6ncFvXlopht4=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzFjMTU5MjI4LWIxOTYtNDVhZS04OTZjLTZiZmU0NmNhZTI0OS5qcGc=",runtime:148,prog:38},
    {title:"The Babadook",poster:"https://resizing.flixster.com/sfWYkCxiRd-7ob2nUy_oxJEQ4-E=/fit-in/180x240/v2/https://resizing.flixster.com/p78CBYP1LZ5ZtyD594wOS2t9B0s=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2I1MzBlZjJlLTdlZTktNDg4ZS1hZGFmLThmMDc5MDEzNGQwZi5qcGc=",runtime:109},
    {title:"Train to Busan",poster:"https://resizing.flixster.com/1hsBr2ExMPtRnwcO_x6JkfyBOtA=/fit-in/180x240/v2/https://resizing.flixster.com/GyEHnjx27V_miqO8LgR_SjqPjDs=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2Y0OGRkNTc2LWMzZGMtNDljMS05NDhlLWZhMzU1NDIzMGZkMC53ZWJw"},
    {title:"Night of the Living Dead",poster:"https://resizing.flixster.com/hJtVIvZUkUc5rG6AD-LQEExejBw=/fit-in/180x240/v2/https://resizing.flixster.com/KgRRZ0W0mHyTA5z_JrWGrOOdrcs=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzY2MWVkNGE5LWJjOTYtNGVhMC05MzViLTYyM2YyZWM5MzNkNy53ZWJw"}
  ];
  const romances=[
    {title:"Love Actually",poster:"https://resizing.flixster.com/3ssgHUE8VG047GN9u3bqQHj90IY=/fit-in/180x240/v2/https://resizing.flixster.com/h6Nv5hYVagkcx83i1_7Xm7L2SlY=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzBiYzk2YzU0LTg2NWMtNDI2ZC1iMTRmLTRmMzY3YjNhYTlkNS5qcGc=",prog:45},
    {title:"Dirty Dancing",poster:"https://resizing.flixster.com/tTkS39c3jpMCMPa0Ax_HqIf3fm4=/fit-in/180x240/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/NowShowing/2027/2027_aa.jpg"},
    {title:"About Time",poster:"https://resizing.flixster.com/x5fv--q1WBNTrVmd1H23bPaXFew=/fit-in/180x240/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9564054_p_v8_ak.jpg"},
    {title:"Romeo & Juliet",poster:"https://resizing.flixster.com/BX7Lv8eRb8WYanej_XLF58ugLLw=/fit-in/180x240/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p18647_p_v12_bc.jpg"},
    {title:"Notting Hill",poster:"https://resizing.flixster.com/6Q1GPmWK6Zu7p-8THiPX3_HDj-Q=/fit-in/180x240/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p22928_p_v13_aq.jpg",match:93}
  ];
  const gamings=[
    {title:"Sonic The Hedgehog 3",poster:"https://resizing.flixster.com/6tf59kk2EwI2AWmzSbHLHG6apBw=/fit-in/180x240/v2/https://resizing.flixster.com/5yCDU3YndW2EIWaEwH1FydaMwZI=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2E0MGM5YTk5LTdhY2UtNGYzNS04NGVmLTJlNjRkYjljNjQ4ZS5qcGc=",prog:85},
    {title:"Gran Turismo",poster:"https://resizing.flixster.com/0SBOT90qGpYEuUK7TUywTS6zSjA=/fit-in/180x240/v2/https://resizing.flixster.com/vh4hku_jZ4dVNC3Sdhtzt9pFlxs=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzViN2RhN2I5LWIwNWEtNDIyZi04YTdiLWQyZjk4YTAzZGRiMy5qcGc="},
    {title:"Super Mario Bros",poster:"https://resizing.flixster.com/-NKi376avuUz6vzaZgW5z4dBkxE=/fit-in/180x240/v2/https://resizing.flixster.com/nQN8KYVFA4fD23Li3TCLwKYz8GA=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2JlYWVjZDdiLTMyYjMtNDgzNy1iN2M0LTgzYWZkODIzMmZmOS5qcGc="},
    {title:"Tomb Raider",poster:"https://resizing.flixster.com/BfaAkzjipNb46ok2_Q6OiqmgBls=/fit-in/180x240/v2/https://resizing.flixster.com/SJtrwGdCkexVlYSwBT9KfOm1rBM=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2Q1MTI2YTc2LTBiOTktNDEwNi1iZGUyLTE0NzA0NTkwNzQ5Mi53ZWJw"}
  ];
  const sports=[
    {title:"Deep Powder Dreams",poster:"https://image.tmdb.org/t/p/w500/8H8QSN2XCeJyVeyLpj7RpT3t8dZ.jpg",prog:71},
    {title:"Free Solo",poster:"https://image.tmdb.org/t/p/w500/9ErnL9v6XrV61Ge9iH4f1YfA6xL.jpg"},
    {title:"The Fourth Phase",poster:"https://image.tmdb.org/t/p/w500/A4H0YkCG7SLP2V0A4GpV6QA6vVM.jpg"},
    {title:"McConkey",poster:"https://image.tmdb.org/t/p/w500/7j9HXjH7qPMQpvIPrjHfKPbV3Br.jpg"}
  ];
  const buildRow=(id,list)=>{
    const box=document.getElementById(id),strip=document.createElement('div');strip.className='row';
    list.forEach(m=>{
      const t=document.createElement('div');t.className='tile';
      t.innerHTML=`<img src="${m.poster}" alt="${m.title}" onerror="this.src='https://source.unsplash.com/200x300/?${m.title}'">
                   <div class="play-icon">▶</div>
                   <div class="progress"><div class="progress-bar" style="width:${m.prog||0}%"></div></div>
                   <div class="meta">${m.title}<br><small>${m.runtime?Math.floor(m.runtime/60)+'h '+m.runtime%60+'m':''}${m.match?' '+m.match+' % Match':''}</small></div>`;
      t.onclick=()=>mockPlay(m.title);
      strip.appendChild(t);
    });box.appendChild(strip);
  };
  buildRow('recommended',recommended);buildRow('horror',horrors);buildRow('romance',romances);buildRow('gaming',gamings);buildRow('sports',sports);
}

/*  -----  TV  -----  */
if (page === 'tv.html') {
  const base="https://image.tmdb.org/t/p/w500";
  const recommended=[
    {title:"The Last of Us",poster:"https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",eps:9,newEp:true,match:98},
    {title:"Stranger Things",poster:"https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",eps:42,match:96},
    {title:"Outlander",poster:"https://image.tmdb.org/t/p/w500/58uALsldMpQZ8fQvXkGX6ZjL6LG.jpg",eps:67,match:88},
    {title:"3 Body Problem",poster:"https://image.tmdb.org/t/p/w500/uGyiewjSBB6C9L5k3y36cPlBc5t.jpg",eps:8,match:94},
    {title:"Queen Charlotte",poster:"https://image.tmdb.org/t/p/w500/3r4LYaX8jA6O5Ksgn1Xk6K5E7yK.jpg",eps:6,match:85}
  ];
  const horrors=[
    {title:"Stranger Things",poster:"https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",eps:42,newEp:true},
    {title:"The Haunting of Hill House",poster:"https://image.tmdb.org/t/p/w500/4kMbjw6k9bfNOqBsdm2a6Y5jCrB.jpg",eps:10},
    {title:"Wednesday",poster:"https://image.tmdb.org/t/p/w500/j6X8N9H6G7d5a4NQ1Z5jCrBsdm2.jpg",eps:8},
    {title:"Scream: The TV Series",poster:"https://image.tmdb.org/t/p/w500/4kMbjw6k9bfNOqBsdm2a6Y5jCrB.jpg",eps:30}
  ];
  const romances=[
    {title:"Outlander",poster:"https://image.tmdb.org/t/p/w500/58uALsldMpQZ8fQvXkGX6ZjL6LG.jpg",eps:67},
    {title:"Queen Charlotte",poster:"https://image.tmdb.org/t/p/w500/3r4LYaX8jA6O5Ksgn1Xk6K5E7yK.jpg",eps:6},
    {title:"Bridgerton",poster:"https://image.tmdb.org/t/p/w500/4kMbjw6k9bfNOqBsdm2a6Y5jCrB.jpg",eps:24},
    {title:"The Summer I Turned Pretty",poster:"https://image.tmdb.org/t/p/w500/4kMbjw6k9bfNOqBsdm2a6Y5jCrB.jpg",eps:20},
    {title:"Heartstopper",poster:"https://image.tmdb.org/t/p/w500/4DTt3kNG7uYHD3MRpFSHy5W0GXK.jpg",eps:16,newEp:true,match:94}
  ];
  const gamings=[
    {title:"The Last of Us",poster:"https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",eps:9,newEp:true},
    {title:"3 Body Problem",poster:"https://image.tmdb.org/t/p/w500/uGyiewjSBB6C9L5k3y36cPlBc5t.jpg",eps:8},
    {title:"High Score",poster:"https://image.tmdb.org/t/p/w500/4kMbjw6k9bfNOqBsdm2a6Y5jCrB.jpg",eps:6},
    {title:"Arcane",poster:"https://image.tmdb.org/t/p/w500/4kMbjw6k9bfNOqBsdm2a6Y5jCrB.jpg",eps:9}
  ];
  const buildRow=(id,list)=>{
    const box=document.getElementById(id),strip=document.createElement('div');strip.className='row';
    list.forEach(m=>{
      const t=document.createElement('div');t.className='tile';
      t.innerHTML=`<img src="${m.poster}" alt="${m.title}" onerror="this.src='https://source.unsplash.com/200x300/?${m.title}'">
                   <div class="play-icon">▶</div>
                   ${m.newEp?'<div class="badge">NEW</div>':''}
                   <div class="meta">${m.title}<br><small>${m.eps} episodes${m.match?' '+m.match+' % Match':''}</small></div>`;
      t.onclick=()=>mockPlay(m.title);
      strip.appendChild(t);
    });box.appendChild(strip);
  };
  buildRow('recommended',recommended);buildRow('horror',horrors);buildRow('romance',romances);buildRow('gaming',gamings);
}

/*  -----  DASHBOARD  -----  */
if (page === 'dashboard.html') {
  const base="https://image.tmdb.org/t/p/w500";
  const diary=[
    /* Mon */[{g:'health',t:'19:30-21:15'},{g:'horror',t:'22:00-23:10'}],
    /* Tue */[{g:'romance',t:'14:00-16:30'},{g:'gaming',t:'17:00-19:00'},{g:'sports',t:'20:00-21:15'},{g:'health',t:'22:30-00:45'}],
    /* Wed */[{g:'lgbtq',t:'14:30-16:00'},{g:'health',t:'19:15-21:20'},{g:'gaming',t:'22:00-23:10'}],
    /* Thu */[{g:'health',t:'19:45-22:30'},{g:'sports',t:'22:40-23:25'}],
    /* Fri */[{g:'romance',t:'20:00-22:00'}],
    /* Sat */[{g:'romance',t:'21:00-23:10'}],
    /* Sun */[{g:'romance',t:'20:30-22:40'},{g:'horror',t:'23:15-00:50'}],
    /* week 2 */
    /* Mon */[{g:'health',t:'19:20-21:30'},{g:'horror',t:'22:00-23:10'}],
    /* Tue */[{g:'romance',t:'13:30-15:45'},{g:'gaming',t:'16:00-18:30'},{g:'health',t:'20:00-22:00'},{g:'horror',t:'22:30-01:00'}],
    /* Wed */[{g:'health',t:'19:00-21:20'},{g:'gaming',t:'22:00-23:10'}],
    /* Thu */[{g:'health',t:'19:30-21:50'},{g:'gaming',t:'22:00-23:10'}],
    /* Fri */[{g:'romance',t:'20:15-22:30'}],
    /* Sat */[{g:'romance',t:'20:00-22:00'}],
    /* Sun */[{g:'romance',t:'21:00-23:20'}],
    /* week 3 */
    /* Mon */[{g:'health',t:'19:40-21:50'},{g:'horror',t:'22:00-23:10'}],
    /* Tue */[{g:'romance',t:'14:45-17:00'},{g:'gaming',t:'17:30-20:00'},{g:'sports',t:'20:30-21:45'},{g:'health',t:'22:00-00:30'}],
    /* Wed */[{g:'health',t:'19:10-21:00'},{g:'gaming',t:'22:00-23:10'}],
    /* Thu */[{g:'health',t:'19:25-21:15'},{g:'sports',t:'21:30-22:20'}],
    /* Fri */[{g:'romance',t:'20:00-22:10'}],
    /* Sat */[{g:'romance',t:'20:30-22:45'},{g:'horror',t:'23:30-01:10'}],
    /* Sun */[{g:'romance',t:'20:00-22:00'}],
    /* week 4 */
    /* Mon */[{g:'health',t:'19:15-21:25'},{g:'horror',t:'22:00-23:10'}],
    /* Tue */[{g:'romance',t:'15:00-17:30'},{g:'gaming',t:'18:00-20:30'},{g:'health',t:'21:00-23:00'},{g:'horror',t:'23:30-01:30'}],
    /* Wed */[{g:'health',t:'19:00-21:30'},{g:'sports',t:'22:00-22:45'}],
    /* Thu */[{g:'health',t:'20:00-21:20'},{g:'gaming',t:'22:00-22:30'}],
    /* Fri */[{g:'romance',t:'20:00-22:15'}],
    /* Sat */[{g:'romance',t:'21:00-23:30'}],
    /* Sun */[{g:'romance',t:'20:00-22:20'}]
  ];
  /*  single LGBTQ title on Wed 14:30  */
  diary[2][0].title="The Pass";diary[2][0].g="lgbtq";

  const counts={horror:0,gaming:0,sports:0,romance:0,health:0,lgbtq:0};
  const cal=document.getElementById('calendar');
  diary.forEach((day,i)=>{
    const cell=document.createElement('div');cell.className='day';
    cell.innerHTML=`<div class="date">${i+1}</div>`;
    day.forEach(b=>{
      const bar=document.createElement('div');bar.className='bar '+b.g;
      const time=document.createElement('div');time.className='time';time.textContent=b.t;
      cell.appendChild(bar);cell.appendChild(time);
      counts[b.g]++;
    });
    cal.appendChild(cell);
  });
  const total=Object.values(counts).reduce((a,b)=>a+b,0);
  ['horror','gaming','sports','romance','health','lgbtq'].forEach(g=>document.getElementById('c-'+g).textContent=(counts[g]*100/total).toFixed(1));
}

/*  -----  PROFILE  -----  */
if (page === 'profile.html') {
  // nothing to render – static HTML already present
}
