(() => {
  const data=window.DIRECTORY_DATA;if(!data)return;
  const id=document.body.dataset.hadithId;const h=data.hadiths.find(x=>x.id===id);if(!h)return;
  const $=s=>document.querySelector(s);const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.title=`Hadis ${h.number} — Al-Maktabah Al-Idariyah`;
  $('#detailTitle').textContent=h.title;$('#detailSubtitle').textContent=h.subtitle;$('#detailTags').innerHTML=h.tags.map(t=>`<span>${esc(t)}</span>`).join('');
  $('#detailArabic').textContent=h.arabic;$('#detailTranslation').textContent='“'+h.translation+'”';$('#detailContext').textContent=h.context;
  $('#detailSource').textContent=h.source;$('#detailType').textContent=h.sourceType;$('#detailTypeWhy').textContent=h.sourceWhy;
  $('#detailQuantity').textContent=h.quantity;$('#detailQuantityWhy').textContent=h.quantityWhy;$('#detailQuality').textContent=h.quality;$('#detailQualityWhy').textContent=h.qualityWhy;
  $('#poacGrid').innerHTML=[['P','Planning',h.poac.planning],['O','Organizing',h.poac.organizing],['A','Actuating',h.poac.actuating],['C','Controlling',h.poac.controlling]].map(([letter,name,text])=>`<article class="poac-card"><span class="poac-letter">${letter}</span><div><h3>${name}</h3><p>${esc(text)}</p></div></article>`).join('');
  $('#caseTitle').textContent=h.caseTitle;$('#caseText').textContent=h.case;$('#caseSolution').textContent=h.caseSolution;
  const links=(arr)=>arr.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)} ↗</a>`).join('');$('#hadithSourceLinks').innerHTML=links(h.hadithSource);$('#caseSourceLinks').innerHTML=links(h.caseSource);
  $('#copyArabic')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(h.arabic);$('#copyArabic').textContent='Tersalin ✓';}catch(e){$('#copyArabic').textContent='Salin manual dari teks Arab';}});
  const idx=data.hadiths.findIndex(x=>x.id===id),next=data.hadiths[(idx+1)%data.hadiths.length];$('#nextHadith').href=`${next.number}-${next.slug}.html`;$('#nextHadith').textContent=idx===data.hadiths.length-1?'Kembali ke hadis pertama →':'Hadis berikutnya →';
  const themeBtn=$('#themeToggle');if(localStorage.getItem('almaktabah-theme')==='dark')document.documentElement.classList.add('dark');themeBtn?.addEventListener('click',()=>{document.documentElement.classList.toggle('dark');localStorage.setItem('almaktabah-theme',document.documentElement.classList.contains('dark')?'dark':'light');});
  window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-window.innerHeight;$('#readingProgress').style.width=(max>0?window.scrollY/max*100:0)+'%';},{passive:true});
})();