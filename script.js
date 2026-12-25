const courses = [
 {id:'c1',title:'اصول بازاریابی دیجیتال',category:'marketing',label:'پرفروش',level:'مقدماتی تا پیشرفته',duration:'۸ ساعت',price:890000,icon:'📈',bg:'linear-gradient(135deg,#d9d1ff,#9279ef)',desc:'نقشه راه ورود به دنیای بازاریابی آنلاین و جذب مشتری.'},
 {id:'c2',title:'استراتژی تولید محتوا',category:'content',label:'محبوب',level:'همه سطوح',duration:'۶ ساعت',price:690000,icon:'✍️',bg:'linear-gradient(135deg,#ffe0c5,#f5a46f)',desc:'از ایده‌پردازی تا تقویم محتوایی و ساخت محتوای اثرگذار.'},
 {id:'c3',title:'فروش حرفه‌ای در اینستاگرام',category:'sales',label:'کاربردی',level:'متوسط',duration:'۵ ساعت',price:750000,icon:'🛍️',bg:'linear-gradient(135deg,#c8f2e6,#69c9ae)',desc:'تبدیل مخاطب به مشتری با اصول فروش و ارتباط مؤثر.'},
 {id:'c4',title:'مدیریت تبلیغات آنلاین',category:'marketing',label:'ویژه',level:'متوسط تا پیشرفته',duration:'۷ ساعت',price:990000,icon:'🎯',bg:'linear-gradient(135deg,#ffd7df,#ed91a5)',desc:'طراحی کمپین، تحلیل داده و بهینه‌سازی بودجه تبلیغات.'},
 {id:'c5',title:'سناریونویسی ریلز و ویدئو',category:'content',label:'جدید',level:'همه سطوح',duration:'۴ ساعت',price:490000,icon:'🎬',bg:'linear-gradient(135deg,#d4e5ff,#80a9ed)',desc:'ساخت سناریوهای جذاب برای ویدئوهای کوتاه و پربازدید.'},
 {id:'c6',title:'فنون مذاکره و نهایی‌سازی فروش',category:'sales',label:'مهارت کلیدی',level:'همه سطوح',duration:'۳ ساعت',price:590000,icon:'🤝',bg:'linear-gradient(135deg,#f8e6b9,#e7bd62)',desc:'اعتمادسازی، پاسخ به اعتراض و نهایی کردن فروش.'}
];
const tools = [
 {id:'t1',title:'پک قالب‌های اینستاگرام',label:'۱۲۰ قالب آماده',price:290000,icon:'🎨',bg:'linear-gradient(135deg,#e4d8ff,#aa91f0)',desc:'قالب‌های قابل ویرایش برای پست و استوری.'},
 {id:'t2',title:'تقویم محتوایی حرفه‌ای',label:'فایل برنامه‌ریزی',price:149000,icon:'🗓️',bg:'linear-gradient(135deg,#d4f1e7,#82cbb1)',desc:'برنامه‌ریزی منظم محتوا برای یک ماه کامل.'},
 {id:'t3',title:'پک ایده و سناریوی ریلز',label:'۵۰ ایده کاربردی',price:199000,icon:'💡',bg:'linear-gradient(135deg,#ffe3c9,#f2aa77)',desc:'ایده‌های آماده برای شروع تولید ویدئو.'}
];
const allProducts=[...courses,...tools];
const fmt=n=>new Intl.NumberFormat('fa-IR').format(n);
let cart=JSON.parse(localStorage.getItem('roshd-cart')||'[]');
let selectedRating=5;
const $=s=>document.querySelector(s);
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2400)}
function productCard(p){return `<article class="product-card"><div class="product-art" style="background:${p.bg}"><span class="art-tag">${p.label}</span><span class="art-icon">${p.icon}</span></div><div class="product-info"><div class="product-meta"><span>${p.duration||p.level||'ابزار کاربردی'}</span><span>✦ ${p.category?'دوره آموزشی':'محصول دیجیتال'}</span></div><h3>${p.title}</h3><p>${p.desc}</p><div class="product-foot"><div class="price">${fmt(p.price)} <small>تومان</small></div><button class="add-button" data-add="${p.id}">＋ افزودن</button></div></div></article>`}
function renderProducts(filter='all'){$('#courseGrid').innerHTML=courses.filter(p=>filter==='all'||p.category===filter).map(productCard).join('');$('#toolGrid').innerHTML=tools.map(productCard).join('')}
function saveCart(){localStorage.setItem('roshd-cart',JSON.stringify(cart));renderCart()}
function addToCart(id){const p=allProducts.find(x=>x.id===id);if(!p)return;const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});saveCart();toast('«'+p.title+'» به سبد خرید اضافه شد.')}
function renderCart(){$('#cartCount').textContent=fmt(cart.reduce((s,x)=>s+x.qty,0));const rows=cart.map(item=>{const p=allProducts.find(x=>x.id===item.id);return p?`<div class="cart-row"><div><b>${p.title}</b><small>${fmt(p.price)} تومان × ${fmt(item.qty)}</small></div><button class="remove-item" data-remove="${p.id}">حذف</button></div>`:''}).join('');$('#cartItems').innerHTML=rows||'<p style="color:#888;text-align:center;font-size:12px;margin-top:35px">سبد خریدت هنوز خالیه.</p>';const total=cart.reduce((s,x)=>{const p=allProducts.find(y=>y.id===x.id);return s+(p?p.price*x.qty:0)},0);$('#cartTotal').textContent=fmt(total)+' تومان'}
document.addEventListener('click',e=>{const add=e.target.closest('[data-add]');if(add)addToCart(add.dataset.add);const remove=e.target.closest('[data-remove]');if(remove){cart=cart.filter(x=>x.id!==remove.dataset.remove);saveCart()}});
$('#courseFilters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderProducts(b.dataset.filter)});
$('#cartButton').onclick=()=>$('#cartOverlay').classList.add('open');$('#closeCart').onclick=()=>$('#cartOverlay').classList.remove('open');$('#cartOverlay').addEventListener('click',e=>{if(e.target.id==='cartOverlay')$('#cartOverlay').classList.remove('open')});
$('#checkoutButton').onclick=()=>toast(cart.length?'برای فعال‌سازی پرداخت، درگاه بانکی و بک‌اند را متصل کنید.':'سبد خرید خالی است.');
$('#menuToggle').onclick=()=>$('#mainNav').classList.toggle('open');document.querySelectorAll('#mainNav a').forEach(a=>a.onclick=()=>$('#mainNav').classList.remove('open'));
const initialReviews=[{name:'سارا محمدی',course:'اصول بازاریابی دیجیتال',stars:5,text:'مطالب خیلی منظم و کاربردی بود. حالا دید بهتری برای برنامه‌ریزی بازاریابی دارم.'},{name:'علی رضایی',course:'استراتژی تولید محتوا',stars:5,text:'بخش تقویم محتوایی واقعاً به کارم اومد. مثال‌ها قابل اجرا بودن.'}];
function getReviews(){return JSON.parse(localStorage.getItem('roshd-reviews')||'null')||initialReviews}
function renderReviews(){const reviews=getReviews();$('#reviewList').innerHTML=reviews.slice(-4).reverse().map(r=>`<article><b>${escapeHTML(r.name)}</b><div class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div><p>${escapeHTML(r.text)}</p><small>${escapeHTML(r.course)}</small></article>`).join('')}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('#reviewCourse').innerHTML+='<option>'+courses.map(c=>c.title).join('</option><option>')+'</option>';
$('#starPicker').addEventListener('click',e=>{const b=e.target.closest('[data-star]');if(!b)return;selectedRating=Number(b.dataset.star);document.querySelectorAll('#starPicker button').forEach(x=>x.classList.toggle('selected',Number(x.dataset.star)<=selectedRating))});
document.querySelectorAll('#starPicker button').forEach(x=>x.classList.add('selected'));
$('#reviewForm').onsubmit=e=>{e.preventDefault();const reviews=getReviews();reviews.push({name:$('#reviewName').value.trim(),course:$('#reviewCourse').value,stars:selectedRating,text:$('#reviewText').value.trim()});localStorage.setItem('roshd-reviews',JSON.stringify(reviews));e.target.reset();selectedRating=5;document.querySelectorAll('#starPicker button').forEach(x=>x.classList.add('selected'));renderReviews();toast('نظر شما در این مرورگر ثبت شد.')}
$('#newsletterForm').onsubmit=e=>{e.preventDefault();$('#newsletterMessage').textContent='از همراهی شما ممنونیم!';e.target.reset()};
renderProducts();renderCart();renderReviews();
