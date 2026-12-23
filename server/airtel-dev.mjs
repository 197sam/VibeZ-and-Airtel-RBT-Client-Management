import http from 'node:http';
import { handleAuth } from './airtel-auth.mjs';
http.createServer(async(req,res)=>{
 if(req.url!=='/api/airtel-auth'){res.writeHead(404);return res.end();}
 let body='';for await(const chunk of req){body+=chunk;if(body.length>32000){res.writeHead(413);return res.end();}}
 req.body=body;
 res.status=status=>{res.statusCode=status;return res;};
 res.json=data=>res.end(JSON.stringify(data));
 await handleAuth(req,res);
}).listen(8787,'127.0.0.1',()=>console.log('Airtel auth on port 8787'));
