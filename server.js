const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "public");
const types = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml"};
http.createServer((req,res)=>{
  const pathname = decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  const relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const target = path.resolve(root,relative);
  if (!target.startsWith(root + path.sep) && target !== path.join(root,"index.html")) {res.writeHead(403);return res.end("Forbidden");}
  fs.readFile(target,(error,data)=>{
    if(error){res.writeHead(404,{"Content-Type":"text/plain; charset=utf-8"});return res.end("Not found");}
    res.writeHead(200,{"Content-Type":types[path.extname(target)]||"application/octet-stream","X-Content-Type-Options":"nosniff"});res.end(data);
  });
}).listen(Number(process.env.PORT||4174),"127.0.0.1",()=>console.log("View Transition Lab: http://127.0.0.1:"+(process.env.PORT||4174)));
