/* ══════════════════════════════════════════════════
   SOOWIGS — app.js
   Produits · Panier · Quick View · Nav · Animations
   ══════════════════════════════════════════════════ */
'use strict';

/* ─── DATA ─────────────────────────────────────── */
const PRODUCTS = [
  { id:1,  name:'Lace Front Wig — Straight Silky',      price:850,  old:1100,  badge:'Bestseller', bc:'b-best', img:'hair-black',    colors:['#0a0806','#3d1f0e','#6b4020'], cat:'best', coll:'brown-girls',    rate:4.8, rv:124, lens:['12"','14"','16"','18"','20"','22"'], desc:'Perruque lace front 100% cheveux naturels. Fibre ultra-légère, coiffage facile, longue durée. Idéale pour un look sophistiqué au quotidien.' },
  { id:2,  name:'Body Wave — Indian Hair',               price:720,  old:920,   badge:'Populaire',  bc:'b-best', img:'hair-brown',    colors:['#2d1808','#7a4020','#c46030'], cat:'best', coll:'indian',         rate:4.9, rv:89,  lens:['14"','16"','18"','20"','22"'],     desc:'Cheveux indiens vierges avec une ondulation naturelle body wave. Douceur exceptionnelle, brillance naturelle et durabilité garantie.' },
  { id:3,  name:'HD Lace Front — Deep Wave',             price:980,  old:null,  badge:'Nouveau',    bc:'b-new',  img:'hair-dark',     colors:['#050302','#1e1108','#4d2a15'], cat:'best', coll:'vietnamese-raw', rate:4.7, rv:56,  lens:['16"','18"','20"','22"','24"'],     desc:'HD lace invisible pour un rendu naturel parfait. Cheveux vietnamiens bruts, texture deep wave volumineuse et longévité inégalée.' },
  { id:4,  name:'Collection Baleyage — Ombré',           price:1150, old:1400,  badge:'Nouveauté',  bc:'b-new',  img:'hair-baleyage', colors:['#0a0806','#8b5020','#e8c060'], cat:'best', coll:'baleyage',       rate:5.0, rv:42,  lens:['18"','20"','22"','24"'],           desc:'Notre pièce maîtresse 2025. Transition ombré racines sombres vers pointes dorées. Cheveux vietnamiens vierges teints à la main.' },
  { id:5,  name:'Kinky Curly — Vietnamese Raw',          price:880,  old:1050,  badge:'Solde',      bc:'b-sale', img:'hair-auburn',   colors:['#1a0805','#5a2010','#b04020'], cat:'best', coll:'vietnamese-raw', rate:4.6, rv:71,  lens:['12"','14"','16"','18"'],           desc:'Boucles kinky naturelles 100% cheveux bruts vietnamiens. Texture authentique, volume maximal. Parfaite pour les styles afro-naturels.' },
  { id:6,  name:'Straight Bob — Glossy Black',           price:540,  old:null,  badge:null,         bc:null,     img:'hair-natural',  colors:['#080604','#1e1a14','#4d4030'], cat:'best', coll:'brown-girls',    rate:4.8, rv:103, lens:['10"','12"','14"','16"'],           desc:'Bob droit élégant et moderne. Coupe nette, brillance intense. Facile à entretenir pour un look chic tous les jours.' },
  { id:7,  name:'Water Wave — Virgin Vietnamese',        price:760,  old:950,   badge:'Nouveau',    bc:'b-new',  img:'hair-dark',     colors:['#030205','#0d0820','#2d2060'], cat:'new',  coll:'vietnamese-virgin',rate:4.9,rv:28, lens:['14"','16"','18"','20"','22"'],     desc:'Ondulation water wave vietnamienne vierge. Légère, aérienne et ultra-naturelle. Idéale pour les looks bohème et décontractés.' },
  { id:8,  name:'Loose Deep — Brown Girls',              price:820,  old:null,  badge:'Populaire',  bc:'b-best', img:'hair-brown',    colors:['#3d2010','#7a4020','#c09050'], cat:'new',  coll:'brown-girls',    rate:4.7, rv:37,  lens:['16"','18"','20"','22"'],           desc:'Loose deep wave pour les teintes caramel et chocolat. Spécialement sélectionnée pour sublimer les carnations profondes.' },
  { id:9,  name:'Highlight Baleyage — Caramel',          price:1090, old:1280,  badge:'Solde',      bc:'b-sale', img:'hair-baleyage', colors:['#0a0806','#7a4820','#e0a840'], cat:'new',  coll:'baleyage',       rate:4.8, rv:19,  lens:['18"','20"','22"','24"'],           desc:'Baleyage caramel ensoleillé. Reflets chauds et lumineux sur une base brune profonde. Colorisation artisanale, cheveux naturels premium.' },
  { id:10, name:'Straight — Indian Remy Hair',           price:620,  old:null,  badge:null,         bc:null,     img:'hair-black',    colors:['#050302','#120805','#2d1808'], cat:'new',  coll:'indian',         rate:4.6, rv:48,  lens:['12"','14"','16"','18"','20"'],     desc:'Cheveux indiens Remy 100% naturels, coupe droite. Brillance soyeuse, sans enchevêtrement. Le must-have pour un look élégant et simple.' },
];

