export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({error:'POST only'});
 const q=(req.body?.message||'').toString().slice(0,1000);
 if(!q) return res.status(400).json({error:'message required'});
 const prompt=`You are Najmus Sakib's website assistant. Sakib is a web developer from Dhaka, Bangladesh, 4 years experience, 300+ projects done. Services: business websites, Shopify/e-commerce stores, Python automation, Telegram bots, local AI. Portfolio nsakib.cyou, email sakibtc85@gmail.com, Telegram t.me/sakibtc85. Answer briefly in visitor language. Never invent prices. Question: ${q}`;
 try{
  const r=await fetch('https://prosakib.cyou/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'gemini-3.5-flash-lite',kind:'ai',mode:'en',fast:true,contents:[{role:'user',parts:[{text:prompt}]}]})});
  const d=await r.json();
  if(!d.reply) return res.status(502).json({error:'No reply'});
  res.json({reply:d.reply});
 }catch(e){res.status(502).json({error:'API error'})}
}
