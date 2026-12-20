import React from 'react';
import { egyptDetailsFor } from '../data/egypt-product-details.js';
import '../styles/egypt-product-details.css';

// البلوك اللي بيظهر جوه صفحة المنتج على الجانب المصري:
// "فوايد المنتج" (نقاط قصيرة) و"فوايد المكونات" (كل مكوّن باسمه على العبوة،
// مع سطر تعريفي ونقاط تفصيلية). بيرجع null لو المنتج مش عنده نص،
// أو لو الصفحة مش عربية، فمفيش أي تأثير على الجانب الرواندي أو الإنجليزي.
export default function EgyptProductDetails({ id, lang = 'ar' }) {
  const details = egyptDetailsFor(id);
  if (!details || (lang !== 'ar' && lang !== undefined)) return null;
  return (
    <section className="eg-details" dir="rtl">
      <div className="eg-details-block">
        <h2 className="eg-details-title">فوايد المنتج</h2>
        <ul className="eg-details-list">
          {details.benefits.map((benefit) => (
            <li key={benefit}><span className="eg-dot" aria-hidden="true" />{benefit}</li>
          ))}
        </ul>
      </div>
      <div className="eg-details-block">
        <h2 className="eg-details-title">فوايد المكونات</h2>
        <div className="eg-ingredients">
          {details.ingredients.map((ingredient) => (
            <article className="eg-ing" key={ingredient.name}>
              <h3 className="eg-ing-name">{ingredient.name}</h3>
              {ingredient.summary ? <p className="eg-ing-summary">{ingredient.summary}</p> : null}
              <ul className="eg-ing-points">
                {ingredient.points.map((point) => (
                  <li key={point}><span className="eg-dot eg-dot--gold" aria-hidden="true" />{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