/* ─── CART STATE ──────────────────────────────── */
let cart = JSON.parse(localStorage.getItem('sw_cart') || '[]');
let qvLen = null;

/* ─── REFS ────────────────────────────────────── */
const $  = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

const el = {
  badge:     $('cart-badge'),
  cartN:     $('cart-n'),
  cartBody:  $('cart-body'),
  cartFoot:  $('cart-foot'),
  cartTot:   $('cart-tot'),
  cartDr:    $('cart-drawer'),
  cartOv:    $('cart-ov'),
  cartBtn:   $('cart-btn'),
  cartX:     $('cart-x'),
  modalOv:   $('modal-ov'),
  qvModal:   $('qv-modal'),
  qvBody:    $('qv-body'),
  qvX:       $('qv-x'),
  burger:    $('burger'),
  mnav:      $('mnav'),
  navOv:     $('nav-ov'),
  navX:      $('nav-x'),
  sToggle:   $('s-toggle'),
  sBar:      $('s-bar'),
  sClose:    $('s-close'),
  sInput:    $('s-input'),
  header:    $('header'),
  toast:     $('toast'),
  nlForm:    $('nl-form'),
  mcollBtn:  $('mcoll-btn'),
  mcollSub:  $('mcoll-sub'),
};

/* ─── RENDER PRODUCTS ─────────────────────────── */
function card(p) {
  const stars = '★'.repeat(Math.round(p.rate));
  const oldHtml = p.old ? `<span class="pprice-old">₵ ${p.old.toLocaleString()}</span>` : '';
  const badgeHtml = p.badge ? `<span class="pbadge ${p.bc}">${p.badge}</span>` : '';
  const dots = p.colors.map(c =>
    `<span class="pdot" style="background:${c}"></span>`).join('');

  return `
  <div class="pcard" data-id="${p.id}">
    <div class="pimg-wrap">
      <div class="pimg ${p.img}"></div>
      ${badgeHtml}
      <button class="p-wish" onclick="toggleWish(this)" aria-label="Wishlist">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
      <button class="p-qv" onclick="openQV(${p.id})">Aperçu rapide</button>
    </div>
    <div class="pinfo">
      <div class="pdots">${dots}</div>
      <p class="pname">${p.name}</p>
      <p class="pdetail">${p.lens[0]} – ${p.lens[p.lens.length-1]}</p>
      <div class="prating">
        <span class="pstars">${stars}</span>
        <span class="prnum">${p.rate} (${p.rv})</span>
      </div>
      <div class="pprice-row">
        <span class="pprice">₵ ${p.price.toLocaleString()}</span>
        ${oldHtml}
      </div>
      <button class="padd" onclick="addCart(${p.id},'${p.lens[1]||p.lens[0]}')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        Ajouter au panier
      </button>
    </div>
  </div>`;
}

function renderProds() {
  const best = $('grid-best');
  const nw   = $('grid-new');
  if (best) best.innerHTML = PRODUCTS.filter(p => p.cat === 'best').map(card).join('');
  if (nw)   nw.innerHTML   = PRODUCTS.filter(p => p.cat === 'new').map(card).join('');
}

/* ─── CART ────────────────────────────────────── */
function saveCart()  { localStorage.setItem('sw_cart', JSON.stringify(cart)); }

