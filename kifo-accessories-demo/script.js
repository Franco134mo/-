const PRODUCTS = [
  { id:'ring1', name:'Minimal Ring', brand:'Kifo', price: 14990, image:'https://images.unsplash.com/photo-1617038260897-3f5fe9d2b165?q=80&w=1200&auto=format&fit=crop' },
  { id:'neck1', name:'Pearl Necklace', brand:'Kifo', price: 30990, image:'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=1200&auto=format&fit=crop' },
  { id:'brace1', name:'Steel Bracelet', brand:'Kifo', price: 18990, image:'https://images.unsplash.com/photo-1543867080-3b1b4c6d2f37?q=80&w=1200&auto=format&fit=crop' },
  { id:'ear1', name:'Gold Earrings', brand:'Kifo', price: 15990, image:'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop' },
  { id:'pack1', name:'Gift Set', brand:'Kifo', price: 55990, image:'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop' },
  { id:'ring2', name:'Silver 925 Ring', brand:'Kifo', price: 25990, image:'https://images.unsplash.com/photo-1562330680-75b119a6baf4?q=80&w=1200&auto=format&fit=crop' }
]

const state = { cart: [] }

const el = (sel) => document.querySelector(sel)
const grid = el('#grid')
const search = el('#search')
const drawer = el('#drawer')
const cartItems = el('#cartItems')
const cartCount = el('#cartCount')
const subtotal = el('#subtotal')

function renderProducts(list){
  grid.innerHTML = ''
  list.forEach(p => {
    const card = document.createElement('article')
    card.className = 'card product'
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="meta">
        <span class="muted">${p.brand}</span>
        <span class="price">$${p.price.toLocaleString('es-AR')}</span>
      </div>
      <button class="btn" data-id="${p.id}">Agregar</button>
    `
    card.querySelector('button').addEventListener('click', () => addToCart(p.id))
    grid.appendChild(card)
  })
}

function addToCart(id){
  const idx = state.cart.findIndex(x => x.id === id)
  if (idx >= 0) state.cart[idx].qty++
  else {
    const p = PRODUCTS.find(x => x.id === id)
    state.cart.push({ ...p, qty:1 })
  }
  saveCart(); renderCart()
}

function removeFromCart(id){
  state.cart = state.cart.filter(x => x.id !== id)
  saveCart(); renderCart()
}
function inc(id){ const it = state.cart.find(x => x.id===id); it.qty++; saveCart(); renderCart() }
function dec(id){ const it = state.cart.find(x => x.id===id); it.qty=Math.max(1,it.qty-1); saveCart(); renderCart() }

function renderCart(){
  cartItems.innerHTML = ''
  let sum = 0
  state.cart.forEach(it => {
    sum += it.price * it.qty
    const row = document.createElement('div')
    row.className = 'cart-item'
    row.innerHTML = `
      <img src="${it.image}" style="width:62px;height:62px;object-fit:cover;border-radius:10px">
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between">
          <div><div style="font-weight:700">${it.name}</div><div class="muted">$${(it.price*it.qty).toLocaleString('es-AR')}</div></div>
          <button class="btn btn-outline" data-r="${it.id}">✕</button>
        </div>
        <div style="display:flex;gap:8px;margin-top:8px">
          <button class="btn btn-outline" data-d="${it.id}">-</button>
          <span>${it.qty}</span>
          <button class="btn btn-outline" data-i="${it.id}">+</button>
        </div>
      </div>
    `
    row.querySelector('[data-r]').addEventListener('click', () => removeFromCart(it.id))
    row.querySelector('[data-d]').addEventListener('click', () => dec(it.id))
    row.querySelector('[data-i]').addEventListener('click', () => inc(it.id))
    cartItems.appendChild(row)
  })
  cartCount.textContent = state.cart.reduce((a,b)=>a+b.qty,0)
  subtotal.textContent = `$${sum.toLocaleString('es-AR')}`
}

function saveCart(){ localStorage.setItem('kifo_demo_cart', JSON.stringify(state.cart)) }
function loadCart(){ try{ state.cart = JSON.parse(localStorage.getItem('kifo_demo_cart'))||[] }catch{ state.cart=[] } }

search.addEventListener('input', () => {
  const q = search.value.trim().toLowerCase()
  const list = !q ? PRODUCTS : PRODUCTS.filter(p => (p.name + ' ' + p.brand).toLowerCase().includes(q))
  renderProducts(list)
})

document.getElementById('openCart').addEventListener('click', ()=> drawer.classList.add('open'))
document.getElementById('openCart2').addEventListener('click', (e)=>{ e.preventDefault(); drawer.classList.add('open') })
document.getElementById('closeCart').addEventListener('click', ()=> drawer.classList.remove('open'))

loadCart()
renderProducts(PRODUCTS)
renderCart()
