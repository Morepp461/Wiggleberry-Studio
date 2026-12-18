import React from 'react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

export default function SellerProductForm({ user, product = null, onCreated, onUpdated, onCancel }) {
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState(product?.title || '');
  const [subtitle, setSubtitle] = useState(product?.subtitle || '');
  const [description, setDescription] = useState(product?.description || '');
  const [categoryId, setCategoryId] = useState(product?.category_id || '');
  const [price, setPrice] = useState(product ? (product.price_cents / 100).toFixed(2) : '');
  const [ageMin, setAgeMin] = useState(String(product?.age_min ?? 3));
  const [ageMax, setAgeMax] = useState(String(product?.age_max ?? 6));
  const [pages, setPages] = useState(String(product?.page_count ?? 12));
  const [productType, setProductType] = useState(product?.product_type || 'single');
  const [submitForReview, setSubmitForReview] = useState(product?.status === 'needs_changes');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [productFile, setProductFile] = useState(null);

  useEffect(() => {
    let active = true;
    supabase.from('categories').select('id,name').eq('is_active',true).order('sort_order')
      .then(({data,error:loadError}) => {
        if (!active) return;
        if (loadError) setError(loadError.message);
        else {
          setCategories(data || []);
          if (product?.category_id) setCategoryId(product.category_id);
          else if (data?.[0]) setCategoryId(data[0].id);
        }
      });
    return () => { active = false; };
  }, [product?.id]);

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
      const values = {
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
        status:'draft',
      };
      let data, saveError;
      if (product) {
        ({data,error:saveError}=await supabase.from('products').update(values).eq('id',product.id).eq('seller_user_id',user.id)
          .select('id,title,status,price_cents,currency,category_id,subtitle,description,age_min,age_max,page_count,product_type').single());
      } else {
        ({data,error:saveError}=await supabase.from('products').insert({...values,seller_user_id:user.id})
          .select('id,title,status,price_cents,currency,category_id,subtitle,description,age_min,age_max,page_count,product_type').single());
      }
      if (saveError) throw saveError;
      if (productFile) {
        const uploadBody = new FormData();
        uploadBody.append('product_id', data.id);
        uploadBody.append('file', productFile);
        const { error: uploadError } = await supabase.functions.invoke('upload-product-file', { body: uploadBody });
        if (uploadError) throw uploadError;
      }
      if (submitForReview) {
        const { count, error: fileCheckError } = await supabase.from('product_files').select('id', { count:'exact', head:true }).eq('product_id', data.id);
        if (fileCheckError) throw fileCheckError;
        if (!count) throw new Error('Upload a PDF product file before submitting this listing for moderation.');
        const { data: submitted, error: submitError } = await supabase.from('products').update({ status:'submitted' }).eq('id', data.id).eq('seller_user_id', user.id)
          .select('id,title,status,price_cents,currency,category_id,subtitle,description,age_min,age_max,page_count,product_type').single();
        if (submitError) throw submitError;
        data = submitted;
      }
      setProductFile(null);
      setNotice(submitForReview?'Product file uploaded and listing submitted for moderation.':'Draft saved. Add a PDF file and submit it for moderation when ready.');
      if(product)onUpdated?.(data);else onCreated?.(data);
    } catch (err) {
      setError(err?.message || 'Product could not be saved.');
    } finally {
      setBusy(false);
    }
  }

  return <form className="wb-demo-form wb-seller-product-form" onSubmit={save}>
    <div className="wb-seller-form-heading"><h3>{product?'Edit product':'Add a product'}</h3>{product&&<button type="button" className="wb-auth-text-button" onClick={onCancel}>Cancel editing</button>}</div>
    <p className="wb-auth-help">Create an original product listing. Secure file upload is a separate step and publication remains blocked until a private product file is attached.</p>
    <label>Product title<input required minLength="3" maxLength="140" value={title} onChange={e=>setTitle(e.target.value)} placeholder="A lovely printable activity"/></label>
    <label>Short subtitle<input maxLength="180" value={subtitle} onChange={e=>setSubtitle(e.target.value)} placeholder="A little description"/></label>
    <label>Description<textarea required minLength="20" maxLength="8000" rows="5" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Explain what is included and how children use it…"/></label>
    <label>Category<select required value={categoryId} onChange={e=>setCategoryId(e.target.value)}>{categories.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
    <label>Price (USD)<input required type="number" min="0.01" max="9999" step="0.01" value={price} onChange={e=>setPrice(e.target.value)} placeholder="4.99"/></label>
    <div className="wb-product-form-row"><label>Minimum age<input type="number" min="0" max="18" value={ageMin} onChange={e=>setAgeMin(e.target.value)}/></label><label>Maximum age<input type="number" min="0" max="18" value={ageMax} onChange={e=>setAgeMax(e.target.value)}/></label><label>Pages<input type="number" min="1" max="500" value={pages} onChange={e=>setPages(e.target.value)}/></label></div>
    <label>Product type<select value={productType} onChange={e=>setProductType(e.target.value)}><option value="single">Single product</option><option value="bundle">Bundle</option><option value="freebie">Freebie</option></select></label>
    <label>Private product PDF (max 25 MB)<input type="file" accept="application/pdf,.pdf" onChange={e=>setProductFile(e.target.files?.[0]||null)}/><small>Only PDF files are accepted. Files stay private until an eligible buyer has a valid download entitlement.</small></label>
    <label className="wb-auth-check"><input type="checkbox" checked={submitForReview} onChange={e=>setSubmitForReview(e.target.checked)}/> Submit this listing for admin moderation now.</label>
    <button className="wb-primary-button" type="submit" disabled={busy||!categories.length}>{busy?'Saving…':product?'Update product':'Save product'}</button>
    {error&&<p className="wb-form-error" role="alert">{error}</p>}
    {notice&&<p className="wb-form-success" role="status">{notice}</p>}
  </form>;
}