function addCart(id, len) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const key = `${id}-${len}`;
  const ex = cart.find(i => i.key === key);
  if (ex) ex.qty++;
  else cart.push({ key, id, len, qty: 1 });
  saveCart(); syncBadge(); toast(`✓ ${p.name} ajouté au panier`, 'ok');
  el.cartBtn.classList.add('bounce');
  setTimeout(() => el.cartBtn.classList.remove('bounce'), 500);
}

function rmCart(key)  { cart = cart.filter(i => i.key !== key); saveCart(); syncBadge(); renderCart(); }

function chQty(key, d) {
  const i = cart.find(x => x.key === key);
  if (!i) return;
  i.qty += d;
  if (i.qty <= 0) rmCart(key);
  else { saveCart(); syncBadge(); renderCart(); }
}

function syncBadge() {
  const n = cart.reduce((s, i) => s + i.qty, 0);
  el.badge.textContent = n;
  el.badge.classList.toggle('show', n > 0);
  if (el.cartN) el.cartN.textContent = `(${n})`;
}

function renderCart() {
  if (!cart.length) {
    el.cartBody.innerHTML = `
      <div class="empty-cart">
        <div class="empty-ico">🛍️</div>
        <p>Votre panier est vide</p>
        <a href="#collections" class="btn btn-burg btn-sm" onclick="closeCart()">Commencer le shopping</a>
      </div>`;
    el.cartFoot.style.display = 'none';
    return;
  }
  let html = '', total = 0;
  cart.forEach(ci => {
    const p = PRODUCTS.find(x => x.id === ci.id);
    if (!p) return;
    const sub = p.price * ci.qty; total += sub;
    html += `
    <div class="ci">
      <div class="ci-img"><div class="${p.img}" style="width:100%;height:100%"></div></div>
      <div class="ci-info">
        <p class="ci-name">${p.name}</p>
        <p class="ci-det">Longueur : ${ci.len}</p>
        <div class="ci-qty">
          <button class="qty-b" onclick="chQty('${ci.key}',-1)">−</button>
          <span class="qty-n">${ci.qty}</span>
          <button class="qty-b" onclick="chQty('${ci.key}',+1)">+</button>
        </div>
        <button class="ci-rm" onclick="rmCart('${ci.key}')">Supprimer</button>
      </div>
      <span class="ci-price">₵ ${sub.toLocaleString()}</span>
    </div>`;
  });
  el.cartBody.innerHTML = html;
  el.cartTot.textContent = `₵ ${total.toLocaleString()}`;
  el.cartFoot.style.display = 'block';
}

function openCart()  { el.cartDr.classList.add('open'); el.cartOv.classList.add('open'); document.body.style.overflow='hidden'; renderCart(); }
function closeCart() { el.cartDr.classList.remove('open'); el.cartOv.classList.remove('open'); document.body.style.overflow=''; }

