/* APZ Admin service worker. Only the program files (the list below) are kept, so that the app can open and say honestly that there is no connection.
   Every answer with student, payment or report data goes straight to the network and is never stored. Network first: a published update is used at the next opening. */
var C='apz-admin-1',OK=/\/(admin\.html|fb\.js|admin_pay\.js|admin\.webmanifest|icons\/admin-[a-z0-9-]+\.png|fonts\/plus-jakarta-sans-latin-(400|600|800)-normal\.woff2)$/;
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return /^apz-admin-/.test(n)&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||!OK.test(u.pathname))return;var key=u.origin+u.pathname;
  e.respondWith(fetch(new Request(q.mode==='navigate'?q.url:q,q.mode==='navigate'?{cache:'no-cache',credentials:'same-origin'}:{cache:'no-cache'})).then(function(r){if(r.ok){var c=r.clone();e.waitUntil(caches.open(C).then(function(x){return x.put(key,c)}))}return r}).catch(function(){return caches.open(C).then(function(x){return x.match(key)}).then(function(r){return r||Response.error()})}))});
