import {products} from './catalog.js?v=eva-20261129b';
const enhancements=document.createElement('script');enhancements.type='module';enhancements.src='/beauty/enhancements.js?v=eva-20261129b';document.head.append(enhancements);
const $=s=>document.querySelector(s), money=n=>new Intl.NumberFormat('en-EG',{maximumFractionDigits:2}).format(n)+' EGP';
let en=localStorage.getItem('beauty-language')==='en', category='All',group='All',brand='All',query='',sort='featured',bag={};
const groupOf=product=>product.brandGroup||'Imported';
const brandNames = [...new Set(products.map(product => product.brand))];
const groupNames=['Imported','Egyptian'];
const staticPreview = location.pathname.endsWith('/beauty/index.html');
const beautyBase = staticPreview ? '/beauty/index.html' : '/beauty';
const urlParams = new URLSearchParams(location.search);
const showBundles = urlParams.get('bundles') === '1';
const groupUrl = name => beautyBase + '?group=' + encodeURIComponent(name);
const brandUrl = name => beautyBase + '?group=' + encodeURIComponent(groupOf(products.find(p=>p.brand===name)||{})) + '&brand=' + encodeURIComponent(name);
function mountFloatingSeal(){
  if(document.querySelector('.floating-company-seal')) return;
  const seal=document.createElement('a');
  seal.className='floating-company-seal';
  seal.href=beautyBase;
  seal.setAttribute('aria-label',t('العودة إلى كل البراندات','Back to all brands'));
  seal.title=t('Refots Beauty','Refots Beauty');
  seal.innerHTML='<img src="/beauty/assets/refots-beauty-company-seal.jpg" alt="Refots Beauty">';
  document.body.append(seal);
}
const requestedGroup = urlParams.get('group');
if (groupNames.includes(requestedGroup)) group = requestedGroup;
const requestedBrand = urlParams.get('brand');
if (products.some(product => product.brand === requestedBrand)) { brand = requestedBrand; if(group==='All') group=groupOf(products.find(p=>p.brand===requestedBrand)); }
try{bag=JSON.parse(localStorage.getItem('beauty-cart')||'{}')}catch{}
bag=Object.fromEntries(Object.entries(bag).filter(([id,q])=>products.some(p=>p.id===id)&&Number.isInteger(q)&&q>0&&q<=99));
const t=(ar,eng)=>en?eng:ar;
const cats={'All':'الكل','Serums':'السيرومات','Moisturizers':'المرطبات','Toners':'التونر والبادز','Cleansers':'الغسول','Mists':'الميست','Sun care':'الحماية من الشمس','Lip care':'العناية بالشفاه','Masks':'الماسكات','Sets':'المجموعات','Essences':'الإيسنس','Eye care':'العناية بالعين','Body care':'العناية بالجسم','Deodorants':'مزيلات العرق','Hair care':'العناية بالشعر','Nail care':'العناية بالأظافر','Scrubs':'المقشرات'};
const bundles = [
  {id:"hair-repair", title:"باكدج إصلاح الشعر", productIds:["eva-advanced-care-clinic-moisture-quenching-mask","eva-optimum-nourishing-conditioner-coconut","eva-optimum-nourishing-lotion-coconut"], original:477.75, price:425},
  {id:"hair-strength", title:"باكدج تقوية الشعر", productIds:["eva-advanced-care-clinic-nourishing-hair-mask","eva-optimum-strength-booster-conditioner-mocha","eva-optimum-age-defying-lotion-mocha"], original:481.5, price:425},
  {id:"body-lotion-trio", title:"باكدج لوشن الجسم الثلاثي", productIds:["eva-optimum-nourishing-lotion-coconut","eva-optimum-radiance-lotion-marshmallow","eva-optimum-soothing-lotion-vanilla"], original:543.5, price:485},
  {id:"spring-lilies-complete", title:"باكدج Spring Lilies الكامل", productIds:["eva-senses-spring-lilies-roll-on","eva-senses-spring-lilies-body-serum","eva-senses-spring-lilies-mist"], original:460, price:410},
  {id:"clouds-complete", title:"باكدج In the Clouds الكامل", productIds:["eva-senses-in-the-clouds-roll-on","eva-senses-in-the-clouds-body-lotion","eva-senses-in-the-clouds-mist"], original:430, price:375},
  {id:"gold-spell-daily", title:"باكدج Gold Spell والعناية اليومية", productIds:["eva-senses-gold-spell-shower-cream","eva-senses-gold-spell-body-lotion","eva-senses-gold-spell-mist","eva-senses-bloom-roll-on"], original:510, price:460},
  {id:"mist-discovery", title:"باكدج اكتشاف العطور", productIds:["eva-senses-arabian-nights-mist","eva-senses-cozy-dream-mist","eva-senses-love-tale-mist"], original:660, price:605},
  {id:"mist-discovery-four", title:"باكدج اكتشاف العطور 4 قطع", productIds:["eva-senses-arabian-nights-mist","eva-senses-cozy-dream-mist","eva-senses-love-tale-mist","eva-senses-bloom-roll-on"], original:730, price:675},
  {id:"skin-clinic-intensive", title:"باكدج Skin Clinic المكثف", productIds:["eva-skin-clinic-hyaluronic-micellar-water","eva-skin-clinic-hyaluronic-serum","eva-skin-clinic-vitamin-c-serum"], original:670, price:615},
  {id:"skin-clinic-complete", title:"باكدج Skin Clinic الكامل", productIds:["eva-skin-clinic-hyaluronic-micellar-water","eva-skin-clinic-hyaluronic-serum","eva-skin-clinic-vitamin-c-serum","eva-skin-clinic-collagen-toner"], original:829.1, price:775},
  {id:"summer-complete", title:"باكدج Summer Twist الكامل", productIds:["eva-senses-summer-twist-shower-cream","eva-senses-summer-twist-body-lotion","eva-senses-summer-twist-body-serum","eva-senses-in-the-clouds-roll-on","eva-senses-gold-spell-mist"], original:705, price:650}
];
function bundlesPage(){
  const cards=bundles.map(bundle=>{
    const items=bundle.productIds.map(id=>products.find(p=>p.id===id)).filter(Boolean);
    const discount=bundle.original-bundle.price;
    const message=["Refots Beauty — "+bundle.title,...items.map(p=>p.name),`السعر بعد الخصم: ${money(bundle.price)}`].join("\n");
    return `<article class="bundle-card"><div class="bundle-badge">عرض باكدج</div><div class="bundle-images">${items.slice(0,4).map(p=>`<img src="${p.image}" alt="${p.name}" loading="lazy">`).join("")}</div><h2>${bundle.title}</h2><ul>${items.map(p=>`<li>${p.name}</li>`).join("")}</ul><div class="bundle-prices"><span class="bundle-original">السعر الأساسي: <s>${money(bundle.original)}</s></span><strong>سعر العرض: ${money(bundle.price)}</strong><span class="bundle-saving">وفّري ${money(discount)}</span></div><a class="bundle-order" href="https://wa.me/201557022071?text=${encodeURIComponent(message)}" target="_blank" rel="noopener">اطلبي الباكدج عبر واتساب</a></article>`;
  }).join("");
  return `<section class="bundles-page"><a class="back-brands" href="${beautyBase}">${t("العودة لاختيار القسم","Back to collections")}</a><div class="bundles-heading"><span class="eyebrow" dir="ltr">REFOTS BEAUTY · OFFERS</span><h1>${t("الباكدجات والعروض","Bundles & Offers")}</h1><p>${t("خدي المنتجات مع بعض بسعر أقل من إجمالي الصيدلية، والخصم ظاهر قدامك بوضوح.","Complete routines at a clear bundle discount.")}</p></div><div class="bundle-grid">${cards}</div></section>`;
}
function save(){localStorage.setItem('beauty-cart',JSON.stringify(bag));$('#count').textContent=Object.values(bag).reduce((a,b)=>a+b,0)}
function add(id){bag[id]=Math.min(99,(bag[id]||0)+1);save();$('#toast').textContent=t('اتضاف لحقيبتك','Added to your bag');$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),1800)}
const productUrl=p=>staticPreview
  ? beautyBase+'?product='+encodeURIComponent(p.id)
  : `/beauty/${(p.brand||'ANUA').toLowerCase().replace(/[^a-z0-9]+/g,'-')}/${p.id}`;
