(() => {
  const data = window.DIRECTORY_DATA;
  if (!data) return;
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const identity = $('#identityGrid');
  if (identity) identity.innerHTML = [
    ['NAMA',data.profile.name],['NIM',data.profile.nim],['KELAS',data.profile.class],['MATA KULIAH',data.profile.course]
  ].map(([k,v])=>`<div class="identity-item"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('');

  const cardHTML = h => `<article class="hadith-card" data-category="${esc(h.category)}" data-search="${esc((h.title+' '+h.subtitle+' '+h.theme+' '+h.tags.join(' ')).toLowerCase())}"><div class="hadith-card-top"><span class="card-number">${h.number} / 06</span><span class="card-arrow">↗</span></div><div class="card-arabic" dir="rtl" lang="ar">${esc(h.title)}</div><div class="card-kicker">${esc(h.subtitle)}</div><h3>${esc(h.theme)}</h3><p class="card-source">${esc(h.source.split('.')[0])}</p><div class="card-tags">${h.tags.slice(0,2).map(t=>`<span>${esc(t)}</span>`).join('')}</div><a class="card-open" href="hadis/${h.number}-${h.slug}.html">Buka kajian lengkap <span>→</span></a></article>`;
  const grid = $('#hadithGrid');
  if (grid) {
    grid.innerHTML = data.hadiths.map(cardHTML).join('');
    $('#allCount').textContent = String(data.hadiths.length).padStart(2,'0');
    let filter = 'all';
    const runFilter = () => {
      const q = ($('#hadithSearch')?.value || '').trim().toLowerCase(); let shown=0;
      $$('.hadith-card',grid).forEach(card=>{const okFilter=filter==='all'||card.dataset.category===filter; const okSearch=!q||card.dataset.search.includes(q); card.hidden=!(okFilter&&okSearch); if(!card.hidden)shown++;});
      $('#emptyState').hidden=shown!==0;
    };
    $('#hadithSearch')?.addEventListener('input',runFilter);
    $$('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{$$('.filter-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');filter=btn.dataset.filter;runFilter();}));
  }
  const branches = $('#conceptBranches');
  if (branches) branches.innerHTML = data.hadiths.map(h=>`<a class="concept-node" href="hadis/${h.number}-${h.slug}.html"><span class="node-number">${h.number}</span><span class="node-copy"><b>${esc(h.subtitle)}</b><small>${esc(h.category)} · ${esc(h.theme)}</small></span><span class="node-arrow">↗</span></a>`).join('');

  const renderRefs = (id, arr) => {const el=$(id); if(!el)return; el.innerHTML=arr.map((r,i)=>`<a class="reference-item" href="${esc(r.url)}" target="_blank" rel="noopener"><span class="ref-index">${String(i+1).padStart(2,'0')}</span><span class="ref-copy"><b>${esc(r.name)}</b><small>${esc(r.author)}${r.edition?' · '+esc(r.edition):''}${r.publisher?' · '+esc(r.publisher):''}${r.note?' · '+esc(r.note):''}</small></span><span class="ref-arrow">↗</span></a>`).join('');};
  renderRefs('#hadithRefs',data.bibliography.hadith);renderRefs('#managementRefs',data.bibliography.management);renderRefs('#ulumRefs',data.bibliography.ulum);

  const mobileMenu=$('#mobileMenu'), nav=$('#mainNav');
  mobileMenu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');mobileMenu.setAttribute('aria-expanded',String(open));});
  $$('.nav-link').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mobileMenu?.setAttribute('aria-expanded','false');}));
  const sections=$$('main section[id]'), navLinks=$$('.nav-link');
  const updateNav=()=>{let current='beranda';sections.forEach(s=>{if(window.scrollY>=s.offsetTop-150)current=s.id;});navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+current));const max=document.documentElement.scrollHeight-window.innerHeight;$('#readingProgress').style.width=(max>0?window.scrollY/max*100:0)+'%';};
  window.addEventListener('scroll',updateNav,{passive:true});updateNav();
  const themeBtn=$('#themeToggle');
  if(localStorage.getItem('almaktabah-theme')==='dark')document.documentElement.classList.add('dark');
  themeBtn?.addEventListener('click',()=>{document.documentElement.classList.toggle('dark');localStorage.setItem('almaktabah-theme',document.documentElement.classList.contains('dark')?'dark':'light');});
  const textarea=$('#reflectionText'), status=$('#reflectionStatus');
  if(textarea){textarea.value=localStorage.getItem('almaktabah-reflection')||'';textarea.addEventListener('input',()=>localStorage.setItem('almaktabah-reflection',textarea.value));$('#copyReflection')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(textarea.value);status.textContent='Refleksi berhasil disalin.';}catch(e){textarea.select();status.textContent='Pilih teks lalu salin secara manual.';}});$('#clearReflection')?.addEventListener('click',()=>{textarea.value='';localStorage.removeItem('almaktabah-reflection');status.textContent='Kolom refleksi dibersihkan.';});}
})();