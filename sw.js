self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('push',event=>{
 let d={}
 try{d=event.data?.json()||{}}catch{}
 const mail=d.kind==='notes'||d.body?.startsWith?.('Sana bir not geldi')
 event.waitUntil(self.registration.showNotification('KaramDate',{
 body:d.body||'Yeni bir bildirim var.',icon:'./icon-192.png',tag:d.tag,data:{mail:!!mail}
 }))
})
self.addEventListener('notificationclick',event=>{
 const mail=event.notification.data?.mail
 event.notification.close()
 event.waitUntil((async()=>{
 const scope=self.registration.scope
 const all=await self.clients.matchAll({type:'window',includeUncontrolled:true})
 const win=all.find(w=>w.url.startsWith(scope)&&w.frameType==='top-level')
 if(win){await win.focus();win.postMessage(mail?'kd-open-notes':'refresh')}
 else await self.clients.openWindow(scope+(mail?'?open=notes':''))
 })())
})
