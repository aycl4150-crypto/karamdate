self.addEventListener('push',e=>{
 const d=e.data?.json()||{}
 e.waitUntil(self.registration.showNotification('KaramDate',{body:d.body||'Yeni bir bildirim var.',icon:'./icon-192.png',tag:d.tag}))
})
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 e.waitUntil((async()=>{
 const all=await clients.matchAll({type:'window',includeUncontrolled:true})
 const win=all.find(w=>w.url.startsWith(self.registration.scope))
 if(win){await win.focus();win.postMessage('refresh')}
 else await clients.openWindow(self.registration.scope)
 })())
})
