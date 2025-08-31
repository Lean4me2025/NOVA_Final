(function(){
  const grid = document.getElementById('traitsGrid');
  const btn = document.getElementById('seeResults');
  fetch('data/traits.json').then(r=>r.json()).then(list=>{
    list.forEach((t,i)=>{
      const card = document.createElement('label'); card.className='card'; card.role='listitem';
      const cb = document.createElement('input'); cb.type='checkbox'; cb.value=t.id||i;
      const name = document.createElement('span'); name.textContent = t.name;
      card.appendChild(cb); card.appendChild(name); grid.appendChild(card);
    });
  });
  btn.addEventListener('click', ()=>{
    const chosen = Array.from(document.querySelectorAll('#traitsGrid input:checked')).map(x=>x.nextSibling.textContent);
    localStorage.setItem('nova.selectedTraits', JSON.stringify(chosen));
    window.location.href='results.html';
  });
})();