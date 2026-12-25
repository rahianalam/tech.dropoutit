// The websites of lesson 2.7, served on this computer only: https://diagrams.example (the real diagrams.net web app, folder DRAWIO) and the fictional pages of pages.cjs
const https=require('https'),fs=require('fs'),path=require('path'),D=__dirname+'/',W=path.resolve(process.env.DRAWIO||'/tmp/dio/web');
const T={js:'text/javascript',css:'text/css',jpg:'image/jpeg',png:'image/png',svg:'image/svg+xml',gif:'image/gif',html:'text/html; charset=utf-8',xml:'text/xml',txt:'text/plain; charset=utf-8',json:'application/json',woff2:'font/woff2',woff:'font/woff'};
https.createServer({key:fs.readFileSync(D+'../certs/s.key'),cert:fs.readFileSync(D+'../certs/s.crt')},(q,s)=>{const h=(q.headers.host||'').split('.')[0],u=decodeURIComponent(q.url.split('?')[0]);
 const send=(b,t,c=200)=>{s.writeHead(c,{'content-type':t,'cache-control':'no-cache'});s.end(b)};
 if(h=='diagrams'){const f=path.join(W,u=='/'?'index.html':u);if(!f.startsWith(W)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return send('not found','text/plain',404);
  let b=fs.readFileSync(f);if(u.endsWith('PreConfig.js'))b+="\nurlParams.splash='0';urlParams.stealth='1';window.DRAWIO_CONFIG={defaultVertexStyle:{fontSize:'16'},defaultEdgeStyle:{edgeStyle:'elbowEdgeStyle',elbow:'vertical',rounded:'0',html:'1'}};"; // starts offline, with an empty drawing and larger letters
  if(u.endsWith('PostConfig.js'))b+='\n(function(){var m=App.main;App.main=function(cb,x){return m.call(this,function(ui){window.ui=ui;if(cb)cb(ui)},x)}})();'; // lets the recorder ask where a shape is on the screen
  return send(b,T[f.split('.').pop()]||'application/octet-stream')}
 if(u.startsWith('/a/')){const f=D+'../assets/'+path.basename(u);return fs.existsSync(f)?send(fs.readFileSync(f),'image/jpeg'):send('','text/plain',404)}
 delete require.cache[require.resolve('./pages.cjs')];const p=(require('./pages.cjs')[h]||{})[u];p?send(p(),T.html):send('<title>Page not found</title><body style="font:700 40px Arial;padding:120px;color:#444">404<br>Page not found','text/html',404)}).listen(+process.argv[2]||443,'127.0.0.1');
