import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

export default function SellerProductForm({ user, onCreated }) {
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [price, setPrice] = useState('');
  const [ageMin, setAgeMin] = useState('3');
  const [ageMax, setAgeMax] = useState('6');
  const [pages, setPages] = useState('12');
  const [productType, setProductType] = useState('single');
  const [submitForReview, setSubmitForReview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    supabase.from('categories').select('id,name').eq('is_active',true).order('sort_order')
      .then(({data,error:loadError}) => {
        if (!active) return;
        if (loadError) setError(loadError.message);
        else {
          setCategories(data || []);
          if (data?.[0]) setCategoryId(data[0].id);
        }
      });
    return () => { active = false; };
  }, []);

  async function save(event) {
    event.preventDefault();
    setError('');
    setNotice('');
    const amount = Math.round(Number(price) * 100);
    if (!Number.isSafeInteger(amount) || amount < 1) return setError('Enter a valid price greater than zero.');
    if (Number(ageMin) > Number(ageMax)) return setError('Minimum age cannot be greater than maximum age.');
    setBusy(true);
    try {
      const slug = title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
      const {data,error:saveError} = await supabase.from('products').insert({
        seller_user_id:user.id,
        category_id:categoryId || null,
        slug,
        title:title.trim(),
        subtitle:subtitle.trim() || null,
        description:description.trim(),
        price_cents:amount,
        currency:'USD',
        age_min:Number(ageMin),
        age_max:Number(ageMax),
        page_count:Number(pages),
        product_type:productType,
        status:submitForReview?'submitted':'draft',
      }).select('id,title,status,price_cents,currency').single();
      if (saveError) throw saveError;
      setTitle('');setSubtitle('');setDescription('');setPrice('');
      setNotice(submitForReview?'Product submitted for moderation. Uploadable files are still required before publication.':'Draft saved. You can submit it for moderation later.');
      onCreated?.(data);
    } catch (err) {
      setError(err?.message || 'Product could not be saved.');
    } finally {
      setBusy(false);
    }
  }

  return <form className="wb-demo-form wb-seller-product-form" onSubmit={save}>
    <h3>Add a product</h3>
    <p className="wb-auth-help">Create an original product listing. Secure file upload is a separate step and publication remains blocked until a product file is attached.</p>
    <label>Product title<input required minLength="3" maxLength="140" value={title} onChange={e=>setTitle(e.target.value)} placeholder="A lovely printable activity"/></label>
    <label>Short subtitle<input maxLength="180" value={subtitle} onChange={e=>setSubtitle(e.target.value)} placeholder="A little description"/></label>
    <label>Description<textarea required minLength="20" maxLength="8000" rows="5" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Explain what is included and how children use it…"/></label>
    <label>Category<select required value={categoryId} onChange={e=>setCategoryId(e.target.value)}>{categories.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
    <label>Price (USD)<input required type="number" min="0.01" max="9999" step="0.01" value={price} onChange={e=>setPrice(e.target.value)} placeholder="4.99"/></label>
    <div className="wb-product-form-row"><label>Minimum age<input type="number" min="0" max="18" value={ageMin} onChange={e=>setAgeMin(e.target.value)}/></label><label>Maximum age<input type="number" min="0" max="18" value={ageMax} onChange={e=>setAgeMax(e.target.value)}/></label><label>Pages<input type="number" min="1" max="500" value={pages} onChange={e=>setPages(e.target.value)}/></label></div>
    <label>Product type<select value={productType} onChange={e=>setProductType(e.target.value)}><option value="single">Single product</option><option value="bundle">Bundle</option><option value="freebie">Freebie</option></select></label>
    <label className="wb-auth-check"><input type="checkbox" checked={submitForReview} onChange={e=>setSubmitForReview(e.target.checked)}/> Submit this listing for admin moderation now.</label>
    <button className="wb-primary-button" type="submit" disabled={busy||!categories.length}>{busy?'Saving…':'Save product'}</button>
    {error&&<p className="wb-form-error" role="alert">{error}</p>}
    {notice&&<p className="wb-form-success" role="status">{notice}</p>}
  </form>;
}