/* ─── QUICK VIEW ──────────────────────────────── */
function openQV(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  qvLen = p.lens[1] || p.lens[0];
  const badgeHtml = p.badge ? `<span class="qv-badge ${p.bc}">${p.badge}</span>` : '';
  const oldHtml   = p.old   ? `<span class="qv-price-old">₵ ${p.old.toLocaleString()}</span>` : '';
  const lensHtml  = p.lens.map(l =>
    `<button class="qv-len${l===qvLen?' sel':''}" onclick="selLen(this,'${l}')">${l}</button>`
  ).join('');

  el.qvBody.innerHTML = `
    <div class="qv-img ${p.img}"></div>
    <div class="qv-info">
      ${badgeHtml}
      <h2 class="qv-title">${p.name}</h2>
      <div class="qv-pr-row">
        <span class="qv-price">₵ ${p.price.toLocaleString()}</span>${oldHtml}
      </div>
      <p class="qv-desc">${p.desc}</p>
      <div>
        <p class="qv-label">Longueur</p>
        <div class="qv-lens">${lensHtml}</div>
      </div>
      <button class="qv-add" onclick="addFromQV(${p.id})">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        Ajouter au panier
      </button>
    </div>`;

  el.modalOv.classList.add('open');
  el.qvModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function selLen(btn, len) {
  qvLen = len;
  btn.closest('.qv-lens').querySelectorAll('.qv-len').forEach(b => b.classList.remove('sel'));
  btn.classList.add('sel');
}

function addFromQV(id) { addCart(id, qvLen); closeQV(); setTimeout(openCart, 300); }
function closeQV()     { el.modalOv.classList.remove('open'); el.qvModal.classList.remove('open'); document.body.style.overflow=''; }

/* ─── MOBILE NAV ──────────────────────────────── */
function openNav()  { el.mnav.classList.add('open'); el.navOv.classList.add('open'); el.burger.classList.add('on'); document.body.style.overflow='hidden'; }
function closeNav() { el.mnav.classList.remove('open'); el.navOv.classList.remove('open'); el.burger.classList.remove('on'); document.body.style.overflow=''; }

/* ─── SEARCH ──────────────────────────────────── */
function openSearch()  { el.sBar.classList.add('open'); setTimeout(()=>el.sInput.focus(),200); }
function closeSearch() { el.sBar.classList.remove('open'); el.sInput.value=''; }

/* ─── WISHLIST ────────────────────────────────── */
function toggleWish(btn) {
  btn.classList.toggle('active');
  btn.querySelector('svg').style.fill = btn.classList.contains('active') ? 'var(--burg)' : 'none';
  toast(btn.classList.contains('active') ? '♥ Ajouté à la liste de souhaits' : 'Retiré de la liste de souhaits');
}

/* ─── TOAST ───────────────────────────────────── */
let toastTmr;
function toast(msg, type='') {
  el.toast.textContent = msg;
  el.toast.className   = `toast ${type} show`;
  clearTimeout(toastTmr);
  toastTmr = setTimeout(() => el.toast.classList.remove('show'), 3200);
}

/* ─── SCROLL ──────────────────────────────────── */
function onScroll() { el.header.classList.toggle('scrolled', window.scrollY > 18); }

/* ─── SMOOTH SCROLL ───────────────────────────── */
function smoothTo(sel) {
  const t = document.querySelector(sel);
  if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 75, behavior:'smooth' });
}

/* ─── FADE-UP ANIMATIONS ──────────────────────── */
function initAnim() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
  }, { threshold: .1, rootMargin: '0px 0px -36px 0px' });

  ['.pcard','.cc','.rcard','.lcard','.sec-head h2','.tag','.hero-txt > *','.learn-txt > *','.nl-txt > *']
    .forEach(s => $$( s).forEach((el,i) => {
      el.classList.add('fade-up');
      if (i%4===1) el.classList.add('fd1');
      if (i%4===2) el.classList.add('fd2');
      if (i%4===3) el.classList.add('fd3');
      obs.observe(el);
    }));
}

/* ─── EVENTS ──────────────────────────────────── */
el.cartBtn.addEventListener('click', openCart);
el.cartX.addEventListener('click', closeCart);
el.cartOv.addEventListener('click', closeCart);

el.qvX.addEventListener('click', closeQV);
el.modalOv.addEventListener('click', closeQV);

el.burger.addEventListener('click', openNav);
el.navX.addEventListener('click', closeNav);
el.navOv.addEventListener('click', closeNav);

el.sToggle.addEventListener('click', () => el.sBar.classList.contains('open') ? closeSearch() : openSearch());
el.sClose.addEventListener('click', closeSearch);
el.sInput.addEventListener('keydown', e => { if (e.key==='Escape') closeSearch(); });

if (el.mcollBtn && el.mcollSub) {
  el.mcollBtn.addEventListener('click', () => {
    const open = el.mcollSub.classList.toggle('open');
    el.mcollBtn.querySelector('svg').style.transform = open ? 'rotate(180deg)' : '';
  });
}

window.addEventListener('scroll', onScroll, { passive:true });

if (el.nlForm) {
  el.nlForm.addEventListener('submit', e => {
    e.preventDefault();
    toast('✓ Merci ! Vérifiez votre email pour votre code –10%', 'ok');
    e.target.reset();
  });
}

document.addEventListener('keydown', e => {
  if (e.key==='Escape') { closeCart(); closeQV(); closeNav(); closeSearch(); }
});

$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = a.getAttribute('href');
    if (t && t.length > 1 && document.querySelector(t)) {
      e.preventDefault(); smoothTo(t); closeNav();
    }
  });
});

/* ─── INIT ────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderProds();
  syncBadge();
  initAnim();
  onScroll();
});
