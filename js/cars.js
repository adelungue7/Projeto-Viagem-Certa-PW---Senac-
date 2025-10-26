/* cars.js — controla abas e renderização dos cards na página de carros */
document.addEventListener('DOMContentLoaded', ()=>{
  const tabs = document.querySelectorAll('.cars-tabs button[data-cat]');
  const grid = document.getElementById('carsGrid');
  const featuredArea = document.getElementById('featuredArea');

  function renderCards(list){
    if(!grid) return;
    grid.innerHTML = list.map(c=>`
      <article class="car-card">
        <img src="${c.img}" alt="${c.marca} ${c.modelo}">
        <div class="card-body">
          <h3>${c.marca} — ${c.modelo}</h3>
          <p>${c.desc}</p>
          <div class="meta"><span class="price">R$ ${c.preco_dia}/dia</span><button class="reserve-btn" data-id="${c.id}">Reservar</button></div>
        </div>
      </article>
    `).join('\n');

    // attach reserve handlers
    grid.querySelectorAll('.reserve-btn').forEach(b=>b.addEventListener('click', ()=>{
      const id = b.getAttribute('data-id');
      alert('Reserva simulada para o carro id: '+id+' (fluxo de checkout será implementado)');
    }));
  }

  function renderFeatured(list){
    if(!featuredArea) return;
    const featured = list.filter(c=>c.destaque).slice(0,2);
    featuredArea.innerHTML = featured.map(c=>`
      <div class="car-card" style="display:flex;gap:1rem;align-items:center">
        <img src="${c.img}" alt="${c.marca} ${c.modelo}" style="width:220px;height:120px;object-fit:cover">
        <div>
          <h3>${c.marca} — ${c.modelo}</h3>
          <p>${c.desc}</p>
          <div class="meta"><span class="price">R$ ${c.preco_dia}/dia</span></div>
        </div>
      </div>
    `).join('\n');
  }

  function showCategory(cat){
    const all = Api.getCars();
    if(cat === 'all') return renderCards(all);
    const filtered = all.filter(c=>c.category===cat);
    renderCards(filtered);
  }

  // init
  const allCars = Api.getCars();
  renderFeatured(allCars);
  renderCards(allCars.slice(0,3));

  // also populate homeCars if present
  const home = document.getElementById('homeCars');
  if(home){
    home.innerHTML = allCars.slice(0,6).map(c=>`
      <div class="car-card">
        <img src="${c.img}" alt="${c.marca} ${c.modelo}">
        <div class="card-body">
          <h3>${c.marca} — ${c.modelo}</h3>
          <p>${c.desc}</p>
          <div class="meta"><span class="price">R$ ${c.preco_dia}/dia</span><button class="reserve-btn" data-id="${c.id}">Reservar</button></div>
        </div>
      </div>
    `).join('\n');
    // attach handlers
    home.querySelectorAll('.reserve-btn').forEach(b=>b.addEventListener('click', ()=>{ alert('Reserva simulada (home)'); }));
  }

  // tab clicks
  if(tabs){
    tabs.forEach(btn=>btn.addEventListener('click', ()=>{
      tabs.forEach(t=>t.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-cat');
      showCategory(cat);
    }));
  }
});
