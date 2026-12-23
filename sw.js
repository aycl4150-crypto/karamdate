self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('push',event=>{
 let d={}
 try{d=event.data?.json()||{}}catch{}
 const route=d.kind==='wrapped2026'?'wrapped2026':d.kind==='noteExpired'?'expired':d.kind==='plans'?'plans':d.kind==='notes'||String(d.body||'').startsWith('Sana bir not geldi')?'notes':''
 const ref=/^[A-Za-z0-9_-]{1,100}$/.test(String(d.ref??''))?String(d.ref):''
 event.waitUntil(self.registration.showNotification('KaramDate',{
  body:d.body||'Yeni bir bildirim var.',icon:'./icon-192.png',tag:d.tag,data:{route,ref}
 }))
})
self.addEventListener('notificationclick',event=>{
 const d=event.notification.data||{},route=d.mail?'notes':d.route,ref=d.ref||''
 event.notification.close()
 event.waitUntil((async()=>{
  const scope=self.registration.scope,url=new URL(scope)
  if(route){url.searchParams.set('open',route);if(ref)url.searchParams.set('ref',ref)}
  const all=await self.clients.matchAll({type:'window',includeUncontrolled:true})
  const win=all.find(w=>w.url.startsWith(scope)&&w.frameType==='top-level')
  if(win){
   try{await win.focus();win.postMessage(!route?'refresh':route==='notes'&&!ref?'kd-open-notes':{type:'kd-route',route,ref});return}catch{}
  }
  await self.clients.openWindow(url.href)
 })())
})
