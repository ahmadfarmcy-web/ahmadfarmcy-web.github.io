self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.pathname.endsWith('/index.html')){
    e.respondWith((async()=>{
      try{
        const fd=await e.request.formData(),c=await caches.open('sharebox');
        const t=[fd.get('title'),fd.get('text'),fd.get('url')].filter(x=>typeof x==='string'&&x).join('\n');
        await c.put('/__t',new Response(t));
        const fs=fd.getAll('media').filter(f=>f&&f.size).slice(0,4);
        await c.put('/__n',new Response(String(fs.length)));
        for(let i=0;i<fs.length;i++)await c.put('/__i'+i,new Response(fs[i]));
      }catch(x){}
      return Response.redirect('./index.html?sh=1',303);
    })());
  }
});
