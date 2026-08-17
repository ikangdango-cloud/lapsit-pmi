module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({error:'Method not allowed'});
  const token = process.env.KOBO_API_TOKEN;
  const uid = process.env.KOBO_ASSET_UID || 'aSafcnzt82zyUL8gUZ9pcy';
  const base = process.env.KOBO_BASE_URL || 'https://kf.kobotoolbox.org';
  if (!token) return res.status(500).json({error:'KOBO_API_TOKEN belum diset di Vercel Environment Variables.'});
  try {
    let url = `${base}/api/v2/assets/${encodeURIComponent(uid)}/data/?limit=300`;
    const all=[]; let pages=0;
    while(url && pages<20){
      const r=await fetch(url,{headers:{Authorization:`Token ${token}`,Accept:'application/json'}});
      const text=await r.text();
      if(!r.ok) return res.status(r.status).json({error:`Kobo API HTTP ${r.status}`,detail:text.slice(0,1000)});
      const d=JSON.parse(text); const rows=Array.isArray(d)?d:(d.results||[]);
      all.push(...rows); url=Array.isArray(d)?null:(d.next||null); pages++;
    }
    const has=all.some(x=>Object.prototype.hasOwnProperty.call(x,'laporan_ke'));
    let rows=has?all.filter(x=>{const v=String(x.laporan_ke??'').toLowerCase();return v.includes('awal')||v.includes('lap-0')||v==='0';}):all;
    if(!rows.length) rows=all;
    return res.status(200).json({asset_uid:uid,count:rows.length,total_fetched:all.length,results:rows});
  } catch(e){ return res.status(500).json({error:'Gagal menghubungi Kobo.',detail:e.message}); }
};
