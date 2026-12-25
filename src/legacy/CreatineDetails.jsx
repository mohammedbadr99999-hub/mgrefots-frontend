import AnimatedProductImage from '../components/AnimatedProductImage.jsx';
import React, { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { creatineGuide } from './creatineGuide';
import { productEducation } from './productEducation';
import './creatine-details.css';

const reviewText = {
  ar: { prompt:'جرّبت المنتج؟ شارك تجربتك بصراحة.', stars:'تقييمك من 5', star:'نجوم', reaction:'ريأكت على المنتج (اختياري)', name:'اسم العرض (اختياري)', comment:'تعليقك (اختياري)', hint:'التقييم والتعليق بيظهروا للناس. من فضلك ما تكتبش رقمك أو بيانات شخصية.', submit:'انشر التقييم', sending:'جارٍ النشر…', done:'تقييمك اتنشر. شكرًا لمشاركة تجربتك!', wait:'وصل تقييم من نفس الاتصال مؤخرًا. جرّب تاني بعد 10 دقائق.', invalid:'اختار النجوم، واكتب تعليق من 4 حروف على الأقل لو حابب تضيفه. من غير روابط أو بيانات اتصال.', failure:'التقييمات مش متاحة دلوقتي. جرّب تاني بعد شوية.', empty:'لسه مفيش تقييمات للعبوة دي.', loading:'جارٍ تحميل التقييمات…', visitor:'عميل', recent:'أحدث التقييمات', latest:'النتيجة من أحدث 20 تقييمًا.', google:'قيّم متجرنا في كيجالي على جوجل', choices:['أحببته','أعجبني','عادي','لم يعجبني'] },
  en: { prompt:'Tried this product? Share your honest experience.', stars:'Your rating out of 5', star:'stars', reaction:'Your reaction (optional)', name:'Display name (optional)', comment:'Your comment (optional)', hint:'Ratings and comments appear publicly. Please don’t include contact details or other personal information.', submit:'Post review', sending:'Posting…', done:'Your review was posted. Thanks for sharing your experience!', wait:'A review was recently submitted from this connection. Try again in 10 minutes.', invalid:'Choose a star rating. If you add a comment, use at least four characters and leave out links and contact details.', failure:'Reviews are currently unavailable. Please try again later.', empty:'No reviews for this pack yet.', loading:'Loading reviews…', visitor:'Customer', recent:'Latest reviews', latest:'Score based on the latest 20 reviews.', google:'Review our Kigali shop on Google', choices:['Love it','Like it','It’s okay','Not for me'] },
  rw: { prompt:'Wagerageje iki gicuruzwa? Tubwire uko wakibonye.', stars:'Amanota yawe kuri 5', star:'inyenyeri', reaction:'Uko wakibonye (si ngombwa)', name:'Izina rigaragara (si ngombwa)', comment:'Igitekerezo cyawe (si ngombwa)', hint:'Amanota n’ibitekerezo bigaragarira bose. Ntushyiremo telefone cyangwa andi makuru yihariye.', submit:'Ohereza igitekerezo', sending:'Birimo koherezwa…', done:'Igitekerezo cyawe cyoherejwe. Urakoze!', wait:'Tegereza iminota 10 wongere ugerageze.', invalid:'Hitamo inyenyeri. Ntushyiremo imiyoboro cyangwa amakuru y’itumanaho.', failure:'Ibitekerezo ntibiboneka ubu. Ongera ugerageze nyuma.', empty:'Nta bitekerezo biraboneka.', loading:'Ibitekerezo birimo gufunguka…', visitor:'Umukiriya', recent:'Ibitekerezo biheruka', latest:'Amanota y’ibitekerezo 20 biheruka.', google:'Tanga igitekerezo kuri Google ku iduka rya Kigali', choices:['Narayikunze cyane','Narayikunze','Ni ibisanzwe','Sinayikunze'] },
};
const reactions = [['love','😍'], ['like','👍'], ['neutral','😐'], ['dislike','👎']];
const reviewLink = 'https://g.page/r/CThAxsnIUtLFEBM/review';
const formatStars = n => '★'.repeat(n)+'☆'.repeat(5-n);

export function CreatineJumps({ lang }) {
  const c = creatineGuide[lang] || creatineGuide.en;
  return <nav className="creatine-jumps"><a href="#creatine-guide">{c.read}</a><a href="#creatine-reviews">{c.review}</a></nav>;
}

export function CreatineDetails({ productId, lang }) {
  const c = creatineGuide[lang] || creatineGuide.en;
  const education = productEducation.creatine[lang] || productEducation.creatine.en;
  const size = productId === 'creatine-150g' ? 150 : 300;
  const points = c.faq.length ? c.faq : education.points;
  return <div className="creatine-details">
    <section id="creatine-guide" className="creatine-panel" aria-labelledby="creatine-guide-title">
      <p className="section-kicker">MGREFOTS · CREATINE MONOHYDRATE</p>
      <h2 id="creatine-guide-title">{c.title}</h2>
      <p>{c.intro}</p>
      <p className="creatine-pack">{c.pack(size,size/5)}</p>
      <div className="creatine-faq">{points.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      {lang==='rw' && <p>{education.note}</p>}
      <p className="creatine-references"><strong>{c.references}:</strong>{education.sources.map(([name,url])=><a key={url} href={url} target="_blank" rel="noreferrer">{name}</a>)}</p>
    </section>
    <ReviewPanel key={productId} lang={lang} productId={productId} />
  </div>;
}

export function CreatineReviewPage({ productId, lang }) {
  const ar=lang==='ar', rw=lang==='rw', small=productId==='creatine-150g', size=small?150:300;
  const c = creatineGuide[lang] || creatineGuide.en;
  const name = ar ? 'كرياتين مونوهيدرات' : 'Creatine Monohydrate';
  const title = ar ? 'قيّم تجربتك مع الكرياتين' : rw ? 'Tanga igitekerezo cyawe kuri creatine' : 'Review your creatine';
  return <main className="container creatine-direct">
    <div className="creatine-direct-product creatine-panel">
      <AnimatedProductImage id={productId} src={small?'/products/creatine-150g.png':'/products/creatine.webp'} alt={name} width="240" height="240" loading="eager"/>
      <div>
        <p className="section-kicker">MGREFOTS · {name}</p>
        <h1>{title}</h1>
        <p className="creatine-pack">{c.pack(size,size/5)}</p>
        <p><a href={small?'/benefits/creatine-150g':'/products/creatine'}>{c.read} ↗</a></p>
      </div>
    </div>
    <ReviewPanel key={productId} lang={lang} productId={productId}/>
  </main>;
}

function ReviewPanel({ lang, productId }) {
  const t = reviewText[lang] || reviewText.en;
  const c = creatineGuide[lang] || creatineGuide.en;
  const [stars,setStars] = useState(0);
  const [reaction,setReaction] = useState('');
  const [reviews,setReviews] = useState(null);
  const [hasMore,setHasMore] = useState(false);
  const [loadFailed,setLoadFailed] = useState(false);
  const [posting,setPosting] = useState(false);
  const [message,setMessage] = useState('');
  const endpoint = '/api/creatine-reviews?product='+productId;
  useEffect(()=>{
    const controller = new AbortController();
    fetch(endpoint,{signal:controller.signal}).then(async res=>{
      if(!res.ok) throw new Error('unavailable');
      const data=await res.json();
      if(!Array.isArray(data.reviews)) throw new Error('unavailable');
      setReviews(data.reviews); setHasMore(data.hasMore);
    }).catch(()=>{if(!controller.signal.aborted)setLoadFailed(true)});
    return ()=>controller.abort();
  },[endpoint]);

  async function submit(e) {
    e.preventDefault();
    if(posting || !stars) return;
    const form = e.currentTarget;
    const data=Object.fromEntries(new FormData(form));
    setPosting(true);setMessage('');
    try {
      const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,stars,reaction})});
      const payload=await res.json();
      if(!res.ok) {
        setMessage(payload.code==='WAIT'?'wait':payload.code==='INVALID'?'invalid':'failure');return;
      }
      if(reviews?.length >= 20) setHasMore(true);
      setReviews(old=>[payload.review,...(old||[]).filter(r=>r.id!==payload.review.id)].slice(0,20));
      setLoadFailed(false);
      form.reset();setStars(0);setReaction('');setMessage('done');
    } catch {setMessage('failure')}
    finally {setPosting(false)}
  }

  const mean = reviews?.length ? reviews.reduce((sum,r)=>sum+r.stars,0)/reviews.length : null;
  return <section id="creatine-reviews" className="creatine-panel" aria-labelledby="creatine-reviews-title">
    <div className="creatine-review-header">
      <div><p className="section-kicker">MGREFOTS</p><h2 id="creatine-reviews-title">{c.review}</h2><p>{t.prompt}</p></div>
      {mean!==null && <div className="creatine-score"><span aria-hidden="true">★</span> <strong dir="ltr">{mean.toFixed(1)} / 5</strong> <small>({reviews.length}{hasMore?'+':''})</small></div>}
    </div>
    {hasMore&&<p>{t.latest}</p>}
    <form className="creatine-review-form" onSubmit={submit}>
      <fieldset><legend>{t.stars}</legend>
        <div className="creatine-stars" dir="ltr">{[1,2,3,4,5].map(n=>
          <label className="creatine-star" key={n}>
            <input className="sr-only" type="radio" name="rating" value={n} aria-label={`${n} / 5`} checked={stars===n} onChange={()=>setStars(n)} required />
            <span aria-hidden="true" className={stars>=n?'is-filled':''}><small>{n}</small><Star size={28}/></span>
          </label>)}</div>
      </fieldset>
      <fieldset><legend>{t.reaction}</legend>
        <div className="creatine-reactions">{reactions.map(([key,symbol],i)=>
          <button type="button" key={key} aria-pressed={key===reaction} onClick={()=>setReaction(key===reaction?'':key)}>
            <span aria-hidden="true">{symbol}</span> {t.choices[i]}
          </button>)}</div>
      </fieldset>
      <label>{t.name}<input type="text" name="name" maxLength={40} autoComplete="off" dir="auto"/></label>
      <label>{t.comment}<textarea name="comment" maxLength={500} rows={3} dir="auto"/></label>
      <div hidden><input tabIndex={-1} autoComplete="off" name="website"/></div>
      <small>{t.hint}</small>
      <div><button className="btn btn-gold" disabled={posting || reviews===null} type="submit">{posting?t.sending:t.submit}</button></div>
      <p className="creatine-status" role="status">{message?t[message]:''}</p>
    </form>
    <div className="creatine-review-list">
      <h3>{t.recent}</h3>
      {loadFailed ? <p>{t.failure}</p> : reviews===null ? <p>{t.loading}</p> : reviews.length===0 ? <p>{t.empty}</p> :
        reviews.map(r=>{
          const reactionIndex=reactions.findIndex(([key])=>key===r.reaction);
          return <article key={r.id}>
            <div><strong dir="auto">{r.name||t.visitor}</strong><time dateTime={r.createdAt}>{new Intl.DateTimeFormat(lang==='ar'?'ar-EG':lang,{dateStyle:'medium',timeZone:'UTC'}).format(new Date(r.createdAt))}</time></div>
            <span className="creatine-review-rating" dir="ltr" role="img" aria-label={`${r.stars} / 5`}>{formatStars(r.stars)}</span>
            {reactionIndex>=0 && <span className="creatine-review-reaction" role="img" aria-label={t.choices[reactionIndex]}>{reactions[reactionIndex][1]}</span>}
            {r.comment&&<p dir="auto">{r.comment}</p>}
          </article>;
        })}
    </div>
    <a className="creatine-google" href={reviewLink} target="_blank" rel="noreferrer">{t.google} ↗</a>
  </section>;
}
