// Serve generated HTML and assets only; do not boot application jobs or APIs.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('web');
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.mp4':'video/mp4','.webp':'image/webp'};
http.createServer(async (req,res)=>{
  try {
    const url = new URL(req.url,'http://127.0.0.1:3110');
    let base, relative;
    if(url.pathname==='/') {base=path.join(root,'.next/server/app');relative='index.html';}
    else if(url.pathname.startsWith('/_next/static/')) {base=path.join(root,'.next/static');relative=url.pathname.slice('/_next/static/'.length);}
    else if(url.pathname==='/_next/image') {base=path.join(root,'public');relative=(url.searchParams.get('url')??'').replace(/^\//,'');}
    else {base=path.join(root,'public');relative=url.pathname.replace(/^\//,'');}
    const file = path.resolve(base,decodeURIComponent(relative));
    if(!file.startsWith(base+path.sep)) throw Error('outside preview root');
    if(!(await stat(file)).isFile()) throw Error('not a file');
    const bytes=await readFile(file);
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]??'application/octet-stream'});
    res.end(bytes);
  } catch {res.writeHead(404);res.end('Static preview: route unavailable');}
}).listen(3110,'127.0.0.1',()=>console.log('Static homepage preview http://127.0.0.1:3110'));
