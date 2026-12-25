// https://northlight.example (WordPress), https://pocketgadgets.example (a small demonstration store with its admin) and https://pagebuilder.example (GrapesJS, open source)
const https=require('https'),fs=require('fs'),D=__dirname+'/',T={js:'text/javascript',css:'text/css',jpg:'image/jpeg'};
https.createServer({key:fs.readFileSync(D+'../certs/s.key'),cert:fs.readFileSync(D+'../certs/s.crt')},(q,s)=>{const h=q.headers.host||'',u=q.url.split('?')[0],x=u.split('.').pop();
 if(h.startsWith('northlight')){const r=require('http').request({host:'127.0.0.1',port:8088,path:q.url,method:q.method,headers:q.headers},a=>{s.writeHead(a.statusCode,a.headers);a.pipe(s)});r.on('error',()=>{s.writeHead(502);s.end()});return q.pipe(r)} // WordPress, see ../wordpress
 if(T[x]&&!u.includes('..')){const f=x=='jpg'?D+'../assets'+u:D+u.slice(1);if(fs.existsSync(f)){s.writeHead(200,{'content-type':T[x]});return s.end(fs.readFileSync(f))}}
 s.writeHead(200,{'content-type':'text/html; charset=utf-8'});s.end(fs.readFileSync(D+(h.startsWith('pagebuilder')?'builder.html':'store.html')))}).listen(+process.argv[2]||443,'127.0.0.1');
