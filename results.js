(function(){
  const el = document.getElementById('picked');
  const chosen = JSON.parse(localStorage.getItem('nova.selectedTraits')||'[]');
  chosen.forEach(name=>{ const div=document.createElement('div'); div.className='card'; div.textContent=name; el.appendChild(div); });
  document.getElementById('downloadPdf').addEventListener('click', ()=>{
    const w = window.open('', '_blank');
    w.document.write('<html><head><title>NOVA Summary</title><style>body{font-family:system-ui;padding:24px}h1{margin:0 0 8px 0}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}.card{border:1px solid #ccc;border-radius:8px;padding:10px}</style></head><body><h1>NOVA Summary</h1><p>'+chosen.length+' traits selected</p><div class="grid">'+chosen.map(t=>'<div class="card">'+t+'</div>').join('')+'</div></body></html>');
    w.document.close(); w.focus(); w.print();
  });
})();