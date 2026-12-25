import http from 'node:http';
http.createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end('<h1>Apocalipsis Zombie</h1><p>En construcción</p>'); }).listen(process.env.PORT || 8080);