function brandHero() {
  const activeGroup = group !== 'All' ? group : (brand !== 'All' ? groupOf(products.find(p=>p.brand===brand)||{}) : null);
  const heroProducts = (activeGroup
    ? products.filter(p => groupOf(p) === activeGroup).slice(0, 3)
    : ["ANUA", "EVA", "COSRX"].map(name => products.find(p => p.brand === name)).filter(Boolean)
  ).slice(0, 3);
  const portraits = heroProducts.map(product => `<img src="${product.image}" alt="${product.name}" loading="eager" decoding="async">`).join("");
  if (!activeGroup && brand === 'All') {
    return `<section class="hero directory-hero market-directory"><div class="hero-copy"><span class="eyebrow" dir="ltr">REFOTS BEAUTY · ORIGINAL PRODUCTS</span><div class="original-products-wrap"><span class="original-products-badge" dir="ltr">✦ ORIGINAL PRODUCTS</span></div><h1>${t('اختاري نوع البراند أولًا.<br>وبعدها اختاري البراند والمنتج.', 'Choose your beauty collection.<br>Then choose a brand and product.')}<em dir="ltr">Beautifully, you.</em></h1><div class="brand-directory" id="brands"><h2>${t('اختاري القسم','Choose a collection')}</h2><div class="market-tiles"><a class="market-tile imported" href="${groupUrl("Imported")}"><span class="market-icon imported-mark" aria-hidden="true"><svg viewBox="0 0 48 48" role="img"><circle cx="24" cy="24" r="20"></circle><path d="M4 24h40M24 4c6 6 9 12.7 9 20s-3 14-9 20M24 4c-6 6-9 12.7-9 20s3 14 9 20M7.5 14h33M7.5 34h33"></path></svg></span><strong>${t("البراندات المستوردة","Imported Brands")}</strong><span>${t("منتجات العناية الكورية والعالمية","Korean and international beauty products")}</span></a><a class="market-tile egyptian" href="${groupUrl("Egyptian")}"><span class="market-icon made-egypt-seal" aria-label="بكل فخر صنع في مصر"><span class="egypt-flag"></span><span class="made-egypt-copy">بكل فخر<br><b>صنع في مصر</b></span></span><strong>${t("البراندات المصرية","Egyptian Brands")}</strong><span>${t("منتجات مصرية أصلية مختارة بعناية","Original Egyptian products, carefully selected")}</span></a></div></div><a class="offers-tile" href="${beautyBase}?bundles=1"><span class="offers-icon">%</span><strong>${t("الباكدجات والعروض","Bundles & Offers")}</strong><span>${t("خصومات واضحة عند شراء الباكدج","Save more when you buy a bundle")}</span></a><div></div><div class="hero-art"><span class="bigtype" aria-hidden="true">${[..."Refots"].map(letter => `<span class="hero-letter">${letter}</span>`).join("")}</span><div class="hero-portraits">${portraits}</div><span class="art-caption" dir="ltr">YOUR EVERYDAY BEAUTY RITUAL</span></div></section>`;
  }
  const visibleBrands = [...new Set(products.filter(p=>groupOf(p)===activeGroup).map(p=>p.brand))];
  const collections = visibleBrands.map(name => { const items = products.filter(product => product.brand === name); return { name, count: items.length, cover: items[0] }; });
  const tiles = collections.map(({name,count},index) => `<a class="brand-tile" href="${brandUrl(name)}"${brand===name?' aria-current="page"':''}><span class="brand-surface"><span class="brand-index" aria-hidden="true">0${index+1}</span><span class="brand-info"><strong dir="ltr">${name}</strong><span>${count} ${t('منتج','products')}</span></span><span class="brand-arrow" aria-hidden="true">↗</span></span></a>`).join('');
  const groupLabel = activeGroup === 'Egyptian' ? t('البراندات المصرية','Egyptian Brands') : t('البراندات المستوردة','Imported Brands');
  const heading = t('اختاري البراند من القسم الذي اخترتيه','Choose a brand from your selected collection');
  return `<section class="hero directory-hero"><div class="hero-copy"><span class="eyebrow" dir="ltr">REFOTS BEAUTY · ${groupLabel}</span><div class="original-products-wrap"><span class="original-products-badge" dir="ltr">✦ ORIGINAL PRODUCTS</span></div><h1>${groupLabel}<em dir="ltr">Beautifully, you.</em></h1><div class="brand-directory" id="brands"><h2>${heading}</h2><div class="brand-tiles">${tiles}</div><a class="back-brands" href="${beautyBase}">${t('العودة لاختيار القسم','Back to collections')}</a></div></div><div class="hero-art"><span class="bigtype" aria-hidden="true">${[..."Refots"].map(letter => `<span class="hero-letter">${letter}</span>`).join("")}</span><div class="hero-portraits">${portraits}</div><span class="art-caption" dir="ltr">YOUR EVERYDAY BEAUTY RITUAL</span></div></section>`;
}
function cards(){let list=products.filter(p=>(brand==='All'||p.brand===brand)&&(category==='All'||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase()));if(sort!=='featured')list.sort((a,b)=>sort==='low'?a.price-b.price:b.price-a.price);$('#grid').innerHTML=list.map(p=>`<article class="card"><a class="photo" href="${productUrl(p)}"><img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async" width="700" height="900"></a><small>${p.brand} · ${en?p.category:(cats[p.category]||p.category)}${p.size?' · '+p.size:''}</small><h3><a href="${productUrl(p)}">${p.name}</a></h3><div class="card-bottom"><span class="price">${money(p.price)}</span><button class="add" data-add="${p.id}">${t('أضيفي للحقيبة','Add to bag')}</button></div></article>`).join('')||`<p class="empty">${t('لا توجد نتائج','No matching products')}</p>`;$('#results').textContent=`${list.length} ${t('منتج','products')}`}
function render(){document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';$('#language').textContent=en?'عربي':'EN';let slug=urlParams.get('product')||location.pathname.replace(/\/$/,'').split('/')[3];const p=products.find(p=>p.id===slug);if(slug&&!p){$('#main').innerHTML='<section class="detail"><h1>Product not found</h1><a href="'+beautyBase+'">View collection</a></section>';return}if(p){document.title=p.name+' | Refots Beauty';$('#main').innerHTML=`<section class="detail"><a class="crumb" href="${brandUrl(p.brand)}">${t('المجموعة','Collection')} / ${p.brand||'ANUA'}</a><div class="detail-grid"><div class="detail-photo"><img src="${p.image}" alt="${p.name}"></div><div><span class="eyebrow">REFOTS BEAUTY · ${p.brand||'ANUA'} EDIT</span><h1>${p.name}</h1><p>${en?p.category:cats[p.category]} · ${p.size}</p><div class="price">${money(p.price)}</div><button class="primary" data-add="${p.id}">${t('أضيفي إلى حقيبتك','Add to your bag')}</button><p class="details-note">${t('اختيارك من مجموعة '+(p.brand||'ANUA')+' لدى Refots Beauty. أضيفي المنتج إلى حقيبتك وأكملي بياناتك لإرسال طلب الشراء.','Your selection from the '+(p.brand||'ANUA')+' collection at Refots Beauty. Add it to your bag and complete your details to request an order.')}</p><p class="note">${t('السعر بالجنيه المصري. التوفر والشحن يتم تأكيدهما عند التواصل.','Prices in Egyptian pounds. Availability and delivery are confirmed when we contact you.')}</p></div></div></section>`;return}
if (showBundles) {
  document.title = 'Refots Beauty | ' + t('الباكدجات والعروض','Bundles & Offers');
  $('#main').innerHTML = bundlesPage();
  return;
}
if (brand === 'All') {
  document.title = 'Refots Beauty | ' + t('اختاري البراند الي يناسبك 😊❤️', 'Choose your brand 😊❤️');
  $('#main').innerHTML = brandHero();
  return;
}
document.title = brand + ' | Refots Beauty';
const brandCategories = new Set(products.filter(item => item.brand === brand).map(item => item.category));
$('#main').innerHTML=brandHero()+`<section class="collection" id="collection"><a class="back-brands" href="${group !== 'All' ? groupUrl(group) : beautyBase}">${t('كل البراندات','All brands')}</a><div class="heading"><div><h1 dir="ltr">${brand}</h1><p id="results"></p></div><div class="tools"><input id="search" aria-label="Search products" placeholder="${t('ابحثي باسم المنتج…','Find your product…')}"><select id="sort" aria-label="Sort"><option value="featured">${t('ترتيب المجموعة','Collection order')}</option><option value="low">${t('السعر: الأقل أولًا','Price: low to high')}</option><option value="high">${t('السعر: الأعلى أولًا','Price: high to low')}</option></select></div></div><div class="filters">${Object.entries(cats).filter(([key]) => key === 'All' || brandCategories.has(key)).map(([k,v])=>`<button data-cat="${k}" class="${category===k?'active':''}">${en?k:v}</button>`).join('')}</div><div class="grid" id="grid"></div></section>`;cards();$('#search').oninput=e=>{query=e.target.value;cards()};$('#sort').onchange=e=>{sort=e.target.value;cards()}}
function cart(){$('#submit').hidden=false;$('#notice').textContent='';$('#wa-fallback').hidden=true;const items=products.filter(p=>bag[p.id]);$('#cart-title').textContent=t('حقيبتكِ','Your bag');$('#cart-items').innerHTML=items.map(p=>`<div class="cart-row"><img src="${p.image}" alt=""><div><p>${p.name} · ${p.size}</p><p>${money(p.price)}</p><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span class="qty">${bag[p.id]}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div>`).join('')||t('حقيبتك لسه فاضية. اختاري أول منتج.','Your bag is empty. Discover your first product.');$('#checkout').hidden=!items.length;$('#order-total').textContent=t('إجمالي المنتجات: ','Products total: ')+money(items.reduce((s,p)=>s+p.price*bag[p.id],0));}
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a)add(a.dataset.add);const c=e.target.closest('[data-cat]');if(c){category=c.dataset.cat;document.querySelectorAll('[data-cat]').forEach(b=>b.classList.toggle('active',b===c));cards()}const q=e.target.closest('[data-qty]');if(q){bag[q.dataset.qty]=Math.min(99,bag[q.dataset.qty]+Number(q.dataset.delta));if(!bag[q.dataset.qty])delete bag[q.dataset.qty];save();cart()}});
$('#language').onclick=()=>{en=!en;localStorage.setItem('beauty-language',en?'en':'ar');render()};$('#bag').onclick=()=>{cart();$('#cart').showModal()};$('.close').onclick=()=>$('#cart').close();
let orderKey=null, orderSignature='';$('#checkout').onsubmit=async e=>{e.preventDefault();const b=$('#submit');b.disabled=true;$('#notice').textContent=t('جارٍ تسجيل الطلب…','Submitting…');const data=Object.fromEntries(new FormData(e.target));const items=products.filter(p=>bag[p.id]).map(p=>({id:p.id,quantity:bag[p.id]}));const total=items.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.quantity,0);const message=['Refots Beauty — order',data.name,data.phone,data.city,data.address,...items.map(i=>{const p=products.find(p=>p.id===i.id);return `${p.name} ${p.size} × ${i.quantity} — ${money(p.price*i.quantity)}`}),`Total: ${money(total)} (delivery to be confirmed)`].join('\n');const link='https://wa.me/201557022071?text='+encodeURIComponent(message);const fallback=$('#wa-fallback');fallback.href=link;fallback.hidden=false;const signature=JSON.stringify({...data,items});if(signature!==orderSignature){orderSignature=signature;orderKey=crypto.randomUUID()}orderKey ||= crypto.randomUUID();try{const r=await fetch('/api/beauty-order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,items,orderKey})});if(!r.ok)throw new Error();$('#notice').textContent=t('تم إرسال الطلب بالإيميل. افتحي واتساب واضغطي إرسال لتأكيد الرسالة.','Order emailed. Open WhatsApp and tap Send to send your message.');fallback.click();bag={};save();orderKey=null;b.hidden=true;}catch{$('#notice').textContent=t('تعذر إرسال الإيميل. طلبك محفوظ في الحقيبة؛ افتحي واتساب بالزر أدناه لإرساله.','Email delivery failed. Your bag is saved; use WhatsApp below to send your order.')}finally{b.disabled=false}};
window.__beautyAdd=add;window.__beautyCart=cart;
mountFloatingSeal();save();render();
